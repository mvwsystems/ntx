  // UI state. The ScrollTrigger playhead owns separation; mode and focus
  // animate independently so a mode switch cannot change the scroll offset.
  gsap.registerPlugin(ScrollTrigger);
  let width = 1,
    height = 1,
    compact = false,
    lastE = -1,
    lastProgress = -1,
    lastPhase = -1,
    inspect = false;
  let lock = null,
    hover = null,
    selected = null,
    overCard = false,
    visible = true,
    raf = 0,
    clock = 0;
  let wCard = 0,
    hCard = 0,
    yaw = 0,
    pitch = 0,
    targetYaw = 0,
    targetPitch = 0,
    parallaxX = 0,
    parallaxY = 0;
  const state = { p: 0, flow: 0, pulse: 0 },
    pointer = new T.Vector2(),
    ray = new T.Raycaster();
  let flowOn = false,
    drag = null,
    phaseTrigger = null,
    lastTick = 0,
    ready = false;
  const buttons = all('[data-at]'),
    parts = data.map((item, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = '<span>' + num(i) + '</span>' + item.short;
      b.setAttribute('aria-pressed', 'false');
      find('#parts').append(b);
      return b;
    });
  function wake() {
    if (ready && visible && !raf) raf = requestAnimationFrame(render);
  }
  const loop=find('.loop'), scheme=find('#scheme');
  const steps=[
    'Warm coolant returns to the tank. Its aluminum walls shed heat to the surrounding air before the pump draws the liquid out.',
    'The pump pulls coolant from the tank and sends it straight to the front-mounted cooler. This keeps liquid moving through the loop, even at low boat speed.',
    'Air moving across the radiator fins carries away more heat. Follow the deep blue line from the cooler outlet to the intercooler.',
    'Coolant crosses the core and absorbs heat from the charge air moving down through separate passages. The warm liquid returns to the tank.'
  ];
