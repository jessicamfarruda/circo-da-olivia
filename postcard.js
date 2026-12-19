/* Personalized postcard, rendered as the same high-resolution PNG shown in preview. */
const cardCanvas=document.getElementById('postcardCanvas');
const senderField=document.getElementById('sender'), letterField=document.getElementById('letter'), letterStatus=document.getElementById('letterStatus');
const portrait=new Image();
portrait.onload=()=>drawPostcard();
portrait.onerror=()=>{letterStatus.textContent='Não foi possível carregar a foto. Atualize a página antes de criar seu cartão.'};
portrait.src='assets/olivia-circo-figurino.jpg';
function wrapCardText(g,t,maxWidth){
  const result=[];
  for(const para of t.split('\n')){
    if(!para.trim()){result.push('');continue}
    let line='';
    for(const word of para.trim().split(/\s+/)){
      const test=line?line+' '+word:word;
      if(g.measureText(test).width<=maxWidth){line=test;continue}
      if(line){result.push(line);line=''}
      if(g.measureText(word).width<=maxWidth){line=word;continue}
      for(const char of Array.from(word)){if(line&&g.measureText(line+char).width>maxWidth){result.push(line);line=char}else line+=char}
    }
    if(line)result.push(line);
  }
  return result
}
function drawPostcard(){
 const g=cardCanvas.getContext('2d'),w=1080;
 const sender=senderField.value.trim(),message=letterField.value.trim();
 document.getElementById('letterCount').textContent=letterField.value.length+'/1000';
 g.font='38px Georgia';
 let lines=wrapCardText(g,message||'Sua mensagem especial aparecerá aqui.',842);
 if(lines.length>42)lines=wrapCardText(g,message.replace(/\s+/g,' '),842);
 const longest=Math.max(1,lines.length),panelY=755,lineH=54;
 const bodyHeight=Math.max(292,longest*lineH+70);
 const signY=panelY+100+bodyHeight+18;
 const panelBottom=signY+125,h=panelBottom+105;
 cardCanvas.height=h;
 g.fillStyle='#f9c9c9';g.fillRect(0,0,w,h);
 for(let x=0;x<w;x+=96){g.fillStyle='#fff0db';g.fillRect(x,0,48,h)}
 rr(g,24,24,w-48,h-48,27,null,'#ac762b',8);
 rr(g,39,39,w-78,h-78,20,null,'#f6d78e',5);
 // Deep red theatre drapery and a gilded marquee.
 const drape=g.createLinearGradient(0,0,0,175);drape.addColorStop(0,'#801329');drape.addColorStop(.65,'#bd1b38');drape.addColorStop(1,'#e26372');
 g.fillStyle=drape;g.beginPath();g.moveTo(30,30);g.lineTo(1050,30);g.lineTo(1050,112);for(let x=1050;x>30;x-=102)g.quadraticCurveTo(x-51,178,x-102,112);g.closePath();g.fill();
 g.strokeStyle='#d2a652';g.lineWidth=5;g.stroke();
 marquee(g,190,50,700,116);
 textLine(g,'UM CARTÃO PARA',540,91,27,deep,'bold','Georgia');textLine(g,'Olívia',540,140,62,red,'italic bold','Georgia');
 // Portrait with vintage framed cream matte.
 rr(g,300,187,480,543,32,'#a41e38','#b77b2d',8);
 rr(g,314,201,452,515,21,'#fff3d9','#ffdc89',4);
 if(portrait.complete&&portrait.naturalWidth){
   g.save();g.beginPath();g.roundRect(321,208,438,500,15);g.clip();crop(g,portrait,321,208,438,500);g.restore()
 }else{textLine(g,'Foto da Olívia',540,410,30,'#a16c44','normal')}
 graphic(g,'elefante',27,456,280,270);graphic(g,'leao',773,456,280,270);
 graphic(g,'baloes',86,207,191,230);graphic(g,'tenda',803,220,191,209);
 for(const pos of [[113,290],[940,290],[175,235],[907,235]])starAt(g,pos[0],pos[1],13,'#d39130');
 // A spacious paper card that grows for longer messages.
 rr(g,64,panelY,w-128,panelBottom-panelY,31,'#fff7e8','#b78337',7);
 rr(g,78,panelY+14,w-156,panelBottom-panelY-28,23,null,'#e6c58d',2);
 textLine(g,'Para a nossa pequena estrela',540,panelY+66,40,deep,'bold','Georgia',860);
 g.strokeStyle='#d5a95a';g.lineWidth=2;g.beginPath();g.moveTo(143,panelY+92);g.lineTo(937,panelY+92);g.stroke();
 g.textAlign='left';g.textBaseline='alphabetic';g.fillStyle=message?'#662d34':'#a58a7d';g.font='38px Georgia';
 lines.forEach((line,i)=>g.fillText(line,119,panelY+145+i*lineH));
 g.strokeStyle='#e8cfaa';g.lineWidth=2;g.beginPath();g.moveTo(119,signY-35);g.lineTo(961,signY-35);g.stroke();
 textLine(g,'Com carinho,',540,signY+3,32,'#a66a2e','italic','Georgia');textLine(g,sender||'Seu nome',540,signY+61,44,deep,'bold','Georgia',820);
 g.fillStyle=deep;g.fillRect(29,h-85,w-58,48);textLine(g,'CIRCO DA OLÍVIA • 1 ANINHO • 20.12.2026',540,h-52,25,cream,'bold','Arial',940);
}
function validateLetter(){
 if(!senderField.value.trim()){letterStatus.textContent='Preencha seu nome para criar o cartão.';senderField.focus();return false}
 if(!letterField.value.trim()){letterStatus.textContent='Escreva uma mensagem para a Olívia.';letterField.focus();return false}
 if(!portrait.complete||!portrait.naturalWidth){letterStatus.textContent='Aguarde a foto carregar para criar o cartão.';return false}
 letterStatus.textContent='';drawPostcard();return true
}
function saveLetter(){if(!validateLetter())return;cardCanvas.toBlob(b=>{if(!b){letterStatus.textContent='Não foi possível gerar a imagem. Tente novamente.';return}download(b,'cartao-para-olivia.png');letterStatus.textContent='Cartão gerado! Você pode enviá-lo aos papais.'},'image/png')}
async function shareLetter(){
 if(!validateLetter())return;
 // Synchronous data generation preserves the mobile browser's click activation.
 try{
  const data=cardCanvas.toDataURL('image/png'),raw=atob(data.split(',')[1]),bytes=new Uint8Array(raw.length);
  for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
  const f=new File([bytes],'cartao-para-olivia.png',{type:'image/png'});
  if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f],title:'Um cartão para Olívia'});letterStatus.textContent='Cartão compartilhado.'}
  else{download(f,f.name);letterStatus.textContent='Cartão salvo! Abra o WhatsApp e envie a imagem aos papais.'}
 }catch(e){if(e.name!=='AbortError'){saveLetter();letterStatus.textContent='Salve o cartão e envie a imagem pelo WhatsApp.'}}
}
senderField.addEventListener('input',()=>{letterStatus.textContent='';drawPostcard()});
letterField.addEventListener('input',()=>{letterStatus.textContent='';drawPostcard()});
drawPostcard();
