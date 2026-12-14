const controllers = new Map();

self.onmessage = async (event) => {
  const { type, id, url } = event.data || {};

  if (type === 'abort') {
    const controller = controllers.get(id);
    if (controller) {
      controller.abort();
      controllers.delete(id);
    }
    return;
  }

  if (type !== 'decode' || !url) return;

  const controller = new AbortController();
  controllers.set(id, controller);
  const t0 = performance.now();

  try {
    const res = await fetch(url, { signal: controller.signal, cache: 'force-cache' });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const blob = await res.blob();
    if (controller.signal.aborted) return;

    const bitmap = await createImageBitmap(blob);
    if (controller.signal.aborted) {
      bitmap.close();
      return;
    }

    const decodeMs = performance.now() - t0;
    self.postMessage(
      {
        type: 'decoded',
        id,
        bitmap,
        width: bitmap.width,
        height: bitmap.height,
        decodeMs,
      },
      [bitmap]
    );
  } catch (err) {
    if (err?.name !== 'AbortError') {
      self.postMessage({
        type: 'error',
        id,
        message: err?.message || 'Decode failed',
      });
    }
  } finally {
    controllers.delete(id);
  }
};
