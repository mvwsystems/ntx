  // The photo diagram shows circuit order. It is independent of the angle of
  // the optional GLB. Pipe positions are diagrammatic, not a hose layout.
  const panel=document.createElement('div');
  panel.className='circuit';
  panel.hidden=true;
  stage.insertBefore(panel,loop);
  const hues=['#ff792b','#51dbf8','#286cff','#00b4ff'];
  const conduit=(d,color,arrows='',size=8)=>{
    const ink=typeof color==='number'?hues[color]:'url(#ntx-'+color+')';
    return '<g fill="none" stroke-linejoin="round" stroke-linecap="round">'+
      '<path d="'+d+'" stroke="'+ink+'" stroke-width="'+(size*2.5)+'" opacity=".17" filter="url(#ntx-bloom)"/>'+
      '<path d="'+d+'" stroke="'+ink+'" stroke-width="'+size+'"/>'+
      '<path class="travel" d="'+d+'" stroke="#f6fdff" opacity=".8" stroke-width="'+(size*.43)+'" stroke-dasharray="4 39"/>'+
      (arrows?'<path stroke="#f3fcff" stroke-width="3.7" d="'+arrows+'"/>':'')+'</g>';
  };
  function photograph(id,x,y,w){
    const plate=cut[id];
    return '<image x="'+x+'" y="'+y+'" width="'+w+'" height="'+(w*plate.height/plate.width)+'" href="'+plate.toDataURL('image/png')+'"/>';
  }
  const captions=['1 L reservoir','Pump','Front cooler','Intercooler'];
  function tag(i,x,y){
    const w=[204,122,219,209][i];
    return '<g transform="translate('+x+' '+y+')"><rect x="'+(-w/2)+'" y="-20" width="'+w+'" height="40" rx="6"/><text x="0" y="6" text-anchor="middle"><tspan fill="'+hues[[0,1,2,1][i]]+'">0'+(i+1)+'</tspan>  '+captions[i]+'</text></g>';
  }
  panel.innerHTML=`<svg class="circuitMap" viewBox="0 0 720 615" aria-label="Closed loop. Warm coolant returns to the aluminum tank, then the pump feeds the radiator. Cold coolant crosses the intercooler and picks up heat from the incoming air." role="group">
    <defs>
      <filter id="ntx-bloom" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5"/></filter>
      <linearGradient id="ntx-warm"><stop stop-color="#286cff"/><stop offset=".4" stop-color="#67c8ff"/><stop offset=".9" stop-color="#ff792b"/></linearGradient>
      <linearGradient id="ntx-rad"><stop stop-color="#1452ff"/><stop offset="1" stop-color="#51dbf8"/></linearGradient>
      <linearGradient id="ntx-tank"><stop stop-color="#51dbf8"/><stop offset=".92" stop-color="#ff792b"/></linearGradient>
      <linearGradient id="ntx-air" gradientUnits="userSpaceOnUse" x1="360" y1="154" x2="360" y2="250"><stop stop-color="#ff792b"/><stop offset=".5" stop-color="#ffddad"/><stop offset="1" stop-color="#00b4ff"/></linearGradient>
    </defs>
    <!-- Continuous coolant path starts at the tank outlet. -->
    ${conduit('M494 482 H392',1,'M450 475 l-9 7 9 7')}
    ${conduit('M321 482 H269 Q246 482 246 459 V415 Q246 391 222 391 H207 V431',1,'M294 475 l-9 7 9 7')}
    ${conduit('M51 430 V245 Q51 215 81 215 H274',2,'M44 340 l7 -10 7 10 M146 208 l10 7 -10 7',10)}
    ${conduit('M434 215 H604 Q645 215 645 256 V454',0,'M552 208 l10 7 -10 7 M638 332 l7 10 7 -10',9)}
    <g class="pipeNames">
      <text x="69" y="308">Cold</text><text x="69" y="331">supply</text>
      <text x="627" y="308" text-anchor="end">Warm</text><text x="627" y="331" text-anchor="end">return</text>
    </g>
    <!-- Charge air uses its own vertical channels and a dashed trace. -->
    ${photograph('turbo',38,12,140)}
    <text x="107" y="159" text-anchor="middle">Turbo</text>
    <path class="airPipe" d="M161 36 H340 Q377 36 377 73 V141" stroke="#ff862d"/>
    <path class="airPipe" d="M377 244 V338" stroke="#00c0ff"/>
    <path d="M367 315 l10 13 10 -13 M367 86 l10 13 10 -13" fill="none" stroke="#fff" stroke-width="4"/>
    <text x="266" y="72" text-anchor="middle" class="airCaption">Hot air</text>
    <text x="377" y="366" text-anchor="middle" class="airCaption">Cooled air to intake</text>
    <g data-node="3" role="button" tabindex="0" aria-label="Intercooler">
      ${photograph('cooler',198,96,309)}
      <path fill="#0c151fed" stroke="#adbac4" stroke-width="2" d="M322 194 L429 176 L429 230 L323 253 Z"/>
      <g opacity=".9">
       ${[342,365,389,412].map(x=>conduit('M'+x+' 159 v100','air','',6)).join('')}
      </g>
      ${[-10,0,10].map(y=>conduit('M264 215 Q288 215 323 '+(223+y)+' L428 '+(205+y)+' Q448 215 460 215','warm','',5)).join('')}
      ${tag(3,575,71)}
      <path d="M523 91 l-48 47" stroke="#b0c5da" fill="none" stroke-width="1.5"/>
    </g>
    <g data-node="0" role="button" tabindex="0" aria-label="1 liter aluminum reservoir">
      ${photograph('tank',470,414,218)}
      ${conduit('M645 406 V440 Q645 475 607 475 L470 482','tank','',6)}
      ${tag(0,580,582)}
    </g>
    <g data-node="1" role="button" tabindex="0" aria-label="Circulation pump">
      <circle cx="356" cy="482" r="43" fill="#0b1721" stroke="#80ddff" stroke-width="2"/>
      <circle cx="356" cy="482" r="33" fill="#132836" stroke="#30536c"/>
      <g transform="translate(356 482)"><g class="impeller" fill="#8fecff">
       ${[0,120,240].map(r=>'<path transform="rotate('+r+')" d="M-3 -7 Q-7 -30 6 -26 Q16 -23 5 -6Z"/>').join('')}
      </g><circle r="6" fill="#d5faff"/></g>
      ${tag(1,356,582)}
    </g>
    <g data-node="2" role="button" tabindex="0" aria-label="Front-mounted cooler">
      ${photograph('radiator',34,400,190)}
      ${[458,479,500,521].map(y=>conduit('M207 421 V'+(y-10)+' Q207 '+y+' 196 '+y+' H62 Q51 '+y+' 51 '+(y-10)+' V421','rad','',4)).join('')}
      ${tag(2,129,582)}
    </g>
  </svg>`;
  for(const b of all('[data-node]')){
    const show=()=>pickStep(+b.dataset.node);
    on(b,'click',show);
    on(b,'keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show()}});
  }
  function fitCircuit(){
    if(!flowOn||model) return;
    const barTop=stageTop+(compact?loop.offsetHeight+24:6);
    const span=height-barTop-stageBottom-9;
    const left=compact?width*.01:width*.348;
    panel.style.cssText='top:'+barTop+'px;height:'+Math.max(80,span)+'px;left:'+left+'px;width:'+(width*(compact?.98:.568))+'px;';
  }

  let step=0, model=false, showIndex=0, currentBand=-1;
  function mapProgress(){
    const band=Math.min(3,Math.floor(state.p*4));
    if(currentBand!==band){currentBand=band;pickStep(band)}
    hint.textContent=step===3?'Back to tank':'Next step';
    find('.scrollIcon').style.transform=step===3?'rotate(180deg)':'';
    fitCircuit();
  }
  function pickStep(n){
    step=n;
    all('[data-node]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.node===n)));
    all('[data-step]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
    find('.explain').textContent=steps[n];
    wake();
  }
  all('[data-step]').forEach((b,i)=>on(b,'click',()=>pickStep(i)));
  pickStep(0);
  scheme.hidden=!context;
  function modeView(){
    const useGL=context && model;
    panel.hidden=!flowOn||model;
    currentBand=Math.min(3,Math.floor(state.p*4));
    const flowMap=flowOn&&!model;
    if(flowMap)pickStep(0);
    hint.textContent=flowMap?'Next step':['Scroll to explode','Scroll to reassemble','Back to start'][Math.max(lastPhase,0)];
    find('.scrollIcon').style.transform=!flowMap&&lastPhase===2?'rotate(180deg)':'';
    if(!model)for(const marker of markers)marker.style.visibility='hidden';
    else for(const marker of markers)marker.style.visibility='';
    yaw=pitch=parallaxX=parallaxY=targetYaw=targetPitch=0;
    root.dataset.model=String(!!useGL);
    root.dataset.gl=String(!!context);
    view.style.cursor=useGL?'grab':'default';
    scheme.textContent=model?(flowOn?'Circuit map':'Product photos'):'3D schematic';
    scheme.setAttribute('aria-pressed',String(model));
    view.setAttribute('aria-label',useGL?'Illustrative 3D schematic. Drag to rotate.':'NTX workshop photography. Scroll to separate the parts.');
    loop.hidden=!flowOn;
    slots.inert=index.inert=!inspect||flowOn;
    reset();
    wake();
  }
  on(scheme,'click',()=>{model=!model;modeView()});
