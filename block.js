(() => {
  const key = Symbol.for('block-pip.restore');
  if (window[key]) return;
  const restores = [];
  const deny = () => Promise.reject(new DOMException('Picture-in-Picture blocked', 'NotAllowedError'));
  function replace(obj, name, descriptor) {
    if (!obj) return;
    const old = Object.getOwnPropertyDescriptor(obj, name);
    if (!old || !old.configurable) return;
    Object.defineProperty(obj, name, {...descriptor, configurable: true, enumerable: old.enumerable});
    restores.push(() => Object.defineProperty(obj, name, old));
  }
  const docPiP = window.documentPictureInPicture;
  try { docPiP?.window?.close(); } catch {}
  try { if (document.pictureInPictureElement) document.exitPictureInPicture().catch(() => {}); } catch {}
  replace(docPiP && Object.getPrototypeOf(docPiP), 'requestWindow', {value: deny, writable: true});
  replace(HTMLVideoElement.prototype, 'requestPictureInPicture', {value: deny, writable: true});
  replace(Document.prototype, 'pictureInPictureEnabled', {get: () => false});
  replace(window, 'documentPictureInPicture', {get: () => undefined});
  window[key] = () => { restores.reverse().forEach(fn => fn()); delete window[key]; };
})();
