/* Original circus illustrations are used within canvas designs, so exports match previews. */
const artNames=['olivia','elefante','leao','tenda','coelho','girafa','baloes','cavalinho'];
const art={};
for(const name of artNames){let img=new Image();img.onload=()=>{render();drawTicket();paintStickers()};img.src='assets/'+name+'.png';art[name]=img}
const gold='#e5b759',red='#b41d37',deep='#79172b',cream='#fff2d9',rose='#e9758d';
function rr(g,x,y,w,h,r,fill,stroke,lw=1){g.beginPath();g.roundRect(x,y,w,h,r);if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=lw;g.stroke()}}
function textLine(g,t,x,y,sz,color,style='bold',family='Georgia',max=undefined){g.fillStyle=color;g.font=style+' '+sz+'px '+family;g.textAlign='center';g.textBaseline='alphabetic';if(max)g.fillText(t,x,y,max);else g.fillText(t,x,y)}
function graphic(g,name,x,y,w,h){const im=art[name];if(!im||!im.complete||!im.naturalWidth)return;const k=Math.min(w/im.naturalWidth,h/im.naturalHeight);g.drawImage(im,x+(w-im.naturalWidth*k)/2,y+(h-im.naturalHeight*k)/2,im.naturalWidth*k,im.naturalHeight*k)}
function gleam(g,x,y,r=5){g.save();g.shadowColor='#ffd36a';g.shadowBlur=7;g.fillStyle='#fff4b9';g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();g.restore()}
function starAt(g,x,y,r,color=gold){g.fillStyle=color;star(g,x,y,r)}
function marquee(g,x,y,w,h,fill=cream){rr(g,x,y,w,h,28,deep,'#8b441c',3);rr(g,x+5,y+5,w-10,h-10,24,'#b7792e','#ffe1a4',3);rr(g,x+16,y+15,w-32,h-30,19,fill,'#845124',2);for(let a=x+21;a<x+w-20;a+=26){gleam(g,a,y+10,3.8);gleam(g,a,y+h-10,3.8)}for(let a=y+32;a<y+h-25;a+=24){gleam(g,x+10,a,3.8);gleam(g,x+w-10,a,3.8)}}
// Illustrated transparent overlays; the exact same canvas is used for capture and export.
const frameDefs=[
 {file:'moldura-espetaculo.png',size:[1122,1402],hole:[.05,.12,.905,.795],top:[.5,.11,.053,.43],bottom:[.5,.898,.933,.033,.025,.47]},
 {file:'moldura-carrossel.png',size:[1122,1402],hole:[.064,.137,.875,.81],top:[.5,.116,.057,.49],bottom:[.5,.915,.95,.034,.026,.46]},
 {file:'moldura-horizontal.png',size:[1448,1086],hole:[.055,.14,.90,.74],top:[.5,.105,.064,.412],bottom:[.5,.882,.928,.043,.032,.43]}
];
const photoFrameImages=frameDefs.map((def,i)=>{const img=new Image();img.onload=()=>{if(frame===i)render()};img.src='assets/'+def.file;return img});
function render(){const def=frameDefs[frame]||frameDefs[0], overlay=photoFrameImages[frame]||photoFrameImages[0];
const ready=overlay.complete&&overlay.naturalWidth>0,w=ready?overlay.naturalWidth:def.size[0],h=ready?overlay.naturalHeight:def.size[1];
if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;const stage=canvas.parentElement;stage.style.aspectRatio=w+'/'+h}
canvas.parentElement.classList.toggle('wide',frame===2);
ctx.clearRect(0,0,w,h);ctx.fillStyle='#fff1de';ctx.fillRect(0,0,w,h);
const [px,py,pw,ph]=def.hole, x=px*w,y=py*h,cw=pw*w,ch=ph*h;
if(stream&&video.readyState>=2)crop(ctx,video,x,y,cw,ch,cameraFacing==='user');else if(photo)crop(ctx,photo,x,y,cw,ch);else{
 const shade=ctx.createLinearGradient(x,y,x+cw,y+ch);shade.addColorStop(0,'#f5e3da');shade.addColorStop(1,'#f0cbd0');ctx.fillStyle=shade;ctx.fillRect(x,y,cw,ch);
 textLine(ctx,'Sua foto aqui',w/2,y+ch*.48,Math.min(w,h)*.036,'#9b6669','normal');textLine(ctx,'Abra a câmera ou escolha uma foto',w/2,y+ch*.55,Math.min(w,h)*.022,'#9b6669','normal','Arial',cw*.89);
}
photoActions.querySelectorAll('button').forEach(b=>b.disabled=!ready);
if(!ready)return;
ctx.drawImage(overlay,0,0,w,h);
const [tx,ty,ts,tm]=def.top;const [bx,by,dy,bs,ds,bm]=def.bottom;
textLine(ctx,'Circo da Olívia',tx*w,ty*h,ts*h,deep,'italic bold','Georgia',tm*w);
textLine(ctx,'1 ANINHO DE MAGIA',bx*w,by*h,bs*h,deep,'bold','Georgia',bm*w);
textLine(ctx,'20 de dezembro de 2026',bx*w,dy*h,ds*h,'#8c4d29','normal','Georgia',bm*w);
}
const ticketCanvas=document.getElementById('ticketCanvas');
function drawTicket(){let g=ticketCanvas.getContext('2d'),w=1440,h=640;g.clearRect(0,0,w,h);g.save();rr(g,14,14,1412,612,18,'#fff0d1');g.beginPath();g.roundRect(25,25,1390,590,12);g.clip();
g.fillStyle='#ffdfba';g.fillRect(25,25,1390,590);for(let x=0;x<1150;x+=80){g.fillStyle='#f6c9bd';g.fillRect(x,25,40,590)}
g.fillStyle='#af203c';g.fillRect(1090,25,350,590);g.strokeStyle='#bb8334';g.lineWidth=9;g.strokeRect(38,38,1364,564);g.strokeStyle='#fff0d1';g.lineWidth=4;g.strokeRect(51,51,1338,538);
rr(g,76,78,982,473,29,cream,'#b98034',8);rr(g,89,90,956,449,22,null,'#d7ae70',2);
textLine(g,'✦   INGRESSO ESPECIAL   ✦',567,143,29,'#a07134','bold','Arial');textLine(g,'CIRCO DA',567,210,56,deep,'bold','Georgia');textLine(g,'Olívia',567,309,99,red,'italic bold','Georgia');
graphic(g,'tenda',104,207,220,199);graphic(g,'elefante',830,211,207,194);
g.strokeStyle='#c68c3a';g.lineWidth=3;g.beginPath();g.moveTo(173,335);g.lineTo(966,335);g.stroke();textLine(g,document.getElementById('guest').value.trim()||'Convidado especial',567,403,48,deep,'bold','Georgia',490);textLine(g,'20 DE DEZEMBRO DE 2026  •  1 ANINHO',567,467,26,'#9e5039','bold','Arial',870);textLine(g,'Você faz parte deste espetáculo!',567,514,25,deep,'italic','Georgia');
g.setLineDash([12,13]);g.strokeStyle='#fff0d1';g.lineWidth=5;g.beginPath();g.moveTo(1090,52);g.lineTo(1090,588);g.stroke();g.setLineDash([]);
starAt(g,1250,121,22,'#ffda91');textLine(g,'ENTRADA',1250,201,37,cream,'bold','Arial');textLine(g,'ESPECIAL',1250,248,37,cream,'bold','Arial');graphic(g,'tenda',1150,261,200,169);textLine(g,'1 ANINHO',1250,482,31,cream,'bold','Georgia');textLine(g,'20.12.2026',1250,527,28,'#ffda91','bold','Arial');
g.restore(); // carve authentic ticket notches on the transparent perimeter
g.save();g.globalCompositeOperation='destination-out';for(let pos of [[14,14],[1426,14],[14,626],[1426,626],[1090,14],[1090,626]]){g.beginPath();g.arc(pos[0],pos[1],45,0,Math.PI*2);g.fill()}for(let y=105;y<=535;y+=55)for(let x of [13,1427]){g.beginPath();g.arc(x,y,13,0,Math.PI*2);g.fill()}g.restore();
}
function makeTicket(){drawTicket();ticketCanvas.toBlob(b=>download(b,'ingresso-circo-da-olivia.png'),'image/png')}
function shareTicket(){drawTicket();ticketCanvas.toBlob(async b=>{let f=new File([b],'ingresso-circo-da-olivia.png',{type:'image/png'});try{if(navigator.canShare?.({files:[f]}))await navigator.share({files:[f],title:'Circo da Olívia'});else download(b,f.name)}catch(e){if(e.name!=='AbortError')download(b,f.name)}},'image/png')}
const stickers=[
 ['olivia','Meu primeiro','aninho!'],['elefante','O espetáculo','vai começar!'],['leao','Eu fui ao','Circo da Olívia!'],['tenda','Hoje tem','circo!'],['coelho','Abracadabra!',''],['girafa','1 aninho','de magia!'],['baloes','Viva a Olívia!',''],['cavalinho','Que dia','mágico!']
];
function paintSticker(c,i){const g=c.getContext('2d'),[name,line1,line2]=stickers[i];g.clearRect(0,0,512,512);g.save();graphic(g,name,60,12,392,340);g.restore();g.shadowColor='#68352b40';g.shadowBlur=6;g.shadowOffsetY=3;rr(g,30,342,452,143,36,cream,'#fff',12);g.shadowBlur=0;g.shadowOffsetY=0;rr(g,36,348,440,131,30,cream,'#d39a43',5);
textLine(g,line1,256,line2?395:410,line2?35:42,deep,'bold','Georgia',403);if(line2)textLine(g,line2,256,435,37,red,'bold','Georgia',403);textLine(g,'CIRCO DA OLÍVIA',256,465,16,'#a9782e','bold','Arial');starAt(g,60,373,12);starAt(g,452,373,12)}
// Create PNG synchronously so Safari keeps the click's user activation for Web Share.
function stickerFile(c,name){
 const data=c.toDataURL('image/png'),raw=atob(data.split(',')[1]),bytes=Uint8Array.from(raw,v=>v.charCodeAt(0));
 return {file:new File([bytes],'figurinha-olivia-'+name+'.png',{type:'image/png'}),data};
}
let selectedSticker=null;
function showStickerPreview(item){
 selectedSticker=item;
 const dlg=document.getElementById('stickerPreview');
 document.getElementById('stickerPreviewImage').src=item.data;
 if(!dlg.open)dlg.showModal();
}
async function sendSticker(c,i){
 paintSticker(c,i);
 const item=stickerFile(c,stickers[i][0]);
 try{
  if(typeof navigator.share==='function'&&navigator.canShare?.({files:[item.file]})){
   await navigator.share({files:[item.file]});
   return;
  }
 }catch(e){if(e.name==='AbortError')return}
 showStickerPreview(item);
}
function downloadSelectedSticker(){if(selectedSticker)download(selectedSticker.file,selectedSticker.file.name)}
const stickerCanvases=stickers.map(([name,a,b],i)=>{
 const button=document.createElement('button');button.type='button';button.className='sticker';button.setAttribute('aria-label','Salvar ou compartilhar figurinha: '+a+' '+b);
 let c=document.createElement('canvas');c.width=512;c.height=512;c.setAttribute('aria-hidden','true');
 const small=document.createElement('small');small.textContent='Salvar';button.append(c,small);
 button.onclick=()=>sendSticker(c,i);
 document.getElementById('stickerList').append(button);return c
});
function paintStickers(){stickerCanvases.forEach(paintSticker)}
render();drawTicket();paintStickers();
