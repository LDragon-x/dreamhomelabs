// The island is painted in the same 1817 × 866 coordinates as the sky and cabin.
globalThis.drawIsland = function drawIsland(ctx, day, top = 0, bottom = 866) {
  let seed = 119327;
  const random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  const noise = () => random() + random() - 1;
  const {sin, cos, sqrt, min, max} = Math;
  const mix = (a, b, t) => a + t * (b - a);
  const colors = day
    ? ['#072c33','#154039','#166157','#298575','#518035','#8cab41','#becd52','#f9ed8a','#fffbc8','#d28b26','#f4bc42','#fff6bb']
    : ['#031316','#042323','#084439','#127160','#34815e','#5da97c','#96c891','#d9e6aa','#ffffd2','#b18c45','#e0bb70','#ffe8ac'];

  // Batch specks by shade to avoid a state change for each individual fleck.
  const bins = colors.map(() => []);
  function point(x,y,size,c) {
    bins[c].push(x-size*.5, y-size*.5, size);
  }
  function paint() {
    for (let k=0;k<bins.length;k++) {
      const dots = bins[k];
      if (!dots.length) continue;
      ctx.fillStyle = colors[k];
      for (let i=0;i<dots.length;i+=3) ctx.fillRect(dots[i],dots[i+1],dots[i+2],dots[i+2]);
      dots.length = 0;
    }
  }
  function haze(x,y,w,h,center,edge) {
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(w,h);
    const g = ctx.createRadialGradient(0,0,0,0,0,1);
    g.addColorStop(0,center);
    g.addColorStop(1,edge);
    ctx.fillStyle = g;
    ctx.fillRect(-1,-1,2,2);
    ctx.restore();
  }
  ctx.save();
  haze(1303,550,407,128,day?'#36816a55':'#1a6a562e','#12634900');

  // A shelf is described by its x, rear ridge, front lip and fall distance.
  // Small variations along each ridge keep the ledges distinct in silhouette.
  function shelf(anchors, phase, rim) {
    const start=anchors[0][0], stop=anchors[anchors.length-1][0];
    const ridge=[],lip=[],fall=[];
    let j=1, peak=Infinity, mean=0;
    for(let x=start;x<=stop;x++){
      if (x>anchors[j][0]) j++;
      const a=anchors[j-1], b=anchors[j], t=(x-a[0])/(b[0]-a[0]);
      const wave=1.18*sin(x*.128+phase)+.65*sin(x*.344+phase)+noise()*1.42;
      const top=mix(a[1],b[1],t)+wave;
      const y=max(top+1,mix(a[2],b[2],t)+wave*.7+noise());
      const depth=mix(a[3],b[3],t);
      peak=min(peak,top);
      mean+=y;
      ridge.push(top); lip.push(y);
      // Hollow curtain of eroding rock. The edge columns curl back in on themselves.
      const edge=min(x-start,stop-x);
      const taper = sqrt(min(1,edge/32));
      fall.push(depth*taper*(.93+.08*sin(x*.075+phase)+.036*sin(x*.22)+.04*wave));
      const e=edge<10 || (sin(.071*x+phase)+sin(.16*x+phase)>1.62);
      const shear=(x<1300 ? 1:-1)*(.08+.24*random()+(e?.09:0));
      const d=depth*(.54+random()*.68+sin(x*.21)*.07);
      const stride=2.65+random()*1.8;
      if ((x-start)%2===0) {
        for(let z=random()*3;z<d;z+=stride){
          const q=z/d;
          if(random()<q*.62)continue;
          const s=x+shear*z+sin(z*.14+phase)*1.12+noise()*(1.35+q*3.6);
          const shine=(e && random()<.62) || random()<q*.43;
          let c=shine ? (random()<.45?9:10) : (1+Math.floor(random()*2.96));
          if(e && z<12 && random()<.68)c=7;
          if (random()<.026)c=11;
          point(s,y+z,.42+random()*(day?1.52:1.22)+q*.45,c);
        }
        if(random()<.49)point(x+shear*d+noise()*5,y+d*(.89+random()*.33),.94+random()*1.15,random()<.6?10:3);
      }
      for(let n=0;n<3;n++){
        const r=random();
        point(x+noise()*1.6,y+r*18,.52+random()*.9,r<.34?4:2);
      }
    }
    const n=lip.length;
    mean/=n;
    // Fade along the local fall lines, including at both ends of each ledge.
    // Transparent contour washes recede between the streams of particles.
    const wash = [.012,.019,.026,.038,.045,.063,.084,.112,.158,.217,.286,.388,.51,.67];
    ctx.save();
    for(let band=0;band<wash.length;band++) {
      const t=(wash.length-band)*.057;
      ctx.fillStyle = day ? (band<7?'#13766a':band<11?'#0a5142':'#103d32')
                          : (band<7?'#07302b':'#021415');
      ctx.globalAlpha = wash[band];
      ctx.beginPath();
      for(let i=0;i<n;i+=3)ctx.lineTo(start+i,lip[i]-3);
      ctx.lineTo(stop,lip[n-1]);
      for(let i=n-1;i>=0;i-=2) {
        const d=fall[i]*(t+.032*sin(i*.164+phase+band*.52));
        ctx.lineTo(start+i+(1280-start-i)*d*.00049,lip[i]+d);
      }
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    paint();
    // A separate turf cap catches the grazing light.
    ctx.beginPath();
    for(let i=0;i<n;i++)ctx.lineTo(start+i,ridge[i]);
    for(let i=n-1;i>=0;i--)ctx.lineTo(start+i,lip[i]);
    ctx.closePath();
    const turf=ctx.createLinearGradient(0,peak,0,mean+8);
    turf.addColorStop(0,day?'#759331':'#164231');
    turf.addColorStop(.51,day?'#486a25':'#0b2c21');
    turf.addColorStop(1,day?'#274d26':'#051d1c');
    ctx.fillStyle=turf; ctx.fill();
    for(let i=0;i<n;i++){
      const x=start+i, h=lip[i]-ridge[i];
      const light=cos(.057*x+phase)+.7*sin(.145*x);
      const shine=light>.73 || i<16;
      for(let k=0;k<h*.29+2;k++){
        const t=random(), y=ridge[i]+t*h;
        const glint=(t<.11 || t>.85 || sin(.6*y+.095*x)> .8);
        const c=glint ? (shine?5:4)+(random()*3|0) : 1+(random()*3.8|0);
        point(x+noise(),y,.5+random()*(day?1.73:1.34),c);
      }
      if(i%2===0)point(x,ridge[i]-random()*2.2,1.25+random()*.74,shine?7:5);
      if(shine || random()<.22)point(x,lip[i]+noise(),.78+random(),shine?7:5);
      if(rim && i<39) {
        const len=(39-i)*(.6+random())+10;
        for(let z=0;z<len;z+=2.4+random()*2.3) {
          if(i>4 && random()>.28)continue;
          point(x+z*.22+sin(z*.21),lip[i]+z,1+random()*.74,i<4?7:5);
        }
      }
    }
    paint();
  }
  shelf([[919,536,538,16],[972,515,532,47],[1080,497,523,75],[1160,491,528,83],[1394,477,533,98],[1514,465,501,87],[1572,472,493,67],[1622,489,508,48],[1656,500,505,18]],1,true);
  shelf([[962,532,535,36],[1025,511,527,74],[1125,500,533,109],[1242,503,539,103],[1361,493,531,104],[1478,480,512,102],[1557,477,502,70],[1635,507,513,32]],5,true);
  shelf([[1014,541,544,43],[1072,519,537,78],[1132,516,539,97],[1260,523,558,121],[1313,519,554,118],[1425,497,537,93],[1503,496,523,82],[1589,509,520,42]],9,true);
  shelf([[1097,581,585,45],[1132,562,568,90],[1190,542,568,131],[1257,545,574,125],[1320,539,569,110],[1412,515,547,98],[1500,514,537,74],[1541,519,529,52]],2,true);
  shelf([[1167,579,581,55],[1207,562,577,108],[1257,554,578,128],[1332,548,566,111],[1402,539,557,78],[1448,536,542,75]],.5,false);
  haze(1205,511,110,18,day?'#182515ec':'#020d0fee','#06130c00');
  haze(1426,497,92,15,day?'#25230eba':'#001416e5','#01121700');

  function shrubs(x,y,w,h,n) {
    for(let i=0;i<n;i++) {
      const t=random()*2-1, px=x+w*t, py=y+random()*h*.45;
      const radius=(.34+random()*.7)*h*(1-.65*t*t);
      for(let j=0;j<46;j++) {
        const u=random()*2-1, v=sqrt(1-u*u)*random();
        const lit=v-u*.42+noise()*.33;
        point(px+u*radius*1.47,py-v*radius, .92+random()*1.52,
          lit>.82 ? (random()<.09 ? 10:7) : lit>.52 ? 5:lit>.24 ? 3:1);
      }
    }
    paint();
  }
  shrubs(1071,505,32,11,8);
  shrubs(995,521,27,7,7);
  shrubs(1516,480,45,20,16);
  shrubs(1433,503,55,12,13);
  shrubs(1598,494,46,11,12);
  shrubs(1168,547,53,8,9);
  shrubs(1368,532,51,8,9);

  // A continuous, arc-length sampled trail winds away from the last step.
  const road=[[1273,524],[1240,530,1224,538,1278,549],[1341,562,1469,584,1394,616],
    [1338,639,1253,657,1247,701],[1242,749,1206,766,1110,793],[1012,819,884,852,803,879]];
  haze(1261,537,85,25,day?'#ffe091e3':'#ffb54c8c','#f09a3000');
  haze(1414,597,45,33,day?'#ffdc8174':'#faa63744','#ef912400');
  const trace=new Path2D();
  trace.moveTo(...road[0]);
  for(let k=1;k<4;k++)trace.bezierCurveTo(...road[k]);
  ctx.lineCap='round';
  for(const [w,a] of [[36,.045],[24,.066],[16,.102],[9,.145],[4,.22]]) {
    ctx.strokeStyle='rgba(255,174,47,'+a+')';
    ctx.lineWidth=w;ctx.stroke(trace);
  }
  const widths=[22,19,14,2.2,3,64];
  if (bottom>866) {
    const extra=bottom-866, lead=min(54,extra*.28);
    const target=max(135,803-extra*1.85);
    road.push([803-lead*3,879+lead,mix(803,target,.8),879+.63*extra,target,bottom+34]);
    widths.push(112);
  }
  let previous=road[0], lastX=1273, lastY=524, carry=0;
  for(let k=1;k<road.length;k++){
    const p=road[k];
    for(let i=1;i<=360;i++){
      const t=i/360, u=1-t;
      const at = d=>u*u*u*previous[d]+3*u*u*t*p[d]+3*u*t*t*p[2+d]+t*t*t*p[4+d];
      const x=at(0),y=at(1), dx=x-lastX,dy=y-lastY;
      carry+=sqrt(dx*dx+dy*dy);
      lastX=x;lastY=y;
      const spacing=k<4?2.25+(k-1+t)*.68:k===4?4.5+t*3:7.5+6*(k-5+t);
      if(carry<spacing)continue;
      carry-=spacing;
      const width=mix(widths[k-1],widths[k],t);
      const lanes=k<4?max(2,Math.round(width*.62)):k===4?2:5;
      if(k===6) {
        const f=min(1,(y-879)/max(1,bottom-879));
        ctx.globalAlpha=1-f*f*(3-2*f);
      }
      for(let j=0;j<lanes;j++){
        const ratio=j/(lanes-1)-.5;
        const endProgress=max(0,k-5+t);
        const scatter=endProgress*5;
        let px=x+ratio*width+noise()*(.55+scatter);
        let py=y+ratio*(k>=5?4+29*endProgress:k===4?1:3.1)+noise()*(.36+scatter);
        if (k>=5 && random()<.2)continue;
        const r=(1.13+random()*.64+(k+t)*.27)*(j===lanes-1?1.13:.94);
        if(random()<.12 || j===lanes-1 && k<4)haze(px,py,6,6,'#ffb13385','#ffa11e00');
        ctx.beginPath();ctx.arc(px,py,r*.5,0,Math.PI*2);
        ctx.fillStyle=day?(y>651?'#e6a116':random()<.69?'#fff3ae':'#ffc641'):(random()<.68?'#ffe4a2':'#ffbd5d');
        ctx.fill();
      }
    }
    previous=p.slice(4);
  }
  ctx.restore();
};
