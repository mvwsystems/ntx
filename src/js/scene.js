  const renderer = context? new T.WebGLRenderer({ canvas:drawing, context, antialias:true, alpha:true }):null;
  if(renderer){
    renderer.setClearColor(0x07080a,0);
    renderer.toneMapping=T.ACESFilmicToneMapping;
    renderer.toneMappingExposure=1.02;
    view.append(drawing);
  }
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(30, 1, 0.1, 90);
  const engine = new T.Group();
  scene.add(engine);
  function group(parent, x = 0, y = 0, z = 0) {
    const g = new T.Group();
    g.position.set(x, y, z);
    parent.add(g);
    return g;
  }
  const assemblies = data.map((d) => {
    const g = group(engine);
    g.name = d.key;
    return g;
  });
  const movers = [];
  function mount(id, offset, anchor, bank = '') {
    const g = group(assemblies[id]);
    g.name = bank || data[id].short;
    const m = { id, g, delta: V(...offset), anchor: V(...anchor), mats: [], surfaces: [] };
    movers.push(m);
    return g;
  }
  const turbo = mount(0, [-1.63, 0.94, -1.1], [-2.13, 1.81, 0.22]),
    cooler = mount(1, [0, 1.48, 0.12], [0.77, 2.13, 0.96]),
    exchanger = mount(2, [0, -1.46, 1.15], [1.09, -1.09, 2.06]),
    left = mount(3, [-1.56, 0.07, 0.24], [-1.77, 0.23, 0.89], 'Bank_L'),
    right = mount(3, [1.56, 0.07, 0.24], [1.77, 0.23, 0.89], 'Bank_R'),
    exhaust = mount(4, [1.53, 1.15, -1.06], [1.76, 1.32, -0.41]),
    core = mount(5, [0, 0, 0], [0, -0.44, 1.36]);

  // HDR studio reflection strips. No third-party environment textures.
  const pixels = new Float32Array(512 * 256 * 4);
  for (let y = 0; y < 256; y++)
    for (let x = 0; x < 512; x++) {
      const u = x / 512,
        v = y / 256,
        k = 4 * (y * 512 + x);
      const strip = (a, b, w, h) => Math.exp(-(((u - a) / w) ** 8 + ((v - b) / h) ** 6));
      const sky =
        0.023 +
        0.19 * v +
        strip(0.24, 0.72, 0.115, 0.045) * 4 +
        strip(0.73, 0.88, 0.2, 0.04) * 3 +
        strip(0.47, 0.63, 0.022, 0.18) * 2.8 +
        strip(0.85, 0.52, 0.014, 0.23) * 5;
      const rim = strip(0.125, 0.51, 0.024, 0.24) * 5.5,
        edge = strip(0.63, 0.53, 0.018, 0.23) * 2;
      pixels.set(
        [sky + rim + edge * 0.52, sky * 1.04 + rim * 0.33 + edge * 0.75, sky * 1.1 + rim * 0.058 + edge, 1],
        k,
      );
    }
  const hdr = new T.DataTexture(pixels, 512, 256, T.RGBAFormat, T.FloatType);
  hdr.mapping = T.EquirectangularReflectionMapping;
  hdr.needsUpdate = true;
  let env;
  if(renderer){
    const pm=new T.PMREMGenerator(renderer);
    env=pm.fromEquirectangular(hdr); scene.environment=env.texture;pm.dispose();
  }
  hdr.dispose();
  function light(color, power, x, y, z) {
    const l = new T.DirectionalLight(color, power);
    l.position.set(x, y, z);
    scene.add(l);
    return l;
  }
  const key = light(0xfff6ec, 1.9, -4, 7, 3),
    rim = light(0xff8134, 4.1, 6, 3, -4),
    ice = light(0xafddff, 1.7, -5, 1, -3);
  const fill = light(0xdce9ff, 0.55, 1, 0, 6);
  const metal = (color, roughness = 0.31, metalness = 0.86) =>
    new T.MeshStandardMaterial({ color, roughness, metalness });
  const satin = metal(0xb4bac1, 0.32),
    polish = metal(0xebe6de, 0.18, 0.95),
    cast = metal(0x77787a, 0.47, 0.68),
    bronze = metal(0x967455, 0.29),
    titan = metal(0x958a80, 0.23),
    black = metal(0x20232a, 0.29, 0.68),
    carbon = metal(0x101216, 0.54, 0.29),
    seal = metal(0x060708, 0.76, 0.1),
    gun = metal(0x474c53, 0.31, 0.74),
    brass = metal(0xd39545, 0.26),
    orange = metal(0xfe6418, 0.3, 0.42);
  const logoTexture = new T.CanvasTexture(canvas);
  logoTexture.colorSpace = T.SRGBColorSpace;
  logoTexture.anisotropy = 4;
  function geo(g, geometry, m, x = 0, y = 0, z = 0) {
    const o = new T.Mesh(geometry, m);
    o.position.set(x, y, z);
    g.add(o);
    return o;
  }
  function box(g, m, x, y, z, w, h, d, r = 0) {
    return geo(
      g,
      r ? new RoundedBoxGeometry(w, h, d, r > 0.1 ? 3 : 1, r) : new T.BoxGeometry(w, h, d),
      m,
      x,
      y,
      z,
    );
  }
  function cyl(g, m, x, y, z, r, length, axis = 'z', sides = 36, r2 = r) {
    const o = geo(g, new T.CylinderGeometry(r, r2, length, sides), m, x, y, z);
    if (axis === 'z') o.rotation.x = pi / 2;
    if (axis === 'x') o.rotation.z = -pi / 2;
    return o;
  }
  function ring(g, m, x, y, z, r, t, axis = 'z', sides = 48) {
    const o = geo(g, new T.TorusGeometry(r, t, 8, sides), m, x, y, z);
    if (axis === 'x') o.rotation.y = pi / 2;
    if (axis === 'y') o.rotation.x = pi / 2;
    return o;
  }
  const curve = (p) => new T.CatmullRomCurve3(p.map((a) => V(...a)));
  function pipe(g, m, p, r, n = 28, rad = 14) {
    return geo(g, new T.TubeGeometry(curve(p), n, r, rad, false), m);
  }
  function bolt(g, x, y, z, r = 0.055, m = satin) {
    cyl(g, gun, x, y, z, r * 1.33, 0.023, 'z', 14);
    cyl(g, m, x, y, z + 0.027, r, 0.047, 'z', 6);
    cyl(g, carbon, x, y, z + 0.052, r * 0.47, 0.005, 'z', 6);
  }
  function decal(g, x, y, z, w, color) {
    const m = metal(color, 0.44, 0.22);
    m.map = logoTexture;
    m.alphaTest = 0.32;
    return geo(g, new T.PlaneGeometry(w, (w * 242) / 1040), m, x, y, z);
  }
  function studs(g, w, h, z, r = 0.05) {
    for (const s of [-1, 1]) for (const t of [-1, 1]) bolt(g, s * w, t * h, z, r);
  }
  function collar(g, x, y, z, r, axis = 'x') {
    cyl(g, carbon, x, y, z, r, 0.34, axis);
    for (const a of [-0.123, 0.123]) {
      cyl(g, polish, x + (axis === 'x' ? a : 0), y + (axis === 'y' ? a : 0), z, r + 0.012, 0.062, axis);
      box(
        g,
        brass,
        x + (axis === 'x' ? a : 0),
        y + (axis === 'y' ? a : r),
        z + (axis === 'y' ? r : 0),
        0.077,
        0.061,
        0.055,
      );
    }
  }
  function fan(g, x, y, z, r, m, count) {
    const center = group(g, x, y, z);
    cyl(center, seal, 0, 0, -0.048, r, 0.1);
    for (let i = 0; i < count; i++) {
      const blade = group(center);
      blade.rotation.z = (tau * i) / count;
      const shape = new T.Shape();
      shape.moveTo(0.12 * r, 0);
      shape.quadraticCurveTo(0.76 * r, 0.02 * r, 0.88 * r, 0.38 * r);
      shape.lineTo(0.72 * r, 0.57 * r);
      shape.quadraticCurveTo(0.63 * r, 0.25 * r, 0.1 * r, 0.12 * r);
      const fin = geo(
        blade,
        new T.ExtrudeGeometry(shape, { depth: 0.022, bevelEnabled: false, curveSegments: 6 }),
        m,
      );
      fin.rotation.x = 0.18;
    }
    cyl(center, gun, 0, 0, 0.054, r * 0.245, 0.15);
    bolt(center, 0, 0, 0.128, r * 0.12);
  }
