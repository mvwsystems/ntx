  // Direct-drive crankcase, black shroud, machined fan guard and intake.
  box(core, cast, 0, -0.69, -0.22, 2.6, 2.35, 1.58, 0.34);
  box(core, gun, 0, -1.79, -0.04, 2.39, 0.43, 1.77, 0.12);
  box(core, black, 0, -1.99, 0, 2.77, 0.16, 1.95, 0.045);
  box(core, carbon, 0, 0.24, 0.34, 2.29, 1.79, 1.12, 0.32);
  box(core, black, 0, 0.94, 0.29, 2.78, 0.6, 1.26, 0.14);
  for (let i = 0; i < 5; i++) box(core, gun, 0, 0.75 + i * 0.095, 0.91, 2.49, 0.033, 0.043, 0.011);
  for (let s of [-1, 1]) {
    box(core, cast, s * 1.19, -1.2, 0, 0.38, 1.28, 1.08, 0.12);
    cyl(core, satin, s * 1.14, -1.71, 0.55, 0.105, 0.32);
    for (let i = 0; i < 3; i++) bolt(core, s * 0.93, -1.37 + 0.42 * i, 0.67, 0.08);
    const jug = group(core, s * 0.65, -0.16, 0);
    jug.rotation.z = -s * 0.86;
    cyl(jug, gun, 0, 0.43, 0, 0.61, 1.05, 'y');
    for (let j = 0; j < 7; j++) cyl(jug, cast, 0, 0.12 + j * 0.127, 0, 0.676, 0.055, 'y', 24);
    for (let dx of [-0.38, 0.38]) cyl(jug, satin, dx, 0.55, 0.5, 0.065, 1.15, 'y', 14);
    pipe(
      core,
      black,
      [
        [s * 1.08, -1.7, 0.41],
        [s * 1.44, -1.22, 0.67],
        [s * 1.28, -0.3, 0.59],
        [s * 0.86, 0.47, 0.92],
      ],
      0.064,
    );
  }
  const drive = group(core, 0, -0.74, 0.91);
  cyl(drive, black, 0, 0, -0.05, 1.15, 0.51);
  ring(drive, gun, 0, 0, 0.21, 1.07, 0.055);
  fan(drive, 0, 0, 0.17, 0.99, gun, 14);
  for (let i = 0; i < 9; i++) ring(drive, black, 0, 0, 0.355, 0.29 + 0.094 * i, 0.023);
  for (let i = 0; i < 8; i++) {
    const a = (i * pi) / 4;
    box(drive, black, 0.67 * Math.cos(a), 0.67 * Math.sin(a), 0.356, 0.83, 0.045, 0.045).rotation.z = a;
    bolt(drive, 1.085 * Math.cos(a), 1.085 * Math.sin(a), 0.253, 0.048);
  }
  box(core, gun, 0, 0.51, 1, 1.73, 0.51, 0.22, 0.1);
  box(core, carbon, 0, 0.51, 1.12, 1.59, 0.42, 0.05, 0.06);
  decal(core, 0, 0.5, 1.151, 1.21, 0xe5e7e8);
  for (const s of [-1, 1]) bolt(core, s * 0.72, 0.51, 1.15, 0.038);
  cyl(core, black, 0.94, 1.03, 0.98, 0.185, 0.15);
  cyl(core, gun, -0.98, 1.04, 0.99, 0.149, 0.15);
  box(core, carbon, 0, 1.28, 0.36, 1.23, 0.36, 0.79, 0.075);
  // Dipstick, brackets and front-case fasteners.
  ring(core, brass, 1.42, 0.99, 0.695, 0.136, 0.034);
  pipe(
    core,
    brass,
    [
      [1.42, 0.858, 0.695],
      [1.36, 0.776, 0.71],
      [1.31, 0.65, 0.7],
    ],
    0.027,
    8,
    8,
  );
  for (const s of [-1, 1]) {
    bolt(core, 0.607 * s, 0.982, 0.943, 0.046);
    bolt(core, 0.762 * s, 1.156, 0.876, 0.031);
  }
  // V banks are independently movable children of one named subsystem.
  for (const s of [-1, 1]) {
    const bank = group(s < 0 ? left : right, s * 1.59, 0.19, 0.1);
    bank.rotation.z = -s * 0.75;
    box(bank, cast, 0, -0.03, -0.16, 1.31, 1.52, 1.45, 0.14);
    for (let j = 0; j < 10; j++) box(bank, gun, 0, -0.68 + j * 0.146, -0.09, 1.48, 0.071, 1.52, 0.028);
    box(bank, satin, 0, 0.02, 0.604, 1.405, 1.64, 0.18, 0.12);
    box(bank, black, 0, 0.015, 0.718, 1.35, 1.55, 0.27, 0.16);
    box(bank, carbon, 0, 0, 0.856, 1.12, 1.31, 0.053, 0.105);
    for (let j = -3; j <= 3; j++) box(bank, gun, j * 0.133, 0, 0.896, 0.043, 1.09, 0.048, 0.019);
    studs(bank, 0.565, 0.659, 0.845, 0.057);
    for (let a of [-0.44, 0.44]) {
      cyl(bank, bronze, a, 0.802, -0.22, 0.124, 0.18, 'y', 6);
      cyl(bank, satin, a, 0.927, -0.22, 0.07, 0.129, 'y');
      cyl(bank, polish, a, 0.2, -0.88, 0.055, 1.44, 'y', 12);
      for (let k = 0; k < 7; k++) ring(bank, satin, a, 0.45 + k * 0.053, -0.88, 0.121, 0.018, 'y', 16);
    }
    for (const x of [-0.47, 0.47]) bolt(bank, x, 0, 0.91, 0.041, gun);
    box(bank, black, 0, -0.09, 0.93, 0.79, 0.143, 0.036, 0.019);
    for (let stripe = -1; stripe <= 1; stripe++)
      box(bank, stripe ? gun : titan, 0, -0.09 + stripe * 0.039, 0.952, 0.622, 0.018, 0.013);
  }
  // Compressor volute with a progressively widening scroll and bladed inducer.
  const snail = group(turbo, -1.59, 1.5, -0.1);
  snail.rotation.y = -0.12;
  cyl(snail, bronze, 0, 0, -0.48, 0.57, 0.63);
  ring(snail, titan, 0, 0, -0.79, 0.49, 0.085);
  cyl(snail, gun, 0, 0, -0.07, 0.694, 0.42);
  cyl(snail, cast, 0, 0, 0.16, 0.515, 0.39, 'z', 56, 0.64);
  const spiral = Array.from({ length: 43 }, (_, j) => {
    const t = j / 42,
      a = pi * 0.5 + tau * (t - 1),
      r = 0.37 + 0.21 * t;
    return [r * Math.cos(a), r * Math.sin(a), 0.105];
  });
  const scroll = pipe(snail, cast, spiral, 0.247, 88, 22),
    pos = scroll.geometry.attributes.position;
  const sc = curve(spiral);
  for (let i = 0; i < pos.count; i++) {
    const a = Math.floor(i / 23) / 88,
      c = sc.getPointAt(a),
      v = V()
        .fromBufferAttribute(pos, i)
        .lerp(c, 0.59 * (1 - a));
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  scroll.geometry.computeVertexNormals();
  pipe(
    snail,
    cast,
    [
      [0, 0.58, 0.105],
      [0.34, 0.58, 0.11],
      [0.61, 0.58, 0.13],
    ],
    0.238,
  );
  ring(snail, polish, 0, 0, 0.396, 0.44, 0.05);
  ring(snail, gun, 0, 0, 0.411, 0.396, 0.023);
  cyl(snail, satin, 0, 0, 0.35, 0.413, 0.143);
  fan(snail, 0, 0, 0.421, 0.391, polish, 11);
  ring(snail, polish, 0, 0, 0.478, 0.408, 0.031);
  for (let i = 1; i <= 7; i++) bolt(snail, 0.63 * Math.cos(i * 0.78), 0.63 * Math.sin(i * 0.78), 0.29, 0.037);
  cyl(snail, satin, -0.57, -0.52, 0.05, 0.211, 0.41);
  ring(snail, polish, -0.57, -0.52, 0.25, 0.168, 0.028);
  pipe(
    snail,
    carbon,
    [
      [-0.56, -0.5, 0.24],
      [-0.85, 0.01, 0.17],
      [-0.46, 0.77, 0.18],
      [0.17, 0.77, 0.21],
      [0.3, 0.68, 0.23],
    ],
    0.035,
  );
  collar(snail, 0.519, 0.583, 0.112, 0.251);
  // Charge-cooler plenum, end tanks and TIG seams.
  const plenum = group(cooler, 0, 1.86, 0.39);
  box(plenum, satin, 0, 0, 0, 1.74, 0.82, 1.06, 0.105);
  box(plenum, cast, 0, 0, 0.518, 1.585, 0.683, 0.05, 0.035);
  box(plenum, satin, 0, 0, 0.548, 1.545, 0.641, 0.025, 0.021);

  for (const s of [-1, 1]) {
    box(plenum, polish, 0, s * 0.345, 0.55, 1.61, 0.062, 0.061, 0.024);
    box(plenum, polish, s * 0.787, 0, 0.55, 0.061, 0.7, 0.061, 0.025);
    for (let i = -14; i <= 14; i++)
      ring(plenum, satin, i * 0.054, s * 0.345, 0.554, 0.034, 0.008, 'x', 9).rotation.x = 0.24;
    for (let i = -5; i <= 5; i++) ring(plenum, satin, s * 0.787, i * 0.055, 0.554, 0.034, 0.009, 'y', 9);
    cyl(plenum, polish, s * 0.91, 0, 0.16, 0.119, 0.19, 'x');
    cyl(plenum, black, s * 1.053, 0, 0.16, 0.14, 0.17, 'x', 8);
    cyl(plenum, brass, s * 1.154, 0, 0.16, 0.096, 0.075, 'x');
  }
  box(plenum, satin, -0.02, 0.462, -0.055, 1.63, 0.45, 0.923, 0.196);
  box(plenum, gun, 0, -0.461, 0, 1.32, 0.121, 0.91, 0.034);
  cyl(plenum, black, 0.595, 0.76, 0.01, 0.135, 0.218, 'y');
  ring(plenum, polish, 0.595, 0.874, 0.01, 0.131, 0.013, 'y');
  // TIG-welded exhaust, overbank elbow and stainless manifold.
  const elbow = [
    [0.41, 0.08, -0.74],
    [1.28, 0.23, -0.91],
    [2.17, 0.62, -0.64],
    [2.28, 1.38, -0.6],
    [1.96, 1.77, -0.64],
    [1.37, 1.65, -0.76],
    [0.86, 1.18, -0.93],
    [0.18, 1.02, -1.03],
  ];
  pipe(exhaust, titan, elbow, 0.217, 70, 26);
  const tube = curve(elbow);
  for (let t of [0.098, 0.32, 0.51, 0.67, 0.88]) {
    const p = tube.getPointAt(t),
      a = tube.getTangentAt(t);
    for (const d of [-0.037, 0, 0.037]) {
      const band = ring(
        exhaust,
        d ? polish : bronze,
        ...p.clone().addScaledVector(a, d).toArray(),
        0.22,
        d ? 0.01 : 0.024,
      );
      band.quaternion.setFromUnitVectors(V(0, 0, 1), a);
    }
  }
  pipe(
    exhaust,
    cast,
    [
      [-1.59, 1.5, -0.92],
      [-1.65, 0.57, -1.12],
      [-0.94, -0.61, -1.25],
      [0.25, -0.8, -1.34],
      [1.56, -0.19, -0.91],
      [1.68, 0.15, -0.69],
    ],
    0.169,
  );
  pipe(
    exhaust,
    gun,
    [
      [-1.55, 1.48, -0.89],
      [-0.42, 1.05, -1],
      [0.25, 1.02, -1.05],
    ],
    0.158,
  );
  pipe(
    exhaust,
    titan,
    [
      [1.92, 1.72, -0.6],
      [2.29, 1.63, -0.24],
      [2.41, 1.38, 0.08],
      [2.38, 1.29, 0.36],
    ],
    0.175,
  );
  cyl(exhaust, seal, 2.38, 1.29, 0.369, 0.157, 0.02);
  ring(exhaust, polish, 2.38, 1.29, 0.39, 0.169, 0.02);
  // Front exchanger: slotted face, liquid ports and independent fan.
  const rad = group(exchanger, 0, -1.48, 1.758);
  fan(rad, 0, 0.04, -0.28, 0.57, gun, 9);
  box(rad, seal, 0, 0, 0, 2.47, 1.09, 0.405, 0.068);
  for (let i = -39; i <= 39; i++) box(rad, gun, i * 0.026, 0, 0.205, 0.009, 0.935, 0.027);
  for (let j = -8; j <= 8; j++) box(rad, black, 0, j * 0.056, 0.228, 2.116, 0.027, 0.043);
  for (const s of [-1, 1]) {
    box(rad, black, 0, 0.511 * s, 0.056, 2.47, 0.09, 0.459, 0.036);
    box(rad, gun, 0, 0.531 * s, 0.289, 2.19, 0.018, 0.024);
    box(rad, black, s * 1.147, 0, 0.02, 0.241, 1.156, 0.52, 0.082);
    cyl(rad, gun, s * 1.126, 0.632, 0.04, 0.109, 0.19, 'y', 6);
    cyl(rad, polish, s * 1.126, 0.753, 0.04, 0.103, 0.1, 'y');
    for (const v of [-1, 1]) bolt(rad, s * 1.15, v * 0.431, 0.282, 0.052, bronze);
  }
  box(rad, carbon, 0, 0, 0.258, 1.79, 0.36, 0.025, 0.012);
  decal(rad, 0, 0, 0.276, 1.57, 0xffffff);
  // Reservoir and pump share a mounting station in the schematic.
  const tank=mount(6,[.48,-.98,.12],[2.02,-1.54,1.35]);
  const reservoir=group(tank,1.95,-1.54,.95);
  box(reservoir,satin,0,0,0,1.01,.63,.93,.058);
  box(reservoir,cast,0,0,.464,.987,.59,.044,.035);
  cyl(reservoir,polish,.19,.36,0,.14,.117,'y',18);
  for(const s of [-1,1])for(const t of [-1,1])bolt(reservoir,s*.405,t*.2,.49,.031,gun);
  decal(reservoir,0,0,.493,.72,0x121518);
  const pumpBody=group(tank,1.89,-.66,1.06);
  pumpBody.name='Coolant_Pump';
  cyl(pumpBody,carbon,0,0,0,.235,.45);
  ring(pumpBody,polish,0,0,.226,.195,.026);
  cyl(pumpBody,gun,0,0,.235,.163,.032);
