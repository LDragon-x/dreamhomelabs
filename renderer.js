// The static layers are rebuilt on zoom, resize and theme changes only.
globalThis.paintLandscape = function(canvas, view) {
  const {width,height,pw,ph,scale,x,y,day}=view;
  canvas.width=pw;canvas.height=ph;
  const ctx=canvas.getContext('2d',{alpha:false});
  if(!ctx)throw new Error('Canvas unavailable');
  ctx.setTransform(pw/width,0,0,ph/height,0,0);
  ctx.translate(x,y);
  ctx.scale(scale,scale);
  const top=-y/scale, bottom=(height-y)/scale;
  for(const paint of [drawFirmament,drawIsland,drawFirs,drawCabin]){
    ctx.save();
    paint(ctx,day,top,bottom);
    ctx.restore();
  }
};

if(typeof document==='undefined'){
  importScripts('firmament.js','island.js','firs.js','cabin.js');
  const surface=new OffscreenCanvas(1,1);
  self.onmessage=({data})=>{
    paintLandscape(surface,data);
    const bitmap=surface.transferToImageBitmap();
    self.postMessage({bitmap,version:data.version},[bitmap]);
  };
}
