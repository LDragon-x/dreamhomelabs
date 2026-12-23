(() => {
  'use strict';
  const sky=document.querySelector('.sky');
  const canvas=document.querySelector('#landscape');
  const dust=document.querySelector('#dust');
  const pane=document.querySelector('#window');
  const motion=document.querySelector('#motion');
  const scene=canvas.getContext('2d',{alpha:false});
  const ctx=dust.getContext('2d');
  if(!scene || !ctx)return;

  // Only the visible portion of the world gets a backing store. The artwork
  // and the window button use the same transform at every aspect ratio.
  const mobile=matchMedia('(max-width:760px)');
  let view,version=0,delay,busy=false,worker,localScripts;
  function measure(){
    const {width,height}=sky.getBoundingClientRect();
    if(!width||!height)return;
    const scale=width*(mobile.matches?1.81:1)/1817;
    const x=width-scale*1817, y=(height-scale*866)*.5;
    const day=document.documentElement.dataset.theme==='day';
    const ratio=(devicePixelRatio||1)*(window.visualViewport?.scale||1);
    // Bound memory on very large displays and during pinch-to-zoom.
    const dpr=Math.min(ratio,Math.sqrt(14000000/(width*height)),7000/Math.max(width,height));
    const pw=Math.round(width*dpr),ph=Math.round(height*dpr);
    if(view && view.width===width && view.height===height && view.pw===pw &&
       view.ph===ph && view.day===day && view.scale===scale)return;
    const instant=!view||view.day!==day;
    view={width,height,pw,ph,scale,x,y,day,version:++version};
    Object.assign(pane.style,{
      left:(x+1208*scale)+'px',top:(y+355*scale)+'px',
      width:116*scale+'px',height:133*scale+'px'
    });
    if(instant)sky.classList.remove('painted');
    const density=Math.min(dpr,2,Math.sqrt(3200000/(width*height)));
    dust.width=Math.round(width*density);dust.height=Math.round(height*density);
    ctx.setTransform(dust.width/width,0,0,dust.height/height,0,0);
    clearTimeout(delay);
    if(instant)paint();else delay=setTimeout(paint,110);
    updateMotion();
  }

  // The original illustration stays visible until a complete frame is ready.
  function paint(){
    if(!view || busy)return;
    if(worker){
      busy=true;
      worker.postMessage(view);
      return;
    }
    if(!localScripts) {
      const names=['firmament','island','firs','cabin','renderer'];
      localScripts=window.paintLandscape?Promise.resolve():Promise.all(names.map(name=>
        new Promise((resolve,reject)=>{
          const s=document.createElement('script');
          s.onload=resolve;s.onerror=reject;s.src=name+'.js';
          document.head.append(s);
        })
      ));
    }
    busy=true;
    localScripts.then(()=>{
      window.paintLandscape(canvas,view);
      sky.classList.add('painted');
    }).catch(()=>sky.classList.remove('painted')).finally(()=>busy=false);
  }
  function fallback(){
    worker?.terminate();worker=null;busy=false;
    if(view)paint();
  }
  if(location.protocol!=='file:' && window.Worker && window.OffscreenCanvas){
    try {
      worker=new Worker('renderer.js');
      worker.onerror=worker.onmessageerror=fallback;
      worker.onmessage=({data:{bitmap,version:id}})=>{
        busy=false;
        if(id!==version){
          bitmap.close();
          paint();
          return;
        }
        canvas.width=bitmap.width;canvas.height=bitmap.height;
        scene.drawImage(bitmap,0,0);bitmap.close();
        sky.classList.add('painted');
      };
    }catch{fallback()}
  }

  // Only the little moving lights are composited on each animation frame.
  let seed=27183;
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const lights=[];
  function light(x,y,warm,r){
    lights.push({x,y,warm,r,phase:random()*6.28,dx:0,dy:0,vx:0,vy:0});
  }
  for(let i=0;i<340;i++){
    const x=random()*1817,y=random()*910-215;
    if(x>790||y<130)light(x,y,i%3===0,.44+random()*.95);
  }
  for(let i=0;i<1100;i++){
    const u=random(),x=938+u*708;
    const y=543-u*63+random()**1.6*(28+163*Math.sin(u*Math.PI));
    light(x,y,random()<.33,.49+random()*.92);
  }
  for(const [x,y,h] of [[1618,172,325],[1541,281,193],[1023,401,109],[976,445,77]]){
    for(let i=0;i<h;i++){
      const p=random()*.8;
      light(x+(random()-.5)*p*h*.82,y+p*h,false,.48+random()*.78);
    }
  }
  for(let i=0;i<150;i++)light(1177+random()*331,409+random()*70,true,.58+random()*.58);
  lights.sort((a,b)=>a.warm-b.warm);

  const pointer={x:-500,y:-500};
  let frame,visible=true,last=0,clock=0;
  function orbit(t,cx,cy,rx,tilt,ry){
    const {x,y,scale,day}=view;
    const phase=t%1;
    const fade=Math.min(1,phase*8,(1-phase)*8);
    ctx.fillStyle=day?'#e28a04':'#ffdc88';
    for(let i=16;i>=0;i--){
      const a=Math.PI*(1+phase-i*.0022),u=Math.cos(a);
      const X=x+scale*(cx+rx*u),Y=y+scale*(cy-tilt*u+ry*Math.sin(a));
      ctx.globalAlpha=fade*(1-i/17)*.76;
      ctx.beginPath();ctx.arc(X,Y,(i===0?2.25:1-i/19)*scale,0,Math.PI*2);ctx.fill();
      if(!i){
        ctx.globalAlpha=fade*.15;
        ctx.beginPath();ctx.arc(X,Y,5.1*scale,0,Math.PI*2);ctx.fill();
      }
    }
  }
  function draw(now){
    frame=requestAnimationFrame(draw);
    if(now-last<32)return;
    clock+=Math.min(70,now-last)*.001;last=now;
    const {width,height,x,y,scale,day}=view;
    ctx.clearRect(0,0,width,height);
    const cold=day?'#0e7b67':'#aaffdc',gold=day?'#c9831d':'#ffe69d';
    ctx.fillStyle=cold;
    let warm=false;
    const radius=Math.min(108,width*.16);
    for(const p of lights){
      const X=p.x*scale+x,Y=p.y*scale+y;
      if(X<0||Y<0||X>width||Y>height)continue;
      if(!warm&&p.warm){ctx.fillStyle=gold;warm=true}
      const ax=X+p.dx-pointer.x,ay=Y+p.dy-pointer.y,d2=ax*ax+ay*ay;
      let intensity=0;
      if(d2<radius*radius){
        const d=Math.sqrt(d2)+.01;
        intensity=1-d/radius;
        const f=intensity*intensity*9/d;
        p.vx+=ax*f;p.vy+=ay*f;
      }
      p.vx=(p.vx-p.dx*.06)*.82;p.vy=(p.vy-p.dy*.06)*.82;
      p.dx+=p.vx;p.dy+=p.vy;
      const a=.5+.5*Math.sin(clock*(1+p.r)+p.phase);
      const size=p.r*Math.max(.82,scale)*(1+intensity);
      ctx.globalAlpha=Math.min(.95,.04+a*a*(day ? .36 : .7)+intensity);
      ctx.fillRect(X+p.dx+Math.sin(clock*.7+p.phase)*1.8,
                   Y+p.dy+Math.cos(clock*.6+p.phase)*1.6,size,size);
    }
    orbit(clock/23+.28,1316,300,399,115,101);
    orbit(clock/16+.68,1303,313,239,76,44);
    ctx.globalAlpha=1;
  }
  function updateMotion(){
    cancelAnimationFrame(frame);
    if(!view)return;
    if(motion.classList.contains('paused')){
      ctx.clearRect(0,0,view.width,view.height);
    }else if(visible&&!document.hidden){
      frame=requestAnimationFrame(draw);
    }
  }
  function follow(e){
    const rect=dust.getBoundingClientRect();
    pointer.x=e.clientX-rect.left;pointer.y=e.clientY-rect.top;
  }
  function reset(){pointer.x=pointer.y=-500}
  sky.addEventListener('pointermove',follow,{passive:true});
  sky.addEventListener('pointerdown',follow,{passive:true});
  sky.addEventListener('pointerleave',reset);
  sky.addEventListener('pointercancel',reset);
  sky.addEventListener('pointerup',e=>{if(e.pointerType==='touch')reset()});
  addEventListener('labSettings',()=>{measure();updateMotion()});
  document.addEventListener('visibilitychange',updateMotion);
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;updateMotion()}).observe(sky);
  new ResizeObserver(measure).observe(sky);
  addEventListener('resize',measure);
  window.visualViewport?.addEventListener('resize',measure);
  function trackDensity(){
    matchMedia('(resolution: '+devicePixelRatio+'dppx)').addEventListener('change',()=>{
      trackDensity();measure();
    },{once:true});
  }
  trackDensity();
  measure();
})();
