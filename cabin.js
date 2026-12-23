// An architectural drawing in scene units. Each surface has its own local axes.
globalThis.drawCabin = function drawCabin(c, day) {
  let seed = 317;
  const rand = () => ((seed = Math.imul(1664525,seed) + 1013904223 >>> 0) / 4294967296);
  const pick = a => a[Math.floor(rand()*a.length)];
  const lerp = (a,b,t) => [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t];
  function quad([a,b,d,e]) {
    return (u,v) => lerp(lerp(a,b,u), lerp(e,d,u), v);
  }
  function gradient(x,y,X,Y,...colors) {
    const g=c.createLinearGradient(x,y,X,Y);
    colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));
    return g;
  }
  function glow(x,y,r,col) {
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');
    c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);
  }
  function trace(pts) {
    c.beginPath();c.moveTo(...pts[0]);
    for(let i=1;i<pts.length;i++) c.lineTo(...pts[i]);
  }
  function face(pts,fill,edge,width=.7) {
    trace(pts);c.closePath();c.fillStyle=fill;c.fill();
    if(edge) {c.strokeStyle=edge;c.lineWidth=width;c.stroke()}
  }
  function line(a,b,color,width=.65) {
    trace([a,b]);c.strokeStyle=color;c.lineWidth=width;c.stroke();
  }
  function box(x,y,w,h,color) {
    c.fillStyle=color;c.fillRect(x,y,w,h);
  }
  const ink=day?'#301a10':'#0b1010',beam=day?'#854418':'#432817',
    trim=day?'#e79740':'#af7844',light=day?'#ffe5a0':'#ffda91', bright='#fff3c0';
  function post(a,b,w) {
    line(a,b,ink,w+1);line(a,b,beam,w);
    const f=w*.35;
    const d=Math.hypot(a[0]-b[0],a[1]-b[1]);
    const dx=(a[1]-b[1])/d*f,dy=(b[0]-a[0])/d*f;
    line([a[0]+dx,a[1]+dy],[b[0]+dx,b[1]+dy],trim,w*.28);
    line([a[0]-dx,a[1]-dy],[b[0]-dx,b[1]-dy],light,.44);
  }
  function siding(pts,n,lit) {
    const at=quad(pts);
    const colors=day?(lit?['#793b1a','#9f5320','#bc6a26','#d98a48']:['#432411','#643418','#86491d','#784120']):
      (lit?['#201b17','#31231b','#29201a','#45301d']:['#11181a','#0c1718','#13201e','#201e19']);
    face(pts,colors[0]);
    for(let i=0;i<n;i++) {
      const u=i/n,U=(i+1)/n;
      face([at(u,0),at(U,0),at(U,1),at(u,1)],pick(colors));
      line(at(u,0),at(u,1),ink,1);
      line(at(u+.004,0),at(u+.004,1),lit?'#ffbd68a8':'#e9c38866',.56);
      for(let k=0;k<14;k++){
        const a=(i+rand())/n,v=rand()*.93;
        line(at(a,v),at(a,v+.065*rand()),pick(['#ffcc7577','#00000077','#e8c89026']),.27);
      }
    }
  }

  // Raised foundations, shadow below the porch and timber walls.
  c.lineJoin='round';
  if(!day)glow(1295,423,206,'#ffaf4115');
  face([[1100,507],[1450,473],[1514,479],[1311,514],[1174,523]],'#04141088');
  for(const [x,y] of [[1109,515],[1154,517],[1197,515],[1237,523],[1361,502]])
    post([x,488],[x,y],x===1237?7:5);
  siding([[1181,376],[1343,374],[1343,490],[1181,485]],30,true);
  siding([[1343,381],[1508,402],[1508,480],[1343,490]],36,false);
  face([[1181,402],[1258,300],[1345,389],[1345,403]],beam);
  face([[1342,383],[1510,405],[1507,436],[1342,424]],gradient(0,393,0,430,'#120c08dc','#16140900'));
  face([[1181,401],[1257,306],[1339,388],[1317,393],[1259,328],[1190,418]],'#120a09b0');
  for(const x of [1184,1192,1212,1315,1321,1339,1347,1360,1504])
    post([x,x<1330?387:399],[x,x<1330?485:489-(x-1340)*.059],x===1339?6:3.1);
  post([1347,421],[1366,392],3.1);
  post([1502,430],[1488,405],2.2);
  line([1345,486],[1506,478],trim,1.1);

  // Light on the glass. Layers behind the mullions give the rooms depth.
  function glass(pts,top,bottom,side=false) {
    c.save();trace(pts);c.closePath();c.clip();
    const l=Math.min(...pts.map(p=>p[0])),r=Math.max(...pts.map(p=>p[0]));
    box(l,top,r-l,bottom-top,day?
      gradient(0,top,0,bottom,'#72b4c1','#cce7e3','#f3f1bf','#758e4a','#304939'):
      gradient(0,top,0,bottom,'#884018','#ee9132','#ffce63','#fcad43','#8b451a'));
    for(let i=0;i<28;i++){
      const x=l+rand()*(r-l);
      box(x,top,rand()*3,bottom-top,pick(['#fffbd82b','#fff7d314','#5c220916']));
    }
    if(day) {
      // A distant tree line reflected in the glass.
      for(let i=0;i<29;i++) {
        const x=l+rand()*(r-l), h=(bottom-top)*(.16+rand()*.35),y=bottom-h;
        const tint=pick(['#24584396','#52743899','#6e832961']);
        line([x,y],[x,bottom],tint,.45);
        for(let j=1;j<=10;j++) {
          const dy=j*h/10, span=dy*(.11+rand()*.14);
          face([[x,y+dy-h*.2],[x-span,y+dy+rand()],[x,y+dy-.82],[x+span,y+dy+rand()]],tint);
        }
      }
      glow(l+(r-l)*.68,bottom-(bottom-top)*.39,15,'#fff8bdd1');
    } else {
      for(let i=0;i<5;i++)glow(l+rand()*(r-l),top+rand()*(bottom-top),17,'#fffbba88');
      if(side){
        box(l,bottom-7,r-l,8,'#5a2b11ae');
        box(r-7,top,2,bottom-top,'#85441288');
      }
      for(let i=0;i<230;i++) box(l+rand()*(r-l),top+rand()*(bottom-top),.58,.82,'#fff6b988');
    }
    for(let i=0;i<3;i++){
      const x=l+rand()*(r-l);
      line([x,top],[x-24,bottom],'#ffffdb24',1+i*1.8);
    }
    c.restore();
  }
  const upper=[[1217,397],[1217,374],[1259,319],[1311,374],[1311,392]];
  const lower=[[1217,405],[1311,401],[1311,482],[1217,482]];
  face(upper,ink,ink,5);face(lower,ink,ink,5);
  glass(upper,318,398);glass(lower,400,483);
  if(!day) {
    // The lamps, a shelf of books and the table inside.
    for(const [x,y,w] of [[1276,444,4.6],[1299,443,6.4]]){
      box(x-.55,y,1.1,12,'#77441d');
      box(x-3,y+11,6,1,'#6c3519');
      glow(x,y-3,19,'#fff8a6ec');
      face([[x-w,y],[x-1.9,y-w*1.72],[x+1.9,y-w*1.72],[x+w,y]],'#fff8bf','#fffde2');
      line([x-w,y],[x+w,y],'#fffdf1',1.8);
    }
    box(1266,455,44,2.2,'#6e3012');
    for(const x of [1269,1296,1307])box(x,457,1.4,19,'#743812');
    box(1220,469,30,9,'#66341577');
    for(const y of [440,450,460]){
      box(1220,y,15,1.4,'#86451da0');
      for(let x=1222;x<1234;x+=2){
        const h=3+rand()*5;
        box(x,y-h,1.25,h,pick(['#672c1477','#ad5e2288','#ac642e88']));
      }
    }
    post([1248,462],[1248,479],1.2);
    line([1248,470],[1258,470],beam,2);
  }
  post([1213,401],[1314,396],7.1);
  for(const x of [1217,1238,1251,1263,1286,1311]){
    const top=x<1261?319+(1259-x)*1.31:319+(x-1259)*1.06;
    post([x,top],[x,396-(x-1263)*.046],x===1263?5:2);
    if(x!==1251)post([x,404-(x-1217)*.046],[x,483],x===1263?5:2.6);
  }
  for(const y of [376,430,456]) line([1217,y],[1311,y-(y===376?8:3)],beam,1.5);
  line([1236,350],[1290,344],beam,1.5);
  post([1215,482],[1315,483],3);
  for(const [x,y,w,h] of [[1376,410,38,52],[1442,416,27,40]]){
    const corners=[[x,y],[x+w,y+w*.078],[x+w,y+h],[x,y+h]];
    face(corners,ink,ink,6);
    glass(corners,y-1,y+h+1,true);
    for(const t of [0,.46,.7,1])post([x+t*w,y+t*w*.078],[x+t*w,y+h],t===.46?3:1.6);
    line([x,y+h*.5],[x+w,y+h*.5+.9],beam,1.6);
    post([x-2,y-.4],[x+w+2,y+w*.078-.4],3.7);
    post([x-3,y+h+2],[x+w+4,y+h+2],4);
    line([x-3,y+h+1],[x+w+4,y+h+1],light,.85);
    if(!day)glow(x+w*.48,y+h*.52,w*1.15,'#ff9b253f');
  }
  if(!day) {
    glow(1265,448,94,'#ffa43230');
    glow(1298,440,24,'#ffd77045');
  }

  // Soffit, exposed rafters and overlapping rows of shingles.
  const apex=[1238,280],eave=[1340,389],ridge=[1430,324],corner=[1528,406];
  face([[1149,401],apex,eave,[1350,395],[1324,394],[1258,323],[1191,409],[1153,408]],
    gradient(1198,342,1233,371,'#281a10',beam,'#26160c','#6f3a13'));
  for(let j=0;j<=4;j++) {
    const p=lerp([1154,404],[1238,292],.12+j*.2);
    post(p,[p[0]+28-j*2,p[1]+2+j*2],4.5);
  }
  post([1167,408],[1242,301],3.7);
  post([1187,405],[1257,315],4.4);
  post([1257,315],[1326,391],4.1);
  post([1154,405],[1238,287],6.3);
  post([1238,287],[1338,394],7);
  post([1340,392],[1525,410],5);
  const roof=[apex,ridge,corner,eave], tile=quad(roof);
  face(roof,day?'#63452b':'#13201e');
  const tiles=day?['#514136','#6e5843','#5a4835','#4d392a','#72614a']:
    ['#162622','#1b2620','#14211f','#25312c','#212d29'];
  for(let j=0;j<23;j++){
    const v=j/23,V=(j+1)/23;
    for(let k=-1;k<39;k++){
      const u=Math.max(0,(k+(j%2)*.5)/39), U=Math.min(1,(k+1+(j%2)*.5)/39);
      if(U<=u) continue;
      face([tile(u,v),tile(U,v),tile(U,V),tile(u,V)],pick(tiles));
      line(tile(u,v),tile(u,V),ink,.73);
      line(tile(u,V),tile(U,V),'#060b0ade',1.2);
      const t=rand()*.55;
      line(tile(u,V-.006),tile(u+(U-u)*(.3+t),V-.006),pick(['#eedca599','#d0ae737f','#f0edb657']),rand()*.68+.32);
      const [x,y]=tile(u+.005,V-.013);
      box(x,y,rand()*1.5,.52+rand()*.9,pick([bright,'#ffffc899','#bee5cb99','#fae39a60']));
      if(rand()<.2) line(tile(u,v),tile(u,V),'#ffea9899',.47);
    }
  }
  const rim=day?'#ffcc72':'#fce8a4';
  for(const [a,b] of [[[1149,401],apex],[apex,eave],[apex,ridge],[eave,corner],[ridge,corner]]){
    line(a,b,'#ffdf7550',3.4);line(a,b,rim,1.15);
    for(let i=0;i<140;i++){
      const [x,y]=lerp(a,b,rand());
      box(x,y+rand()*3-1.5,.32+rand(),rand()*1.5,'#ffffd7cf');
    }
  }
  // Brick chimney with a shallow stone cap.
  const near=[[1393,289],[1412,285],[1412,333],[1393,318]],
        far=[[1412,285],[1425,289],[1425,336],[1412,333]];
  for(const side of [near,far]) {
    face(side,side===near?(day?'#825d3d':'#303529'):(day?'#412e21':'#161f1d'),'#b89865');
    const p=quad(side);
    for(let j=0;j<16;j++){
      const v=j/16;
      line(p(0,v),p(1,v),'#ead08b77',.45);
      for(let k=0;k<3;k++){
        const u=(k+(j%2)*.5)/3;
        line(p(u,v),p(u,v+.062),'#ffe89488',.45);
      }
    }
  }
  face([[1391,286],[1412,281],[1427,285],[1427,290],[1412,287],[1391,291]],beam,rim,1.1);
  line([1391,286],[1412,281],bright,1.75);line([1412,281],[1427,285],bright,1.75);

  // Boards, handrail, stairs and a potted fern.
  face([[1100,485],[1180,479],[1368,487],[1240,491]],gradient(0,480,0,493,trim,light,'#c9864d'),trim);
  for(let i=0;i<27;i++)
    line([1102+i*5.1,485+i*.21],[1181+i*6.92,479+i*.3],'#783e1677',.45);
  face([[1101,485],[1240,490],[1368,487],[1368,493],[1240,498],[1101,491]],beam,trim,1);
  line([1101,485],[1240,490],light,1.7);line([1240,490],[1368,487],light,1.4);
  for(const x of [1108,1136,1153,1182,1211,1238])post([x,462],[x,485+(x-1108)*.032],x===1108?3.5:2);
  line([1108,473],[1239,475],trim,1.1);
  post([1105,462],[1242,463],2.6);
  line([1105,461],[1243,462],light,1.12);
  for(let j=0;j<4;j++){
    const x=1276-j*8.5,y=495+j*7,w=52-j*1.1;
    face([[x,y],[x+w,y+1],[x+w-7,y+4],[x-3,y+3]],trim,light,.48);
    face([[x-3,y+3],[x+w-7,y+4],[x+w-7,y+10],[x-3,y+9]],gradient(0,y+3,0,y+10,'#20180e',beam));
    face([[x+w-7,y+4],[x+w,y+1],[x+w,y+7],[x+w-7,y+10]],beam,trim,.54);
    line([x-3,y+3],[x+w-7,y+4],light,1.15);
  }
  face([[1198,475],[1209,475],[1207,483],[1200,483]],'#7f4224',trim);
  for(let i=0;i<34;i++){
    const x=1204+(rand()-.5)*16,y=451+rand()*21;
    line([1204,476],[x,y],'#a39a53',.38);
    line([x,y],[x+rand()*4-2,y-rand()*4],pick(['#edce7d','#8b9e5a','#63754d']),1.23);
  }
  // Pinpricks along the timber edges.
  for(let i=0;i<640;i++) {
    const x=pick([1183,1190,1212,1316,1338,1346,1360,1430,1474,1489,1503]);
    box(x+rand()*3-1,406+rand()*73,.2+rand()*.63,rand()*1.15,'#ffe0a68f');
  }
  if(!day) {
    glow(1269,486,64,'#ffb43c36');
    glow(1276,522,41,'#ffc45032');
  }
};
