  function toggle(val) {
    if (flowOn === val) return;
    flowOn = val;
    root.dataset.flow = String(val);
    all('[data-mode]').forEach((b) =>
      b.setAttribute('aria-pressed', String((b.dataset.mode === 'flow') === val)),
    );
    modeView();
    gsap.to(state, {
      flow: val ? 1 : 0,
      duration: reduced.matches ? 0 : 0.58,
      ease: 'power2.inOut',
      overwrite: 'auto',
      onUpdate: wake,
    });
    wake();
  }
  all('[data-mode]').forEach((b) => on(b, 'click', () => toggle(b.dataset.mode === 'flow')));
  function go(progress) {
    if (!phaseTrigger) return;
    window.scrollTo({
      top: mix(phaseTrigger.start, phaseTrigger.end, progress),
      behavior: reduced.matches ? 'instant' : 'smooth',
    });
  }
  buttons.forEach((b) => on(b, 'click', () => go(Number(b.dataset.at))));
  on(find('#jump'),'click',()=>{
    if(flowOn&&!model){pickStep((step+1)%4);return}
    go(state.p<.35?.5:state.p<.65?1:0);
  });
  on(find('#orbit'), 'click', () => {
    targetYaw += pi / 6;
    wake();
  });
  on(find('#reset'), 'click', () => {
    targetYaw = targetPitch = parallaxX = parallaxY = 0;
    if(flowOn)pickStep(0);
    reset();
  });
  function point(e) {
    const rect = view.getBoundingClientRect();
    pointer.set(((e.clientX - rect.left) / width) * 2 - 1, 1 - ((e.clientY - rect.top) / height) * 2);
  }
  function hit(e) {
    if (!inspect) return null;
    point(e);
    if(flowOn)return null;
    if(!model){
      const x=e.clientX-view.getBoundingClientRect().left,y=e.clientY-view.getBoundingClientRect().top;
      return movers.find(m=>{
        if(!m.rect)return false;
        const [a,b,w,h]=m.rect;
        return x>=a && x<a+w && y>=b && y<b+h &&
          m.photo.getContext('2d').getImageData(Math.floor((x-a)*m.photo.width/w),Math.floor((y-b)*m.photo.height/h),1,1).data[3]>18;
      })||null;
    }
    ray.setFromCamera(pointer, camera);
    return ray.intersectObjects(pickables, false)[0]?.object.userData.owner || null;
  }
  on(view, 'pointerdown', (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, yaw: targetYaw, pitch: targetPitch, moved: false };
    view.setPointerCapture(e.pointerId);
    if(model||flowOn)view.style.cursor = 'grabbing';
  });
  on(view, 'pointermove', (e) => {
    if (!e.isPrimary) return;
    if (drag) {
      const dx = e.clientX - drag.x,
        dy = e.clientY - drag.y;
      if (Math.hypot(dx, dy) > 5) drag.moved = true;
      if (drag.moved && (model||flowOn)) {
        targetYaw = drag.yaw + (dx * 5.3) / Math.min(width, height * 1.3);
        targetPitch = clamp(drag.pitch + (dy * 3) / height, -0.63, 0.68);
        if (hover && !lock) {
          hover = null;
          describe(null);
        }
        wake();
      }
    } else if (inspect && e.pointerType !== 'touch') {
      const m = hit(e);
      view.style.cursor = m ? 'pointer' : (model||flowOn?'grab':'default');
      preview(m);
      if (!reduced.matches) {
        parallaxX = pointer.x * 0.104;
        parallaxY = -pointer.y * 0.064;
        wake();
      }
    }
  });
  on(view, 'pointerup', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const pressed = !drag.moved;
    drag = null;
    if (view.hasPointerCapture(e.pointerId)) view.releasePointerCapture(e.pointerId);
    view.style.cursor = model||flowOn?'grab':'default';
    if(pressed)choose(lock&&!model&&desktopFocus.matches?null:hit(e));
  });
  on(view, 'pointercancel', () => {
    drag = null;
    view.style.cursor = model||flowOn?'grab':'default';
  });
  on(view, 'pointerleave', () => {
    if (!drag) {
      preview(null);
      parallaxX = parallaxY = 0;
      wake();
    }
  });
  const rail = find('.rail i'),
    hint = find('#hint'),
    slots = find('#pins'),
    index = find('.index');
