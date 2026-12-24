  function phase(p) {
    const current = p < 0.35 ? 0 : p <= 0.650001 ? 1 : 2;
    rail.style.transform = 'scaleY(' + p + ')';
    if (current !== lastPhase) {
      lastPhase = current;
      inspect = current === 1;
      root.dataset.inspect = String(inspect);
      slots.inert = index.inert = !inspect||flowOn;
      if (!inspect) {
        reset();
        parallaxX = parallaxY = 0;
        view.style.cursor = model||flowOn?'grab':'default';
      }
      hint.textContent = ['Scroll to explode', 'Scroll to reassemble', 'Back to start'][current];
      find('.scrollIcon').style.transform = current === 2 ? 'rotate(180deg)' : '';
      buttons.forEach((b, i) => {
        if (i === current) b.setAttribute('aria-current', 'step');
        else b.removeAttribute('aria-current');
      });
    }
    if (lastProgress < 0.964 && p >= 0.964 && lastProgress >= 0 && !reduced.matches) {
      gsap.fromTo(
        state,
        { pulse: 0 },
        {
          pulse: 1,
          duration: 0.25,
          repeat: 1,
          yoyo: true,
          ease: 'power2.inOut',
          onUpdate: wake,
          overwrite: 'auto',
        },
      );
    }
    lastProgress = p;
  }
  const world = V();
  function positionHUD() {
    movers.forEach((m) => {
      if(model){world.copy(m.anchor);
      m.g.localToWorld(world);
      world.project(camera);
      m.x = (world.x + 1) * width * 0.5;
      m.y = (1 - world.y) * height * 0.5;
      }
      m.pin.style.transform = 'translate3d(' + Math.round(m.x - 21) + 'px,' + Math.round(m.y - 21) + 'px,0)';
    });
    if (!selected) return;
    const { x, y } = selected,
      gap = compact ? 12 : 24;
    const cap = stageTop + Math.min(gap,16),
      base = height - stageBottom - gap;
    let X, Y, linkX, linkY, midX, midY;
    if(compact){
      X=(width-wCard)/2;Y=lock?(height-hCard)/2:y>height*.51?cap:base-hCard;
      linkX=X+wCard/2;linkY=Y;midX=x;midY=y;
    }else{
      X=lock?Math.max(12,width*.025):x>width*.56?width*.30:width-wCard-gap;
      Y=clamp((height-hCard)/2,cap,Math.max(cap,base-hCard));
      linkX=x<X?X:X+wCard;linkY=clamp(y+(y>height/2?-38:38),Y+24,Y+hCard-24);
      midX=x+(linkX-x)*.55;midY=linkY;
    }
    leader.style.visibility=compact?'hidden':'visible';
    card.style.transform = 'translate3d(' + Math.round(X) + 'px,' + Math.round(Y) + 'px,0)';
    leader.firstElementChild.setAttribute(
      'd',
      'M' + x + ' ' + y + ' L' + midX + ' ' + midY + ' L' + linkX + ' ' + linkY,
    );
    const dot = leader.lastElementChild;
    dot.setAttribute('cx', linkX);
    dot.setAttribute('cy', linkY);
  }
  let stageTop, stageBottom;
  function size() {
    width = Math.max(1, stage.clientWidth);
    height = Math.max(1, stage.clientHeight);
    compact = narrow.matches && !(height <= 520 && width > height);
    stageTop = find('header').offsetHeight;
    stageBottom = find('footer').offsetHeight;
    renderer?.setPixelRatio(Math.min(devicePixelRatio, 1.85, Math.sqrt(3200000 / (width * height))));
    renderer?.setSize(width, height, false);
    camera.aspect = width / height;
    if (selected) {
      overflow();
      wCard = card.offsetWidth;
      hCard = card.offsetHeight;
    }
    wake();
  }
  function applyLook(m, dt, f) {
    const chosen = selected && m.id === selected.id;
    const intensity = chosen ? 1 : 0,
      dim = lock && m.id !== lock.id ? 1 : 0;
    m.glow = mix(m.glow, intensity, dt);
    m.mute = mix(m.mute, dim, dt);
    const col = m.id === 1 || m.id === 2 ? cold : hot;
    const outer = [1, 3, 5].includes(m.id),
      opacity = (1 - 0.65 * m.mute) * mix(1, outer ? 0.18 : 0.46, f);
    const style = outer ? 0.54 : 0.61;
    for (const o of m.mats) {
      const mat = o.material;
      mat.opacity = o.baseOpacity * opacity;
      const blended = o.blend || opacity < 0.999;
      if (mat.transparent !== blended) {
        mat.transparent = blended;
        mat.needsUpdate = true;
      }
      mat.depthWrite = blended ? false : o.write;
      if (o.color) mat.color.copy(o.color).multiplyScalar(mix(1, style, f));
      if (o.emission) {
        mat.emissive
          .copy(col)
          .multiplyScalar(m.glow * mix(0.132, 0.054, f))
          .add(o.emission);
      }
    }
    m.outline.uniforms.tone.value.copy(col);
    m.outline.uniforms.amount.value = m.glow * mix(0.49, 0.032, f);
    for (const o of m.surfaces) o.userData.contour.visible = m.glow > 0.015;
    return Math.abs(m.mute - dim) > 0.001 || Math.abs(m.glow - intensity) > 0.001;
  }
  function render(now) {
    raf = 0;
    if (!visible || !ready) return;
    const dt = clamp((now - lastTick) / 1000, 0.001, 0.06),
      ease = reduced.matches ? 1 : 1 - Math.exp(-dt * 14);
    clock += dt;
    lastTick = now;
    const p = state.p,
      f = state.flow;
    const e = p < 0.35 ? smooth(p, 0, 0.35) : 1 - smooth(p, 0.65, 1);
    phase(p);
    if(flowOn&&!model){mapProgress();return}
    if (!renderer || !model) {
      yaw=mix(yaw,parallaxX,ease);pitch=mix(pitch,parallaxY,ease);
      positionPhotos(e);
      if(inspect&&!flowOn)positionHUD();
      if(Math.abs(yaw-parallaxX)+Math.abs(pitch-parallaxY)>.0003)wake();
      return;
    }
    if (e !== lastE) {
      for (const m of movers) m.g.position.copy(m.delta).multiplyScalar(e);
      for (const r of routes) if (f > 0 || r.skins.length === 4) refit(r);
      lastE = e;
    } else if (f > 0 && !xray.visible) routes.forEach(refit);
    xray.visible = f > 0.00001;
    plumbing.visible = f < 0.999;
    if (xray.visible) {
      for (const [mat, opacity] of pathMaterials) mat.opacity = opacity * f;
      pump(reduced.matches ? 0 : clock, f);
    }
    for (const m of [pipeMat, intakeMat]) {
      m.transparent = f > 0.001;
      m.opacity = 1 - f;
      m.depthWrite = f < 0.001;
    }
    let moving = false;
    for (const m of movers) if (applyLook(m, ease, f)) moving = true;
    const tx = targetYaw + parallaxX,
      ty = targetPitch + parallaxY;
    yaw = mix(yaw, tx, ease);
    pitch = mix(pitch, ty, ease);
    const autoYaw = p < 0.35 ? mix(0.36, 0.03, e) : mix(-0.31, 0.03, e);
    engine.rotation.set(0.135 - 0.046 * e + pitch, autoYaw + yaw, 0, 'YXZ');
    const cx = compact ? 0.478 : .606+.026*f,
      cy = compact ? mix(mix(0.568, 0.516, e),flowOn?(stageTop+loop.offsetHeight+height-stageBottom+12)/(2*height):.63,f) : 0.495;
    const showHint = compact && height > 590;
    const multiplier = showHint && height < 740 ? 1.065 : 1;
    const areaH = height - stageTop - stageBottom;
    const sizeY = compact
      ? multiplier *
        Math.max(
          (mix(5.66, 9.44, e) * height) / (areaH * mix(0.708, 0.9, e) - 54 * f),
          (mix(6.57, 10.72, e) * height) / width,
        )
      : Math.max(
          (mix(5.89, 9.63, e) * height) / areaH,
          (mix(5.76, 9.41, e) * height) / (width * mix(0.432, 0.517, e)),
        );
    const fit=compact&&flowOn? Math.max(sizeY,(6.06+3.56*e)*height/Math.max(85,areaH-loop.offsetHeight-25)):sizeY;
    camera.position.set(0, 0.13 - 0.02 * e, fit / (2 * Math.tan(pi / 12)) + 0.76);
    camera.setViewOffset(width, height, (0.5 - cx) * width, (0.5 - cy) * height, width, height);
    camera.updateMatrixWorld();
    shadow.position.y = -2.23 - e * 1.55;
    shadow.material.opacity = 0.87 - 0.49 * e;
    rim.intensity = 4.1 + state.pulse * 13;
    ice.intensity = 1.7 + state.pulse * 5;
    key.intensity = 1.9 + state.pulse * 0.65;
    renderer.render(scene, camera);
    if (inspect&&!flowOn) positionHUD();
    if(flowOn)tags();
    if (moving || Math.abs(yaw - tx) + Math.abs(pitch - ty) > 0.0001 || (!reduced.matches && xray.visible))
      wake();
  }
  xray.visible = false;
  const resizeObserver = new ResizeObserver(size);
  resizeObserver.observe(stage);
  size();
  const visibleObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting || (stage.getBoundingClientRect().top < innerHeight && stage.getBoundingClientRect().bottom > 0);
    if (visible) wake();
  });
  visibleObserver.observe(stage);
  on(document, 'visibilitychange', () => {
    if (!document.hidden) wake();
  });
  on(drawing, 'webglcontextrestored', wake);
  on(reduced, 'change', () => {
    parallaxX = parallaxY = 0;
    phaseTrigger?.scrubDuration(reduced.matches ? 0 : 1.2);
    wake();
  });
  const playhead = gsap.to(state, { p: 1, duration: 1, paused: true, ease: 'none', onUpdate: wake });
  phaseTrigger = ScrollTrigger.create({
    trigger: stage,
    start: 'top top',
    end: () => '+=' + Math.max(1, root.offsetHeight - stage.offsetHeight),
    pin: true,
    pinSpacing: false,
    scrub: reduced.matches ? true : 1.2,
    animation: playhead,
    invalidateOnRefresh: false,
    anticipatePin: 1,
    onRefresh: wake,
  });
  modeView();
  ready = true;
  find('.loading').hidden = true;
  wake();
  return function destroy() {
    if (!ready) return;
    if(boxView.open)boxView.close();
    ready = false;
    controller.abort();
    resizeObserver.disconnect();
    visibleObserver.disconnect();
    cancelAnimationFrame(raf);
    phaseTrigger.kill();
    playhead.kill();
    gsap.killTweensOf(state);
    const released = new Set();
    function release(item) {
      if (item?.dispose && !released.has(item)) {
        item.dispose();
        released.add(item);
      }
    }
    scene.traverse((obj) => {
      release(obj.geometry);
      for (const m of [].concat(obj.material || [])) {
        Object.values(m).forEach((v) => {
          if (v?.isTexture) release(v);
        });
        release(m);
      }
      if (obj.isInstancedMesh) release(obj);
    });
    release(outlineMat);
    release(env);
    renderer?.dispose();drawing.remove();photos.remove();
    if(gallery.parentNode!==card)card.insertBefore(gallery,card.querySelector("h2"));
    focusStage.remove();panel.remove();markers.forEach(t=>t.remove());
    slots.replaceChildren();
    find('#parts').replaceChildren();
    card.hidden = true;
    leader.style.visibility = 'hidden';
    root.destroyNTX = null;
  };
}
