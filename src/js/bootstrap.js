/* For a component integration, mount the section once, then call the returned
   cleanup function from useEffect or on astro:before-swap. Dependencies may
   also be supplied by the host bundler. No global scroll normalization. */
async function libraries() {
  const cdn = async () => {
    const [THREE, geo, utils, loader, g, s] = await Promise.all([
      import('three'),
      import('three/addons/geometries/RoundedBoxGeometry.js'),
      import('three/addons/utils/BufferGeometryUtils.js'),
      import('three/addons/loaders/GLTFLoader.js'),
      import('gsap'),
      import('gsap/ScrollTrigger'),
    ]);
    return {
      THREE,
      RoundedBoxGeometry: geo.RoundedBoxGeometry,
      mergeGeometries: utils.mergeGeometries,
      GLTFLoader: loader.GLTFLoader,
      gsap: g.gsap,
      ScrollTrigger: s.ScrollTrigger,
    };
  };
  if (!document.getElementById("ntx-vendor") && location.protocol !== 'file:' && navigator.onLine) {
    try {
      return await Promise.race([cdn(), new Promise((_, fail) => setTimeout(fail, 3200))]);
    } catch {}
  }
  const moduleURL = URL.createObjectURL(
    new Blob([document.querySelector('#ntx-vendor').textContent], { type: 'text/javascript' }),
  );
  try {
    return await import(moduleURL);
  } finally {
    URL.revokeObjectURL(moduleURL);
  }
}
const root = document.getElementById('ntx');
try {
  const deps = await libraries();
  root.destroyNTX = await mountEngine(root, deps);
  document.addEventListener('astro:before-swap', root.destroyNTX, { once: true });
} catch (e) {
  console.error('NTX engine viewer', e);
  root.querySelector('.loading').textContent = 'Viewer unavailable. Please reload.';
  root.classList.add('failed');
}
async function mountEngine(
  root,
  { THREE: T, gsap, ScrollTrigger, RoundedBoxGeometry, mergeGeometries, GLTFLoader },
) {
  const find = (s) => root.querySelector(s),
    all = (s) => [...root.querySelectorAll(s)];
  const stage = find('.stage'),
    view = find('#viewport'),
    card = find('#card'),
    leader = find('.leader');
  const controller = new AbortController();
  // One cancellation signal makes teardown safe on SPA route changes.
  const on = (el, event, fn, opts = {}) =>
    el.addEventListener(event, fn, { ...opts, signal: controller.signal });
  const clamp = T.MathUtils.clamp,
    mix = T.MathUtils.lerp,
    smooth = (x, a, b) => T.MathUtils.smoothstep(x, a, b);
  const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z),
    pi = Math.PI,
    tau = pi * 2,
    amber = 0xff6b1a,
    cyan = 0x00b4ff;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)'),
    narrow = matchMedia('(max-width:800px),(max-aspect-ratio:1/1)');
  const num = (i) => String(i + 1).padStart(2, '0');
