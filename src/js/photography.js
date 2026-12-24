  // All pixels come from NTX workshop stills, the Stage 2 sheets or the build video.
  // These paths are clipping masks in the original photos’ coordinate systems.
  const sources = JSON.parse(document.querySelector('#ntx-photos').textContent);
  const raw = {};
  await Promise.all(Object.entries(sources).map(async ([key,url])=>{
    const im = new Image(); im.src=url; await im.decode(); raw[key]=im;
  }));
  const cut = {};
  function crop(name, src, units, x,y,w,h,path,matte=false){
    const im=raw[src], s=im.width/units, c=document.createElement('canvas');
    c.width=Math.round(w*s); c.height=Math.round(h*s);
    const a=c.getContext('2d');
    a.scale(s,s); a.translate(-x,-y);
    if(path) a.clip(new Path2D(path),'evenodd');
    a.drawImage(im,0,0,units,im.height/s);
    if(matte){
      // Knock out only the black background connected to the paper edge.
      const W=c.width,H=c.height,p=a.getImageData(0,0,W,H), v=p.data, stack=[];
      function visit(i){if(i<0||i>=W*H)return; const k=i*4;
        if(v[k+3] && Math.max(v[k],v[k+1],v[k+2])<32){v[k+3]=0; stack.push(i);}
      }
      for(let j=0;j<W;j++){visit(j);visit((H-1)*W+j)}
      for(let j=0;j<H;j++){visit(j*W);visit(j*W+W-1)}
      while(stack.length){let i=stack.pop();visit(i+W);visit(i-W);visit(i-1);visit(i+1)}
      a.putImageData(p,0,0);
    }
    cut[name]=c;
  }
  const outline='M81 357 L127 325 Q131 308 153 308 Q141 288 159 266 C101 155 200 72 301 126 Q328 142 340 164 L356 158 L357 125 L363 127 L363 117 L385 115 L392 127 L413 125 L437 129 L449 129 L449 112 L474 110 L478 126 L485 128 L486 138 Q596 129 606 137 Q618 140 617 154 L614 194 L610 196 L614 207 L605 278 L633 280 L637 293 L646 294 L640 310 L626 311 L626 315 L672 322 Q687 322 682 337 L675 400 L635 465 L634 528 L642 565 L673 557 L679 548 L687 546 L694 554 L689 575 L687 595 L694 600 L676 695 Q673 706 646 702 Q626 792 548 821 L555 839 L543 935 L539 941 L218 959 Q211 959 212 948 L208 857 L224 759 Q226 754 263 753 L257 706 L257 663 L253 612 L160 612 L159 591 L252 589 L249 524 L245 512 L230 505 Q222 494 235 491 L247 492 L246 466 L259 427 L257 358 L227 356 L225 344 L207 346 Q205 385 166 387 L117 412 Z M169 257 Q198 256 218 222 L225 215 Q236 165 318 153 C269 94 113 136 169 257 Z M376 255 L373 278 L360 304 L374 309 L381 294 L413 291 L421 309 L433 303 Q426 255 440 211 L425 215 L404 210 L372 215 Q394 230 376 255 Z M449 212 Q434 248 440 296 L463 301 L465 295 L478 300 L480 324 L489 319 L498 336 L499 304 L493 298 L497 273 L505 273 L505 264 L478 257 L484 207 Z M641 592 L676 570 L679 597 L661 599 L644 619 Z M531 745 L573 741 L539 789 L532 783 Z M542 801 Q579 770 596 710 L620 700 Q596 775 542 807 Z';
  crop('engine','side',771,79,106,618,856,outline);
  crop('turbo','side',771,143,150,247,206,'M147 290 Q147 263 179 253 L205 228 L219 220 Q228 165 326 153 L349 164 L357 159 L362 213 L376 220 Q395 236 374 254 Q374 294 348 312 L327 322 L311 325 L301 336 L253 331 L236 323 L216 330 L196 345 L183 329 Q149 321 147 290 Z');
  crop('cooler','back',771,85,245,338,180,'M88 302 L97 293 L122 291 L116 268 L148 267 L144 289 L156 292 Q163 282 196 276 L290 250 Q307 244 343 252 L396 267 L410 255 L418 265 L370 320 L341 308 L338 394 L220 423 L167 402 L154 361 L164 353 L155 329 L137 330 L123 345 L94 339 Z');
  crop('radiator','front',360,12,356,288,198,'M26 395 L32 370 L44 361 L54 375 L56 418 L266 417 L270 370 L280 361 L291 370 L293 397 L291 426 L289 521 L295 532 Q297 545 282 546 L28 551 Q12 549 19 535 L23 532 Z');
  crop('tank','side',771,206,749,352,212,'M225 759 Q226 754 263 754 L343 753 L349 750 L357 754 L489 752 L495 766 L525 767 L555 840 L543 936 L539 941 L219 959 Q211 959 212 948 L208 857 Z');
  crop('headL','heads',560,37,19,240,246,'M40 197 L47 80 L48 69 L59 66 Q71 44 92 40 Q110 18 140 23 L173 24 L174 20 L201 22 L201 26 L266 31 Q277 36 272 92 L253 90 L253 119 L272 121 L262 180 L249 186 L248 212 Q245 258 198 262 L91 254 Q36 251 40 197Z M168 52 Q208 47 211 76 Q207 98 185 93 L176 85 L177 66 Z');
  crop('headR','heads',560,290,30,227,249,'M292 217 L298 99 Q298 59 339 53 L339 41 L314 33 L373 34 L373 31 L397 32 L398 37 L442 39 Q481 41 496 81 L514 86 L512 111 L502 112 L498 195 L502 209 Q501 274 451 276 L331 269 Q292 265 292 217 Z M350 96 Q330 74 351 62 L380 62 L375 76 L372 94 Z M393 62 Q439 61 437 94 Q433 109 401 104 L402 86 Z');
  crop('manifold','side',771,223,339,127,189,'M225 344 L304 343 L307 355 L298 361 L301 411 L301 451 L308 468 L315 469 L316 461 L344 460 L345 480 L338 487 L337 518 L319 521 Q277 531 249 503 Q239 483 253 449 L260 427 L257 362 L250 361 L250 356 L227 355 Z');
  crop('block','motor',1088,0,0,1088,1013,null,true);
  crop('inlet','inlet',1445,0,0,1445,1088,null,true);
  crop('outlet','outlet',1440,0,0,1440,1019,null,true);
  crop('pair','heads',560,18,10,521,283);
  crop('installed','back',771,166,355,604,523);
  crop('run','side',771,201,262,202,305);
  crop('intercoolerSide','side',771,350,102,270,179,'M356 125 L363 127 L363 117 L385 115 L392 127 L413 125 L437 129 L449 129 L449 112 L474 110 L478 126 L485 128 L486 138 Q596 129 606 137 Q618 140 617 154 L614 194 L610 196 L614 207 L605 278 L585 278 L585 255 L502 267 L478 257 L484 207 L449 212 L440 211 L425 215 L404 210 L372 215 L359 213 Z');
  crop('bank','side',771,238,299,308,242);
  crop('compressor','side',771,216,183,161,144);
  crop('return','side',771,365,108,255,171);
  crop('fins','front',360,24,302,268,248);
  crop('cap','side',771,223,748,268,113);
  crop('gear','motor',1088,265,28,552,478);
  const photos = document.createElement('div');
  photos.className='photos absolute inset-0';
  view.append(photos);
  const assembled=cut.engine;
  photos.append(assembled);
  const diagramLines=document.createElementNS('http://www.w3.org/2000/svg','svg');
  diagramLines.setAttribute('class','guides absolute inset-0');
  photos.append(diagramLines);
  // Assembled anchors, exploded stations and relative scale for each photo.
  const stations=[
    ['turbo',-.19,-.34,.29, -.35,-.29,.235],
    ['cooler',.22,-.375,.235, 0,-.373,.27],
    ['radiator',.327,.1,.132, -.19,.348,.29],
    ['headL',-.129,-.075,.15, -.36,.032,.192],
    ['headR',.1,-.075,.17, .36,.032,.192],
    ['manifold',-.085,-.12,.127, .35,-.292,.126],
    ['block',.05,.023,.355, 0,0,.286],
    ['tank',.03,.377,.406, .205,.35,.297],
  ];

