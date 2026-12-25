// @ts-nocheck
// The NICE squares on the home page.
const calm = matchMedia('(prefers-reduced-motion: reduce)'), $ = (i) => document.getElementById(i);
// NICE: counts from the project's own reconciliation
const kinds=[];[[1156,0],[171,1],[30,2],[174,3]].forEach(([n,k])=>{for(let i=0;i<n;i++)kinds.push(k)});
const V=[['Count every decision',[]],['Skip drugs nobody applied for',[3]],['Count the way NICE does',[2,3]]];
const cv=$('dots'),size=kinds.map(()=>1);let v=0,raf=0,shown=75.5;
const paint=()=>{const w=cv.clientWidth;if(!w)return;const r=Math.min(devicePixelRatio||1,2),cols=w>700?68:38,rows=Math.ceil(kinds.length/cols),s=w/cols,H=Math.round(rows*s);
 if(cv.width!==Math.round(w*r)||cv.height!==Math.round(H*r)){cv.style.height=H+'px';cv.width=Math.round(w*r);cv.height=Math.round(H*r)}
 const c=cv.getContext('2d');c.setTransform(r,0,0,r,0,0);c.clearRect(0,0,w,H);
 kinds.forEach((k,i)=>{const d=s*.8*size[i],x=(i%cols+.5)*s-d/2,y=(Math.floor(i/cols)+.5)*s-d/2;c.fillStyle=k?'#c9431c':'#141413';c.fillRect(x,y,d,d)})};
const go=n=>{v=n;[...$('sw').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===n));const out=V[n][1],keep=kinds.filter(k=>!out.includes(k)).length,to=1156/keep*100,from=shown,a=size.slice(),t0=performance.now();
 $('key').innerHTML=`1,156 yes out of ${keep.toLocaleString('en-GB')}. <b>Orange</b> wasn’t a yes.`;
 const step=t=>{const p=calm.matches?1:Math.min(1,(t-t0)/600),e=1-(1-p)**3;kinds.forEach((k,i)=>size[i]=a[i]+((out.includes(k)?.2:1)-a[i])*e);shown=from+(to-from)*e;$('pct').textContent=shown.toFixed(1)+'%';paint();if(p<1)raf=requestAnimationFrame(step)};cancelAnimationFrame(raf);raf=requestAnimationFrame(step)};
$('sw').innerHTML=V.map((x,i)=>`<button type="button" class="opt" id="s${i}"><span>${x[0]}</span><span>${(1156/kinds.filter(k=>!x[1].includes(k)).length*100).toFixed(1)}%</span></button>`).join('');
[...$('sw').children].forEach((b,i)=>b.onclick=()=>go(i));go(0);const ro=new ResizeObserver(paint);ro.observe(cv);
// the squares fill in each time the chart comes back after leaving the screen completely
let live=false;const fill=()=>{cancelAnimationFrame(raf);const out=V[v][1],to=1156/kinds.filter(k=>!out.includes(k)).length*100,t0=performance.now(),N=kinds.length;const step=t=>{const e=t-t0;kinds.forEach((k,i)=>{const q=Math.max(0,Math.min(1,(e-i/N*650)/350));size[i]=(out.includes(k)?.2:1)*(1-(1-q)**3)});const q=Math.min(1,e/1000);shown=to*(1-(1-q)**3);$('pct').textContent=shown.toFixed(1)+'%';paint();if(q<1)raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)};
if(!calm.matches){const io=new IntersectionObserver(es=>{const e=es[es.length-1];if(!e.isIntersecting){live=false;cancelAnimationFrame(raf);size.fill(0);paint()}else if(!live&&e.intersectionRatio>=.12){live=true;fill()}},{threshold:[0,.12]});io.observe(cv)}
