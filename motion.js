const scene = document.querySelector('.scene');
if (scene && matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches) {
  let frame;
  const style = scene.firstElementChild.style;
  scene.onpointermove = e => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const r = scene.getBoundingClientRect();
      style.setProperty('--x', ((e.clientX-r.left)/r.width-.5)*22+'deg');
      style.setProperty('--y', (.5-(e.clientY-r.top)/r.height)*18+'deg');
    });
  };
  scene.onpointerleave = () => {
    cancelAnimationFrame(frame);
    style.removeProperty('--x');
    style.removeProperty('--y');
  };
}