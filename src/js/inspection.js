  const boxView=find('#lightbox');
  // Move the same gallery into the open space beside the copy on a wide screen.
  const focusStage=document.createElement('div');
  focusStage.className='photoFocus';
  stage.insertBefore(focusStage,card);
  const gallery=find('.gallery'), desktopFocus=matchMedia('(min-width:901px) and (min-aspect-ratio:11/10) and (min-height:560px)');
  function dockGallery(){
    const big=!!lock&&!model&&desktopFocus.matches;
    if(big && gallery.parentNode!==focusStage)focusStage.append(gallery);
    if(!big && gallery.parentNode!==card)card.insertBefore(gallery,card.querySelector('h2'));
    if(inspect)slots.inert=big||flowOn;
  }
  on(desktopFocus,'change',()=>{dockGallery();size()});
  function displayShot(n){
    if(!selected)return;
    const list=data[selected.id].shots;
    showIndex=(n+list.length)%list.length;
    let [code,label]=list[showIndex];
    if(code==='headL'&&selected.g===right)code='headR';
    for(const holder of [find('#zoom'),find('#large')]){
      const src=cut[code], copy=document.createElement('canvas');
      copy.style.setProperty('--image-width',Math.round(src.width*1.28)+'px');
      copy.width=src.width;copy.height=src.height;copy.getContext('2d').drawImage(src,0,0);
      copy.role='img'; copy.setAttribute('aria-label',label);
      holder.replaceChildren(copy);
    }
    for(const node of all('.shotlabel'))node.textContent=label+'  ·  '+(showIndex+1)+' / '+list.length;
  }
  for(const b of all('[data-direction]'))on(b,'click',()=>displayShot(showIndex+Number(b.dataset.direction)));
  on(find('#zoom'),'click',()=>{if(selected){lock=selected;boxView.showModal()}});
  on(find('#dismiss'),'click',()=>boxView.close());
  on(boxView,'cancel',e=>{e.preventDefault();boxView.close()});
  on(boxView,'click',e=>{if(e.target===boxView)boxView.close()});
  on(boxView,'keydown',e=>{
    if(['ArrowLeft','ArrowRight'].includes(e.key))displayShot(showIndex+(e.key==='ArrowRight'?1:-1));
    e.stopPropagation();
  });
  on(boxView,'wheel',e=>e.preventDefault(),{passive:false});
  const prose=find('.copy');
  function overflow(){
    const more=prose.scrollTop+prose.clientHeight<prose.scrollHeight-2;
    find('.siblings').classList.toggle('overflow',more);
    prose.tabIndex=prose.scrollHeight>prose.clientHeight?0:-1;
  }
  on(prose,'scroll',overflow);
  on(find('.more'),'click',()=>prose.scrollBy({top:prose.clientHeight*.8,behavior:reduced.matches?'instant':'smooth'}));
  on(card,'wheel',e=>{
    if(!lock||prose.scrollHeight<=prose.clientHeight||e.ctrlKey)return;
    if((e.deltaY<0&&prose.scrollTop>0)||(e.deltaY>0&&prose.scrollTop+prose.clientHeight<prose.scrollHeight-1)){
      prose.scrollTop+=e.deltaY*(e.deltaMode===1?18:1);e.preventDefault();
    }
  },{passive:false});
  on(find('#read'),'click',()=>{if(selected)choose(selected)});
  for(const b of all('[data-sibling]'))on(b,'click',()=>{
    const id=(selected.id+Number(b.dataset.sibling)+data.length)%data.length;
    choose(movers.find(m=>m.id===id));
    overCard=true;
  });
  for(const [i,m] of movers.entries()){
    const plate=m.photo=cut[stations[i][0]];
    photos.append(plate);
    const line=document.createElementNS(diagramLines.namespaceURI,'path');
    diagramLines.append(line);m.line=line;
  }
  function positionPhotos(e){
    const cx=width*(compact?.465:.606), area=height-stageTop-stageBottom;
    const base=compact?stageTop+Math.min(.34*area,width*.405+31):stageTop;
    const cy=mix((base+height-stageBottom)/2,stageTop+area*(compact?.555:.50),e);
    const size=Math.min((height-stageBottom-base)*.95,width*(compact?1.0:.61));
    const W=Math.min(width*(compact?.88:.585),area*(compact?1.05:1.35));
    const H=Math.min(area*(compact?.87:1),W*(compact?1.48:1));
    const x=cx+yaw*size*.12, y=cy-pitch*size*.12;
    function place(c,dx,dy,w,alpha){
      c.style.width=w+'px';c.style.height='auto';
      c.style.transform='translate3d('+(dx-w/2)+'px,'+(dy-w*c.height/c.width/2)+'px,0)';
      c.style.opacity=alpha;
    }
    const t=smooth(e,.025,.41);
    place(assembled,x,y,size*.722*(1-.09*e),1-t);
    assembled.style.filter='drop-shadow(0 16px 14px #000a) drop-shadow(0 0 '+(6+16*state.pulse)+'px rgba(255,119,48,'+(.11+state.pulse*.54)+'))';
    diagramLines.style.opacity=smooth(e,.35,.97)*(lock?.32:1);
    for(const [i,m] of movers.entries()){
      const [,ox,oy,sw,ex,ey,ew]=stations[i];
      const z=1+ey*.46;
      const dx=mix(x+ox*size,cx+W*(ex+yaw*.22*z),e);
      const dy=mix(y+oy*size,cy+H*(ey-pitch*.19*z),e);
      const w=mix(sw*size,ew*W*(compact&&i!==1?1.1:1),e),h=w*m.photo.height/m.photo.width;
      m.rect=[dx-w/2,dy-h/2,w,h];
      m.x=clamp(dx+w*(ex>0?.435:-.435),23,width-(compact?54:24));m.y=dy+h*.29;
      const active=m.id===selected?.id;
      place(m.photo,dx,dy,w,t*(lock&&!active?.35:1));
      m.photo.classList.toggle('lit',active);
      m.line.setAttribute('d','M'+cx+' '+cy+' L'+dx+' '+dy);
    }
  }

  const markers=['Tank','Pump','Front cooler','Intercooler','Turbo','Intake'].map(text=>{
    const b=document.createElement('span');b.className='flowTag';b.textContent=text;
    stage.insertBefore(b,card);return b;
  });
  function tags(){
    const nodes=[[tank,2,-1.98,1.38],[tank,2.22,-.41,1.06],[exchanger,0,-2.22,2],[cooler,0,2.87,.7],[turbo,-1.82,2.45,.15],[core,.05,.46,1.39]];
    nodes.forEach(([obj,a,b,c],i)=>{
      world.set(a,b,c);obj.localToWorld(world);world.project(camera);
      const tag=markers[i];
      const x=clamp((world.x+1)*width*.5,tag.offsetWidth/2+4,width-tag.offsetWidth/2-4);
      const y=clamp((1-world.y)*height*.5,stageTop+10,height-stageBottom-11);
      tag.style.left=x+'px';tag.style.top=y+'px';tag.style.transform='translate(-50%,-50%)';
      tag.classList.toggle('hotspot',step===i);
    });
  }
  function describe(m) {
    root.dataset.lock=String(!!lock);
    dockGallery();
    if(!m && boxView.open)boxView.close();
    selected = m;
    root.dataset.focus = String(Boolean(m));
    card.hidden = !m;
    leader.style.visibility = m ? 'visible' : 'hidden';
    for (const obj of movers) {
      obj.pin.classList.toggle('on', obj === m);
      obj.pin.setAttribute('aria-pressed', String(lock === obj));
    }
    parts.forEach((b, i) => {
      b.classList.toggle('on', i === m?.id);
      b.setAttribute('aria-pressed', String(lock?.id === i));
    });
    if (m) {
      const d = data[m.id];
      find('#ref').textContent = num(m.id) + ' / ' + (lock ? 'Component detail' : 'Inspect');
      card.querySelector('h2').textContent = d.title;
      card.querySelector('.specs').replaceChildren(
        ...d.spec.map((s) => {
          const el = document.createElement('div');
          el.textContent = s;
          return el;
        }),
      );
      find('.copy').replaceChildren(...d.detail.map(text=>{const p=document.createElement('p');p.textContent=text;return p;}));
      displayShot(0);
      card.scrollTop=prose.scrollTop=0;
      overflow();
      wCard = card.offsetWidth;
      hCard = card.offsetHeight;
    }
    wake();
  }
  function preview(m) {
    if (!inspect || flowOn || lock || drag || overCard || hover === m) return;
    hover = m;
    describe(m);
  }
  function reset() {
    lock = hover = null;
    overCard = false;
    describe(null);
  }
  function choose(m) {
    if (!inspect || flowOn) return;
    if (!m || lock === m) {
      reset();
      return;
    }
    lock = m;
    hover = null;
    describe(m);
  }
  function wire(b, m) {
    on(b, 'pointerenter', (e) => {
      if (e.pointerType === 'mouse') preview(m);
    });
    on(b, 'pointerleave', () => {
      if (hover === m) preview(null);
    });
    on(b, 'focus', () => {
      if (b.matches(':focus-visible')) preview(m);
    });
    on(b, 'blur', () => {
      if (hover === m) preview(null);
    });
    on(b, 'click', () => choose(m));
  }
  movers.forEach((m, i) => {
    const b = document.createElement('button');
    m.pin = b;
    b.type = 'button';
    b.className = 'pin';
    b.setAttribute('aria-label', data[m.id].title + (m.id === 3 ? ' ' + m.g.name.replace('_', ' ') : ''));
    b.innerHTML = '<span>' + num(m.id) + '</span>';
    find('#pins').append(b);
    wire(b, m);
    if (i !== 4) wire(parts[m.id], m);
  });
  on(card, 'pointerenter', () => (overCard = true));
  on(card, 'pointerleave', () => (overCard = false));
  on(find('#closeCard'), 'click', reset);
  on(window, 'keydown', (e) => {
    if(e.key==='Escape'&&selected&&!boxView.open) reset();
    if(lock&&!boxView.open && (e.key==='ArrowLeft'||e.key==='ArrowRight'))displayShot(showIndex+(e.key==='ArrowRight'?1:-1));
  });
