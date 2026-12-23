// Particle anchors come from the light and dark edges in the two sky illustrations.
(() => {
  const canvas=document.querySelector('#dust'), ctx=canvas.getContext('2d'), land=document.querySelector('#land'), sky=land.parentElement;
  if(!ctx)return;
  const pointer={x:-500,y:-500};
  let points=[],stars=[],width=1,height=1,day,frame=0,visible=true,paused=false,last=0;
  function size(){
    width=canvas.clientWidth;height=canvas.clientHeight;
    const dpr=Math.min(devicePixelRatio||1,1.6);
    canvas.width=Math.ceil(width*dpr);canvas.height=Math.ceil(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  function anchor(u,v,color,r){
    return {u,v,color,r,f:Math.random()*6.28,dx:0,dy:0,vx:0,vy:0};
  }
  function make(){
    day=document.documentElement.dataset.theme==='day';
    const mint=day?'#086e65':'#94ffec',gold=day?'#9f692a':'#ffdc87';
    points=[];stars=[];
    const sample=document.createElement('canvas');
    sample.width=1100;sample.height=520;
    const c=sample.getContext('2d',{willReadFrequently:true});
    let pixels;
    try{
      c.drawImage(land,0,0,1100,520);
      pixels=c.getImageData(0,0,1100,520).data;
    }catch{ /* Local file origins can deny pixel access. The scene still has stars. */ }
    for(let i=0;i<220;i++){
      const x=Math.random(),y=Math.random();
      if(x<.45&&y>.16&&y<.8)continue;
      stars.push(anchor(x,y,i%4?mint:gold,Math.random()*.8+.26));
    }
    for(let i=0;i<36000&&points.length<2700;i++){
      const u=.45+Math.random()*.55,v=.1+Math.random()*.89;
      const offset=(Math.floor(u*1100)+Math.floor(v*520)*1100)*4;
      if(pixels){
        const g=pixels[offset+1];
        if(day?g>167:g<85)continue;
        points.push(anchor(u,v,pixels[offset]>pixels[offset+2]+15?gold:mint,.45+Math.random()*.75));
      }else if(v>.65&&i%8===0)points.push(anchor(u,v,mint,.68));
    }
    run();
  }
  function draw(t){
    frame=requestAnimationFrame(draw);
    if(t-last<32)return;
    last=t;
    const time=t*.001;
    ctx.clearRect(0,0,width,height);
    for(const p of stars){
      const a=.5+.5*Math.sin(time*1.1+p.f),x=width*p.u+5*Math.sin(time*.18+p.f),y=height*p.v+4*a;
      ctx.globalAlpha=.15+.62*a;
      ctx.fillStyle=p.color;ctx.fillRect(x,y,p.r*1.6,p.r*1.6);
      if(a>.91&&p.r>1){
        ctx.globalAlpha=(a-.91)*3.6;ctx.fillRect(x-3,y,7,1);ctx.fillRect(x,y-3,1,7);
      }
    }
    for(const p of points){
      const x=p.u*width,y=p.v*height;
      const ax=x+p.dx-pointer.x,ay=y+p.dy-pointer.y,d2=ax*ax+ay*ay;
      let intensity=0;
      if(d2<90*90){
        const d=Math.sqrt(d2)+.01;
        intensity=1-d/91;
        const f=intensity*intensity*10/d;
        p.vx+=ax*f;p.vy+=ay*f;
      }
      p.vx=(p.vx-p.dx*.06)*.82;p.vy=(p.vy-p.dy*.06)*.82;
      p.dx+=p.vx;p.dy+=p.vy;
      const twinkle=(Math.sin(time*(1+p.v)+p.f)+1)*.5;
      const r=p.r*(1+intensity);
      ctx.globalAlpha=Math.min(.95,.08+twinkle*twinkle*.57+intensity);
      ctx.fillStyle=p.color;
      ctx.fillRect(x+p.dx+Math.sin(time*.7+p.f)*1.7,y+p.dy+Math.cos(time*.6+p.f)*1.6,r,r);
    }
    ctx.globalAlpha=1;
  }
  function run(){
    cancelAnimationFrame(frame);
    paused=document.querySelector('#motion').classList.contains('paused');
    if(paused){ctx.clearRect(0,0,width,height);return}
    if(visible&&!document.hidden)frame=requestAnimationFrame(draw);
  }
  function follow(e){
    const rect=canvas.getBoundingClientRect();
    pointer.x=e.clientX-rect.x;pointer.y=e.clientY-rect.y;
  }
  function reset(){pointer.x=pointer.y=-500}
  sky.addEventListener('pointermove',follow,{passive:true});
  sky.addEventListener('pointerdown',follow,{passive:true});
  sky.addEventListener('pointerleave',reset);
  sky.addEventListener('pointercancel',reset);
  addEventListener('labSettings',run);
  document.addEventListener('visibilitychange',run);
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;run()}).observe(sky);
  new ResizeObserver(size).observe(sky);
  size();land.addEventListener('load',make);if(land.complete)make();
})();
