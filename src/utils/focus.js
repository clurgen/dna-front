// src/utils/focus.js
export async function focusImageOnFace(imgEl, { fallback = "50% 50%" } = {}) {
  try {
    // API FaceDetector (Chromium). Active un polyfill si besoin.
    const fd = new window.FaceDetector({ fastMode: true, maxDetectedFaces: 1 });
    const faces = await fd.detect(imgEl);
    if (!faces?.length) {
      imgEl.style.objectPosition = fallback;
      return;
    }
    const { width, height } = imgEl.getBoundingClientRect();
    const { x, y, width: w, height: h } = faces[0].boundingBox;
    const cx = ((x + w / 2) / width) * 100;
    const cy = ((y + h / 2) / height) * 100;
    imgEl.style.objectPosition = `${cx}% ${cy}%`;
  } catch {
    imgEl.style.objectPosition = fallback;
  }
}
