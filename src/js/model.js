  // Optional production GLB hook. Set this to a URL, or pass a data: URI.
  // Export seven named roots in the neutral coordinate system used above.
  // Give Blueprinted_Cylinder_Heads two children Bank_L and Bank_R.
  // Keep pivots at engine origin. Update the anchors and ports if units change.
  const MODEL_URL = root.dataset.modelUrl || '';
  if (MODEL_URL) {
    const { scene: asset } = await new GLTFLoader().loadAsync(MODEL_URL);
    asset.updateMatrixWorld(true);
    const replacements = movers.map(({ id, g }) => {
      const parent = asset.getObjectByName(data[id].key);
      const source = id === 3 ? parent?.getObjectByName(g.name) : parent;
      if (!source?.isObject3D) throw Error('Missing GLB group: ' + data[id].key + ' ' + g.name);
      return source;
    });
    movers.forEach(({ g }, i) => {
      g.traverse((o) => {
        if (o.isMesh) o.geometry.dispose();
      });
      g.clear();
      g.attach(replacements[i]);
    });
  }
  // Batch the machined details by finish, preserving independent group pivots.
  function batch(g) {
    const batches = new Map();
    g.updateMatrixWorld(true);
    g.traverse((o) => {
      if (!o.isMesh) return;
      let buffer = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
      buffer.applyMatrix4(o.matrixWorld);
      const a = batches.get(o.material) || [];
      a.push(buffer);
      batches.set(o.material, a);
      o.geometry.dispose();
    });
    g.clear();
    for (const [surface, geometries] of batches) {
      geo(g, mergeGeometries(geometries), surface);
      geometries.forEach((b) => b.dispose());
    }
  }
  const pickables = [];
  for (const m of movers) {
    if (!MODEL_URL) batch(m.g);
    const unique = new Map();
    function clone(src) {
      if (unique.has(src)) return unique.get(src);
      const material = src.clone();
      unique.set(src, material);
      m.mats.push({
        material,
        emission: material.emissive?.clone(),
        color: material.color?.clone(),
        baseOpacity: material.opacity,
        blend: material.transparent,
        write: material.depthWrite,
      });
      return material;
    }
    m.g.traverse((o) => {
      if (!o.isMesh) return;
      o.material = Array.isArray(o.material) ? o.material.map(clone) : clone(o.material);
      o.userData.owner = m;
      pickables.push(o);
      m.surfaces.push(o);
    });
    m.glow = 0;
    m.mute = 0;
  }
  // A translucent extrusion traces the silhouette of the selected hardware.
  const outlineMat = new T.ShaderMaterial({
    uniforms: { tone: { value: new T.Color(amber) }, amount: { value: 0 } },
    vertexShader:
      'void main(){vec4 p=modelViewMatrix*vec4(position,1.);p.xyz+=normalize(normalMatrix*normal)*.024;gl_Position=projectionMatrix*p;}',
    fragmentShader: 'uniform vec3 tone;uniform float amount;void main(){gl_FragColor=vec4(tone,amount);}',
    transparent: true,
    depthWrite: false,
    side: T.BackSide,
    blending: T.AdditiveBlending,
  });
  for (const m of movers) {
    m.outline = outlineMat.clone();
    for (const obj of m.surfaces) {
      const edge = new T.Mesh(obj.geometry, m.outline);
      edge.visible = false;
      edge.userData.edge = true;
      obj.add(edge);
      obj.userData.contour = edge;
    }
  }
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = shadowCanvas.height = 128;
  const ctx = shadowCanvas.getContext('2d'),
    grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, '#fff');
  grad.addColorStop(0.16, '#ffffffbd');
  grad.addColorStop(0.47, '#ffffff47');
  grad.addColorStop(1, '#ffffff00');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const halo = new T.CanvasTexture(shadowCanvas);
  const shadow = new T.Sprite(
    new T.SpriteMaterial({ color: 0, map: halo, transparent: true, opacity: 0.95, depthWrite: false }),
  );
  shadow.scale.set(7, 0.92, 1);
  shadow.position.set(0, -2.23, 0);
  scene.add(shadow);

