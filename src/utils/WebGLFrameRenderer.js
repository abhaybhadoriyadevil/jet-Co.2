const VERTEX_SHADER = `#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = vec2(a_pos.x * 0.5 + 0.5, 1.0 - (a_pos.y * 0.5 + 0.5));
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

const FRAGMENT_SHADER = `#version 300 es
precision mediump float;
uniform sampler2D u_tex;
uniform vec2 u_uvScale;
uniform vec2 u_uvOffset;
in vec2 v_uv;
out vec4 outColor;
void main() {
  vec2 uv = v_uv * u_uvScale + u_uvOffset;
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
    outColor = vec4(0.125, 0.153, 0.157, 1.0);
    return;
  }
  outColor = texture(u_tex, uv);
}`;

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

/**
 * Lightweight WebGL2 fullscreen frame renderer with LRU GPU texture cache
 * and automatic context-loss fallback.
 */
export class WebGLFrameRenderer {
  constructor(canvas, { gpuBudgetBytes = 64 * 1024 * 1024, onContextLost } = {}) {
    this.canvas = canvas;
    this.gpuBudgetBytes = gpuBudgetBytes;
    this.onContextLost = onContextLost;
    this.gl = null;
    this.program = null;
    this.vao = null;
    this.vbo = null;
    this.uTexLoc = null;
    this.uUvScaleLoc = null;
    this.uUvOffsetLoc = null;

    this.textures = new Map(); // frameKey -> { texture, byteSize }
    this.totalGpuBytes = 0;
    this.contextLost = false;

    this.handleLost = (e) => {
      e.preventDefault();
      this.contextLost = true;
      this.clearTextures();
      if (this.onContextLost) this.onContextLost();
    };
    this.handleRestored = () => {
      this.contextLost = false;
      this.init();
    };

    this.canvas.addEventListener('webglcontextlost', this.handleLost);
    this.canvas.addEventListener('webglcontextrestored', this.handleRestored);
    this.supported = this.init();
  }

  init() {
    const gl = this.canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
      desynchronized: true,
    });
    if (!gl) return false;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) return false;

    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return false;
    }

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);

    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_pos');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    gl.bindVertexArray(null);

    this.gl = gl;
    this.program = program;
    this.vao = vao;
    this.vbo = vbo;
    this.uTexLoc = gl.getUniformLocation(program, 'u_tex');
    this.uUvScaleLoc = gl.getUniformLocation(program, 'u_uvScale');
    this.uUvOffsetLoc = gl.getUniformLocation(program, 'u_uvOffset');
    return true;
  }

  isReady() {
    return this.supported && !this.contextLost && Boolean(this.gl);
  }

  getTextureStats() {
    return {
      gpuTextures: this.textures.size,
      gpuMemoryMB: Number((this.totalGpuBytes / (1024 * 1024)).toFixed(2)),
    };
  }

  evictTexturesIfNeeded(protectedKey = '') {
    if (!this.gl || this.totalGpuBytes <= this.gpuBudgetBytes) return;
    for (const [key, entry] of this.textures.entries()) {
      if (this.totalGpuBytes <= this.gpuBudgetBytes) break;
      if (key === protectedKey) continue;
      this.gl.deleteTexture(entry.texture);
      this.textures.delete(key);
      this.totalGpuBytes -= entry.byteSize;
    }
  }

  clearTextures() {
    if (this.gl) {
      for (const entry of this.textures.values()) {
        this.gl.deleteTexture(entry.texture);
      }
    }
    this.textures.clear();
    this.totalGpuBytes = 0;
  }

  draw(frameKey, source, canvasW, canvasH, mode = 'cover', alignTop = false) {
    if (!this.isReady()) return null;
    const gl = this.gl;

    const srcW = source.width || source.naturalWidth || 1280;
    const srcH = source.height || source.naturalHeight || 720;
    if (!srcW || !srcH || !canvasW || !canvasH) return null;

    let uploadMs = 0;
    let texEntry = this.textures.get(frameKey);

    if (texEntry) {
      this.textures.delete(frameKey);
      this.textures.set(frameKey, texEntry);
    } else {
      const tUpload0 = performance.now();
      const texture = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      uploadMs = performance.now() - tUpload0;

      const byteSize = srcW * srcH * 4;
      texEntry = { texture, byteSize };
      this.textures.set(frameKey, texEntry);
      this.totalGpuBytes += byteSize;
      this.evictTexturesIfNeeded(frameKey);
    }

    const tDraw0 = performance.now();
    gl.viewport(0, 0, canvasW, canvasH);
    gl.useProgram(this.program);
    gl.bindVertexArray(this.vao);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texEntry.texture);
    gl.uniform1i(this.uTexLoc, 0);

    const canvasAspect = canvasW / canvasH;
    const srcAspect = srcW / srcH;
    let scaleX = 1;
    let scaleY = 1;

    if (mode === 'contain') {
      if (canvasAspect > srcAspect) {
        scaleX = canvasAspect / srcAspect;
      } else {
        scaleY = srcAspect / canvasAspect;
      }
    } else {
      if (canvasAspect > srcAspect) {
        scaleY = srcAspect / canvasAspect;
      } else {
        scaleX = canvasAspect / srcAspect;
      }
    }

    const offsetX = (1 - scaleX) * 0.5;
    const offsetY = alignTop ? 0 : (1 - scaleY) * 0.5;

    gl.uniform2f(this.uUvScaleLoc, scaleX, scaleY);
    gl.uniform2f(this.uUvOffsetLoc, offsetX, offsetY);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.bindVertexArray(null);

    const drawMs = performance.now() - tDraw0;
    return { uploadMs, drawMs };
  }

  destroy() {
    this.canvas.removeEventListener('webglcontextlost', this.handleLost);
    this.canvas.removeEventListener('webglcontextrestored', this.handleRestored);
    this.clearTextures();
    if (this.gl) {
      if (this.vbo) this.gl.deleteBuffer(this.vbo);
      if (this.vao) this.gl.deleteVertexArray(this.vao);
      if (this.program) this.gl.deleteProgram(this.program);
    }
    this.gl = null;
  }
}
