const $=s=>document.querySelector(s),canvas=$('canvas'),ctx=canvas.getContext('2d'),motion=matchMedia('(prefers-reduced-motion:reduce)')
let w,h,x,y,R,base,time=0,last=0,px=0,py=0,mx=0,my=0,paused=motion.matches,seed=593
function rand(){seed=(seed*16807)%2147483647;return seed/2147483647}
function disk(c,x,y,r,fill){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=fill;c.fill()}
function glow(c,x,y,r,color){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent');disk(c,x,y,r,g)}
function layer(a,b){const el=document.createElement('canvas');el.width=a;el.height=b;return el}
const spheres=[0,1,2,3].map(k=>{
 const s=layer(300,300),c=s.getContext('2d'),data=c.createImageData(300,300)
 for(let i=0;i<90000;i++){
 let u=(i%300-150)/147,v=(Math.floor(i/300)-150)/147,z=1-u*u-v*v;if(z<0)continue
 z=Math.sqrt(z);let lit=Math.max(0,-u*.971-z*.238),a=v*20+Math.sin(z*6+u*2)*.7
 let clouds=.8+.18*Math.sin(a*2+Math.sin(a*3))+.08*Math.sin(a*13)+.22*rand()
 let f=Math.pow(lit,1.7)*clouds,edge=Math.pow(1-z,4),l=9+rand()*7
 data.data.set([l+f*305+edge*(24+lit*150),l+f*185+edge*(19+lit*85),l+2+f*79+edge*16,255],4*i)
 }
 c.putImageData(data,0,0);return s
})
function resize(){
 w=canvas.clientWidth;h=canvas.clientHeight;const mobile=innerWidth<=760,d=Math.min(devicePixelRatio,2)
 canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0)
 x=w*(mobile?.5:.73);y=h*(mobile?.5:.49);R=mobile?Math.min(w*.19,100):Math.min(w*.115,innerHeight*.195)
 base=layer(canvas.width,canvas.height);const c=base.getContext('2d');c.scale(d,d);seed=417
 for(let i=0;i<2400;i++){let a=rand()*w,b=rand()*h;c.globalAlpha=rand()*(mobile||a>w*.46?.64:.23);disk(c,a,b,rand()**5*1.2+.19,i%3?'#eee9dd':'#ffbf68')}
 c.globalAlpha=1;glow(c,x,y,R*3.3,'#e987203d');glow(c,x,y,R*1.75,'#ff930055')
 for(let i=0;i<15000;i++){
 let t=rand()*6.28,r=R*(1.12+rand()**2*2.48),a=Math.cos(t)*r,b=Math.sin(t)*r*(.50+rand()*.18)+(rand()-.5)*R*.29
 c.globalAlpha=rand()*.63;disk(c,x+a*.914+b*.407,y-a*.407+b*.914,rand()**4*1.02+.15,'#ffb954')
 }
 c.globalAlpha=1;draw()
}
const paths=[[1.46,.78,-.37,3.93, .102],[1.98,.67,-.42,2.05,.238],[2.56,.61,-.45,5.40,.19],[3.34,.55,-.42,1.14,.35]]
function draw(){
 ctx.clearRect(0,0,w,h);ctx.drawImage(base,0,0,w,h)
 paths.forEach(([size,ratio,angle,phase,radius],i)=>{
 let a=R*size,b=a*ratio,rotation=angle+my*.045+Math.sin(time*.13+i)*.025
 ctx.save();ctx.translate(x+mx*i*3,y+my*i*3);ctx.rotate(rotation)
 ctx.beginPath();ctx.ellipse(0,0,a,b,0,0,Math.PI*2);ctx.strokeStyle=['#ffcf7488','#f1c98966','#ffd99955','#dcb57244'][i];ctx.lineWidth=.85;ctx.stroke()
 if(i%2){ctx.beginPath();ctx.ellipse(0,0,a+R*.055,b+R*.055,0,0,Math.PI*2);ctx.strokeStyle='#ffcf8055';ctx.setLineDash([1,6]);ctx.stroke()}
 let t=phase+time*(.062-i*.008),u=Math.cos(t)*a,v=Math.sin(t)*b,s=radius*R*(1+Math.sin(t)*.24)
 ctx.save();ctx.translate(u,v);ctx.rotate(Math.atan2(v,u));glow(ctx,-s*.8,0,s*1.8,'#ffac4e55');ctx.drawImage(spheres[i],-s,-s,2*s,2*s);ctx.restore()
 for(let j=0;j<3;j++){
 let p=t+1.3+j*1.63+time*.039,X=a*Math.cos(p),Y=b*Math.sin(p)
 glow(ctx,X,Y,17,'#ffaf36bd');disk(ctx,X,Y,2.4,'#ffedbf')
 }
 ctx.restore()
 })
}
function loop(now){if(paused)return;if(now-last>32){time+=Math.min(.06,(now-last)/1000);last=now;mx+=(px-mx)*.09;my+=(py-my)*.09;draw()}requestAnimationFrame(loop)}
function state(){document.body.classList.toggle('paused',paused);$('#pause').textContent=paused?'▶':'Ⅱ';$('#pause').setAttribute('aria-label',paused?'Retomar animação':'Pausar animação');$('.base label').textContent=paused?'ÓRBITA PAUSADA':'ÓRBITA ATIVA';if(!paused)requestAnimationFrame(loop)}
$('#pause').onclick=()=>{paused=!paused;state()};addEventListener('resize',resize);addEventListener('pointermove',e=>{px=e.clientX/innerWidth*2-1;py=e.clientY/innerHeight*2-1});resize();state()
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',$('nav').classList.toggle('open'))
$('nav').onclick=()=>{$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false')}
let examples=[['O que significa “disco cheio”?','O espaço de armazenamento acabou. Confira o tamanho dos arquivos na pasta Downloads antes de decidir o que remover.'],['Abre a calculadora','Permitir abrir a calculadora desta vez? A GL AI aguarda sua autorização antes de executar a ação.'],['Preciso focar por 25 minutos','Abra Foco e lembretes, escolha 25 minutos e clique em Agendar. Deixe a GL AI aberta para receber o aviso.']]
document.querySelectorAll('.choices button').forEach((button,i)=>button.onclick=()=>{
 $('.choices .on')?.classList.remove('on');button.classList.add('on')
 const [q,a]=examples[i];$('#chat').innerHTML='<div>'+q+'</div><p><span style="color:#ffce69">✦ GL AI</span><br>'+a+'</p>'
});$('.choices button').click();$('#play').onclick=()=>{$('#live').scrollIntoView();$('.choices button').click()}
