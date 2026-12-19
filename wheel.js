/* The pointer at the top selects an actual sector; the animation ends at its centre. */
const wheelItems=[
 {short:['Foto em','família'],title:'Família no picadeiro',task:'Reúna sua família, tire uma foto com uma moldura do circo e adicione a lembrança ao álbum da festa!',art:'elefante',actions:[['photo','📸 Fazer foto em família'],['album','🎞️ Adicionar ao álbum']]},
 {short:['Figurinha','no Insta'],title:'O circo invadiu o Instagram!',task:'Escolha e baixe uma figurinha do Circo da Olívia. Use-a para enfeitar seu Story ou publicação no Instagram.',art:'leao',actions:[['stickers','🎈 Escolher uma figurinha']]},
 {short:['Recado','à Olívia'],title:'Um carinho para a Olívia',task:'Escreva uma mensagem especial para a nossa pequena estrela, gere o cartão personalizado e envie para os papais.',art:'olivia',actions:[['message','💌 Criar meu recado']]},
 {short:['Meu','ingresso'],title:'Ingresso para o espetáculo',task:'Crie seu ingresso personalizado com seu nome e compartilhe com alguém que adora a festa!',art:'tenda',actions:[['ticket','🎟️ Criar meu ingresso']]},
 {short:['Pose de','artista'],title:'Estrela do picadeiro',task:'Faça uma pose de artista do circo com seus amigos, escolha sua moldura favorita e salve essa lembrança!',art:'coelho',actions:[['photo','📸 Ir para a cabine']]},
 {short:['Memórias','da festa'],title:'Caçador de memórias',task:'Fotografe o detalhe mais encantador da festa ou um momento espontâneo e compartilhe no álbum da Olívia.',art:'cavalinho',actions:[['album','🎞️ Adicionar ao álbum']]}
];
const wc=document.getElementById('wheelCanvas'),wg=wc.getContext('2d'),spinButton=document.getElementById('spinButton'),result=document.getElementById('wheelResult');
const center=400,step=Math.PI*2/wheelItems.length,palette=['#ae203a','#f4b9bd','#b52542','#f8dcbc','#d96b87','#fbe4d3'];
function paintWheel(){
 const g=wg;g.clearRect(0,0,800,800);
 // A thick, golden marquee rim with a red outer edge.
 g.fillStyle='#74142b';g.beginPath();g.arc(center,center,397,0,Math.PI*2);g.fill();
 let ring=g.createRadialGradient(400,400,345,400,400,393);ring.addColorStop(0,'#9c5c22');ring.addColorStop(.43,'#ffdc93');ring.addColorStop(.72,'#c28a35');ring.addColorStop(1,'#f6d68a');g.fillStyle=ring;g.beginPath();g.arc(400,400,388,0,Math.PI*2);g.fill();
 wheelItems.forEach((item,i)=>{
  let mid=-Math.PI/2+i*step;
  g.beginPath();g.moveTo(center,center);g.arc(center,center,353,mid-step/2,mid+step/2);g.closePath();g.fillStyle=palette[i];g.fill();g.strokeStyle='#f5ce79';g.lineWidth=5;g.stroke();
  // Every sector has its own illustrated circus character.
  let ix=center+Math.cos(mid)*275,iy=center+Math.sin(mid)*275;
  graphic(g,item.art,ix-50,iy-53,100,106);
  let tx=center+Math.cos(mid)*161,ty=center+Math.sin(mid)*161;
  let fg=i===0||i===2?'#fff6e3':'#7c1429';
  textLine(g,item.short[0],tx,ty-3,27,fg,'bold','Georgia',145);
  textLine(g,item.short[1],tx,ty+29,27,fg,'bold','Georgia',145);
 });
 g.strokeStyle='#a86d2c';g.lineWidth=4;g.beginPath();g.arc(400,400,354,0,Math.PI*2);g.stroke();
 for(let i=0;i<36;i++){let theta=i*Math.PI*2/36;gleam(g,400+Math.cos(theta)*372,400+Math.sin(theta)*372,6)}
}
let totalRotation=0,spinning=false,lastIndex=-1;
function spinWheel(){
 if(spinning)return;spinning=true;spinButton.disabled=true;spinButton.textContent='Girando...';result.classList.add('hidden');
 let next=Math.floor(Math.random()*wheelItems.length);
 // Choose an independent uniformly random sector, including repeats.
 let target=((360-next*360/wheelItems.length)%360+360)%360;
 let current=((totalRotation%360)+360)%360;
 let extra=(target-current+360)%360;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const duration=reduced?350:4300;
 totalRotation+=360*(reduced?0:5)+extra;
 wc.style.transition='transform '+duration+'ms cubic-bezier(.12,.72,.12,1)';
 wc.style.transform='rotate('+totalRotation+'deg)';
 window.setTimeout(()=>{
   const chosen=wheelItems[next];lastIndex=next;
   document.getElementById('resultArt').src='assets/'+chosen.art+'.png';
   document.getElementById('challengeText').textContent=chosen.title;
   document.getElementById('challengeDescription').textContent=chosen.task;
   const actionList=document.getElementById('challengeActions');
   actionList.replaceChildren(...chosen.actions.map(([panel,label],i)=>{const b=document.createElement('button');b.type='button';b.className=i===0?'primary':'secondary';b.textContent=label;b.addEventListener('click',()=>openPanel(panel));return b}));
   result.classList.remove('hidden');spinButton.disabled=false;spinButton.textContent='🎡 Girar novamente';spinning=false;
   if(document.getElementById('modal').open&&!document.getElementById('wheel').classList.contains('hidden'))result.scrollIntoView({behavior:reduced?'instant':'smooth',block:'nearest'});
 },duration+80)
}
Object.values(art).forEach(img=>img.addEventListener('load',paintWheel));paintWheel();
