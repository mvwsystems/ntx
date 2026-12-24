  // Each thermal route is generated in engine space. Its end points are
  // defined in the local frame of the part that owns that port.
  const hot = new T.Color(amber),
    cold = new T.Color(cyan);
  const plumbing = group(engine),
    xray = group(engine);
  const ports = (mesh, x, y, z) => [mesh, x, y, z];
  const routes = [];
  const pathMaterials = [];
  const pipeMat = metal(0x15181d, 0.4, 0.39),
    intakeMat = metal(0xa3a5a7, 0.32, 0.79);
  const addFlow = (points, color, end = color, diameter = 0.035, shell = null, particles = 4, steps = 30) => {
    const c = curve(points.map((p) => p.slice(1)));
    const geometry = new T.TubeGeometry(c, steps, diameter, 8, false);
    const colors = new Float32Array(geometry.attributes.position.count * 3);
    for (let i = 0; i <= steps; i++)
      for (let j = 0; j <= 8; j++) {
        color
          .clone()
          .lerp(end, smooth(i / steps, 0.35, 0.75))
          .toArray(colors, (9 * i + j) * 3);
      }
    geometry.setAttribute('color', new T.BufferAttribute(colors, 3));
    const layer = (radius, opacity) => {
      const mat = new T.MeshBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity,
        depthWrite: false,
        blending: T.AdditiveBlending,
        toneMapped: false,
      });
      const b = geometry.clone();
      const mesh = geo(xray, b, mat);
      mesh.renderOrder = 7;
      mesh.frustumCulled = false;
      pathMaterials.push([mat, opacity]);
      return { mesh, radius };
    };
    const skins = [layer(diameter, 0.79), layer(2.3 * diameter, 0.117), layer(4 * diameter, 0.038)];
    if (shell) {
      const solid = geo(plumbing, geometry.clone(), shell[0]);
      solid.frustumCulled = false;
      skins.push({ mesh: solid, radius: shell[1] });
    }
    geometry.dispose();
    routes.push({ points, c, skins, steps, particles, color, end, diameter });
  };
  const C = (...a) => ports(cooler, ...a),
    B = (...a) => ports(core, ...a),
    R = (...a) => ports(exchanger, ...a),
    G = (...a) => ports(turbo, ...a);
  addFlow(
    [
      G(-1.59, 2.08, 0.025),
      G(-0.984, 2.08, 0.09),
      C(-0.68, 2.48, 0.29),
      C(-0.19, 2.5, 0.415),
      C(0, 2.26, 0.465),
    ],
    hot,
    hot,
    0.055,
    [intakeMat, 0.193],
    5,
  );
  const tempered=new T.Color(0x49d9f9), chilled=new T.Color(0x175aff);
  // Horizontal liquid passes run behind the vertical charge-air channels.
  for (let j = -2; j <= 2; j++) {
    const y = 1.86 + j * 0.126;
    addFlow(
      [C(-0.996, 1.86, 0.54), C(-0.7, y, 0.47), C(0.7, y, 0.47), C(0.996, 1.86, 0.54)],
      chilled,
      hot,
      0.025,
      null,
      3,
      16,
    );
  }
  for (const x of [-0.535, -0.268, 0, 0.268, 0.535]) {
    addFlow(
      [
        C(0, 2.26, 0.465),
        C(x * 0.93, 2.194, 0.659),
        C(x, 1.88, 0.681),
        C(x, 1.534, 0.68),
        C(x * 0.61, 1.38, 0.57),
      ],
      hot,
      cold,
      0.027,
      null,
      3,
      20,
    );
    addFlow(
      [C(x * 0.61, 1.38, 0.57), B(x * 0.67, 1.09, 0.48), B(x * 0.83, 0.78, 0.355)],
      cold,
      cold,
      0.025,
      null,
      2,
      12,
    );
  }
  // Liquid circuit. The right port of the intercooler goes to the tank.
  // The pump feeds the right radiator port, the left feeds the intercooler.
  const A=(...a)=>ports(tank,...a);

  const hose=[pipeMat,0.058];
  addFlow([C(.996,1.86,.54),C(1.63,1.86,.55),B(2.23,1.48,.74),B(2.61,.02,1.04),
    A(2.68,-.59,1.11),A(2.65,-1.3,1.12),A(2.43,-1.39,1.1)],hot,hot,.043,hose,9,48);
  addFlow([A(2.43,-1.39,1.1),A(2.23,-1.55,1.35),A(1.72,-1.56,1.35),A(1.6,-1.19,1.06)],hot,tempered,.06,null,4);
  addFlow([A(1.6,-1.19,1.06),A(1.6,-.97,1.06),A(1.89,-.88,1.06),A(1.89,-.66,1.06)],tempered,tempered,.04,hose,2);
  addFlow([A(1.89,-.66,1.06),A(1.64,-.5,1.32),R(1.21,-.49,1.77),R(1.126,-.685,1.798)],tempered,tempered,.041,hose,3);
  for(let i=-2;i<=2;i++) addFlow([
    R(1.126,-.685,1.798), R(1.126,-1.48+i*.173,1.959), R(.92,-1.48+i*.173,1.996),
    R(-.92,-1.48+i*.173,1.996),R(-1.126,-1.48+i*.173,1.959),R(-1.126,-.685,1.798)
  ],tempered,chilled,.025,null,5,32);
  addFlow([R(-1.126,-.685,1.798),R(-1.34,-.48,1.798), B(-2.22,-.26,1.22),
    C(-2.41,.92,.79),C(-2.15,1.63,.69),C(-1.51,1.86,.55),C(-.996,1.86,.54)
  ],chilled,chilled,.052,hose,9,48);

  // Refit the vertices in place, avoiding per-frame TubeGeometry allocations.
  const tmp = V(),
    up = V(0, 1, 0),
    across = V(1, 0, 0),
    tangent = V(),
    normal = V(),
    binormal = V(),
    radial = V();
  function refit(r) {
    r.points.forEach(([o, x, y, z], i) => r.c.points[i].set(x, y, z).add(o.position));
    r.c.updateArcLengths();
    for (let i = 0; i <= r.steps; i++) {
      const t = i / r.steps;
      r.c.getPointAt(t, tmp);
      r.c.getTangentAt(t, tangent);
      if (!i) normal.copy(Math.abs(tangent.y) > 0.96 ? across : up);
      binormal.crossVectors(tangent, normal).normalize();
      normal.crossVectors(binormal, tangent).normalize();
      for (let j = 0; j <= 8; j++) {
        radial
          .copy(normal)
          .multiplyScalar(-Math.cos((j * pi) / 4))
          .addScaledVector(binormal, Math.sin((j * pi) / 4));
        for (const { mesh, radius } of r.skins) {
          const { position, normal: n } = mesh.geometry.attributes,
            idx = i * 9 + j;
          position.setXYZ(
            idx,
            tmp.x + radial.x * radius,
            tmp.y + radial.y * radius,
            tmp.z + radial.z * radius,
          );
          n.setXYZ(idx, radial.x, radial.y, radial.z);
        }
      }
    }
    for (const { mesh } of r.skins) {
      const a = mesh.geometry.attributes;
      a.position.needsUpdate = true;
      a.normal.needsUpdate = true;
    }
  }
  const count = routes.reduce((n, r) => n + r.particles, 0);
  const pulses = new T.InstancedMesh(
    new T.ConeGeometry(1, 2.8, 9),
    new T.MeshBasicMaterial({
      transparent: true,
      depthWrite: false,
      toneMapped: false,
      blending: T.AdditiveBlending,
    }),
    count,
  );
  const sparks = new T.BufferGeometry();
  for (const attr of ['position', 'color'])
    sparks.setAttribute(attr, new T.BufferAttribute(new Float32Array(count * 3), 3));
  const glow = new T.Points(
    sparks,
    new T.PointsMaterial({
      size: 0.305,
      vertexColors: true,
      map: halo,
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    }),
  );
  pulses.frustumCulled = glow.frustumCulled = false;
  pulses.renderOrder = 9;
  glow.renderOrder = 8;
  xray.add(pulses, glow);
  const marker = new T.Object3D(),
    shade = new T.Color();
  function pump(seconds, alpha) {
    let j = 0;
    for (const r of routes)
      for (let k = 0; k < r.particles; k++) {
        const t = ((seconds * 1.21) / r.particles + k / r.particles + 0.035) % 1;
        r.c.getPointAt(t, marker.position);
        r.c.getTangentAt(t, tangent);
        marker.quaternion.setFromUnitVectors(up, tangent);
        marker.scale.setScalar(r.diameter * 1.61);
        marker.updateMatrix();
        shade.copy(r.color).lerp(r.end, smooth(t, 0.35, 0.75));
        sparks.attributes.position.setXYZ(j, ...marker.position.toArray());
        sparks.attributes.color.setXYZ(j, shade.r, shade.g, shade.b);
        pulses.setMatrixAt(j, marker.matrix);
        pulses.setColorAt(j, shade.lerp(white, 0.15));
        j++;
      }
    pulses.instanceColor.needsUpdate = pulses.instanceMatrix.needsUpdate = true;
    sparks.attributes.position.needsUpdate = sparks.attributes.color.needsUpdate = true;
    pulses.material.opacity = alpha;
    glow.material.opacity = 0.82 * alpha;
  }
  const white = new T.Color(0xffffff);
