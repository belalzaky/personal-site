import React,{useState,useRef,useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import {Big} from './project.jsx';
import {Reel} from './builds.jsx';
import {motion,AnimatePresence,MotionConfig} from 'framer-motion';
const DATA=window.WORK||{},P=DATA.p;
const noop=()=>{};// onUpdate keeps Motion off the browser animation path, which can flash the old value on its last frame
const EASE=[.2,.75,.15,1],INK='#141413',NEG='#c9431c',MID='#a3a49f';
const grow=i=>({initial:{scaleX:0},animate:{scaleX:1},transition:{duration:.6,ease:EASE,delay:.12+i*.05},style:{originX:0}});
const Bar=({w,i=0,c=INK,hollow,left=0})=>{const g=grow(i);return <motion.i {...g} className={hollow?'no':''} style={{...g.style,left:left+'%',width:w+'%','--b':c}}/>};
const Row=({l,v,children})=><div><span>{l}</span><u>{children}</u><b>{v}</b></div>;
const Chart=({long,children})=><div className={long?'long':''}><div className="ch">{children}</div></div>;
const Cols=({v,color=()=>INK})=>{const m=Math.max(...v);return <div className="cols">{v.map((x,i)=><motion.i key={i} initial={{scaleY:0}} animate={{scaleY:1}} transition={{duration:.55,ease:EASE,delay:.1+i*.025}} style={{height:x/m*100+'%',background:color(i),originY:1}}/>)}</div>};
const X=q=>(q-1)/1.6*100;
const step=a=>a.map(([t,s],i)=>{const x=t/50*400,y=(1-s)*118;return i?`H${x}V${y}`:`M${x} ${y}`}).join('');
const Line=({d,c,k})=><motion.path onUpdate={noop} d={step(d)} fill="none" stroke={c} strokeWidth="3" vectorEffect="non-scaling-stroke" initial={{clipPath:'inset(-10px 100% -10px 0)'}} animate={{clipPath:'inset(-10px 0% -10px 0)'}} transition={{duration:.9,ease:EASE,delay:.12+k*.1}}/>;
const Pop=({i,...p})=><motion.i onUpdate={noop} initial={{opacity:0}} animate={{opacity:p.o??1}} transition={{duration:.35,delay:.2+i*.09}} className={p.c} style={p.s}/>;
const FIG=[
()=><Chart long>{[['Every decision',75.5],['If they applied',85.2],['NICE’s way',87.1]].map(([l,q],i)=><Row key={l} l={l} v={q+'%'}><i style={{left:0,width:'100%','--b':NEG}}/><Bar w={q} i={i}/></Row>)}</Chart>,
()=><Chart><Row l="The truth" v="2.20"><i className="tr" style={{left:X(2.2)+'%'}}/></Row>{[['Everyone',1.19,1.05,1.35,1],['Similar patients',2.05,1.85,2.28],['Same person',2.14,1.86,2.47]].map(([l,q,a,z,b],i)=><Row key={l} l={l} v={q.toFixed(2)}><i className="tr" style={{left:X(2.2)+'%'}}/><Pop i={i} o={b?.4:.24} s={{left:X(a)+'%',width:X(z)-X(a)+'%','--b':b?NEG:INK}}/><Pop i={i} c="p" s={{left:X(q)+'%','--b':b?NEG:INK}}/></Row>)}</Chart>,
()=><Chart><Row l="First version" v="52%"><Bar w={52}/></Row><Row l="Thrown away" v="80%"><Bar w={80} i={1} hollow/></Row><Row l="Kept" v="54%"><Bar w={54} i={2}/></Row></Chart>,
()=><Chart>{[['Medical AI',.83],['Keywords',.79],['General AI',.73],['Chatbot AI',.71]].map(([l,q],i)=><Row key={l} l={l} v={q}><Bar w={q*100} i={i} c={i?MID:INK}/></Row>)}</Chart>,
()=><><Cols v={[2490,2585,3866,4462,3482,5655,7676,52972,151982,109911]} color={i=>i===8?NEG:INK}/><div className="ax"><span>2013</span><span>151,982 in 2021</span><span>2022</span></div></>,
()=><><div className="kl"><span className="o"><b/>With diabetes</span><span><b/>Without</span></div><svg className="km" viewBox="0 0 400 118" preserveAspectRatio="none" aria-hidden="true"><Line d={DATA.n} c={INK} k={0}/><Line d={DATA.d} c={NEG} k={1}/><line x1="0" x2="400" y1="118" y2="118" stroke="#a9aaa5" vectorEffect="non-scaling-stroke"/></svg><div className="ax"><span>0 years</span><span>50 years</span></div></>,
()=><Chart long><Row l="By chance" v="1"><Bar w={20} c={MID}/></Row><Row l="Warfarin, bleeding" v="≈5"><Bar w={100} i={1}/></Row></Chart>,
()=><div className="tri">{[[[0,2999,0,0,0,0,0,0,0,0,0],'The first 3,000',NEG],[Array(11).fill(300),'300 from each year',NEG],[[773984,875089,1187780,1186065,1251778,1428119,1434195,1455117,1566148,1523664,1368572],'Every report',INK]].map(([v,l,c])=><div key={l}><Cols v={v} color={()=>c}/><p>{l}</p></div>)}</div>,
()=><div className="two"><div><span>Has high blood pressure</span><Cols v={DATA.b1}/></div><div><span>Doesn’t</span><Cols v={DATA.b0} color={()=>'#8b8c87'}/></div></div>,
()=><Chart long>{[['Paracetamol',131],['Hydrochlorothiazide',121],['Atenolol, chlortalidone',96],['Naproxen',75]].map(([l,q],i)=><Row key={l} l={l} v={q}><Bar w={q/131*100} i={i} c={i===0||i===3?NEG:INK}/></Row>)}</Chart>];
const Roll=({t,dir})=><div className="word num" aria-label={t}>{[...t].map((c,i)=><span key={i} aria-hidden="true" className="rl"><motion.span initial={{y:dir*110+'%'}} animate={{y:0}} transition={{duration:.5,ease:EASE,delay:.04+i*.035}}>{c}</motion.span></span>)}</div>;
const Card=({i,dir})=>{const p=P[i],F=FIG[i];return <><Roll t={p.num} dir={dir}/><div className="fig"><F/></div><p className="cap">{p.cap}</p><p>{p.text}</p><p className="tools">{p.tools}</p><p className="ln2"><a className="btn" href={'/projects/'+p.slug}>Read the project</a><a className="btn out" href={'https://github.com/belalzaky/'+p.repo} target="_blank" rel="noopener">Code</a></p></>};
const slide={in:d=>({y:d*100+'%'}),on:{y:0},out:d=>({y:d*-35+'%',opacity:0})};
const mq=matchMedia('(max-width:760px)');
function Work(){
 const [[cur,dir],set]=useState([0,1]),[ph,setPh]=useState(mq.matches),t=useRef(0);
 useEffect(()=>{const f=()=>setPh(mq.matches);mq.addEventListener('change',f);return()=>mq.removeEventListener('change',f)},[]);
 const go=n=>set(([c,d])=>c===n?[c,d]:[n,n>c?1:-1]);
 const soon=n=>{clearTimeout(t.current);t.current=setTimeout(()=>go(n),45)};
 return <MotionConfig reducedMotion="user"><ol onPointerLeave={()=>clearTimeout(t.current)}>{P.map((p,i)=>{const on=cur===i;return <li key={p.slug}>
  <a className="it" id={p.slug} data-i={i} data-on={on||undefined} href={'/projects/'+p.slug} aria-expanded={ph?on:undefined}
   onPointerEnter={e=>{if(!ph&&e.pointerType==='mouse')soon(i)}} onFocus={()=>{if(!ph)go(i)}}
   onClick={e=>{if(ph){e.preventDefault();set([on?-1:i,1])}else if(!on){e.preventDefault();go(i)}}}>
   {on&&!ph&&<motion.span className="hl" layoutId="hl" transition={{type:'spring',stiffness:520,damping:44,mass:.8}}/>}
   <motion.span className="nm" animate={{x:on&&!ph?16:0}} transition={{duration:.35,ease:EASE}}>{p.name}</motion.span>
   <motion.span className="su" animate={{x:on&&!ph?-16:0}} transition={{duration:.35,ease:EASE}}>{p.area}</motion.span></a>
  {ph&&<AnimatePresence initial={false}>{on&&<motion.div className="ph" initial={{height:0}} animate={{height:'auto'}} exit={{height:0}} transition={{duration:.4,ease:EASE}}><div className="pan"><Card i={i} dir={1}/></div></motion.div>}</AnimatePresence>}
 </li>})}</ol>
 {!ph&&<div id="side"><div className="stack"><AnimatePresence initial={false} custom={dir}><motion.div onUpdate={noop} className="pan" key={Math.max(cur,0)} custom={dir} variants={slide} initial="in" animate="on" exit="out" transition={{duration:.5,ease:EASE}}><Card i={Math.max(cur,0)} dir={dir}/></motion.div></AnimatePresence></div></div>}
 </MotionConfig>}

// menu: one underline that glides between items
function Menu({items}){const [h,set]=useState(-1),cur=items.findIndex(x=>x.cur),at=h<0?cur:h;
 return <MotionConfig reducedMotion="user">{items.map((x,i)=><a key={x.t} href={x.h} aria-current={x.cur?'page':undefined} onPointerEnter={e=>e.pointerType==='mouse'&&set(i)} onPointerLeave={()=>set(-1)} onFocus={()=>set(i)} onBlur={()=>set(-1)}>{x.t}<AnimatePresence>{at===i&&<motion.span onUpdate={noop} className="ul" layoutId="ul" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{type:'spring',stiffness:480,damping:40}}/>}</AnimatePresence></a>)}</MotionConfig>}
// opening: the word you point at steps forward, the rest step back
function Four({items}){const [h,set]=useState(-1);
 return <MotionConfig reducedMotion="user">{items.map((x,i)=><a key={x.t} href={x.h} onPointerEnter={e=>e.pointerType==='mouse'&&set(i)} onPointerLeave={()=>set(-1)} onFocus={e=>e.target.matches(':focus-visible')&&set(i)} onBlur={()=>set(-1)} style={{opacity:h<0||h===i?1:.38,transform:h===i?'translateX(18px)':'none',transition:'opacity .35s ease-out,transform .35s cubic-bezier(.2,.75,.15,1)'}}>{x.t}</a>)}</MotionConfig>}
// true once a third is showing; false again only when it has left the screen completely
const useReplay=r=>{const [v,set]=useState(false);useEffect(()=>{const io=new IntersectionObserver(es=>{const e=es[es.length-1];if(!e.isIntersecting)set(false);else if(e.intersectionRatio>=.3)set(true)},{threshold:[0,.3]});io.observe(r.current);return()=>io.disconnect()},[]);return v};
// project cards: number and chart play each time they come back into view
function Card3({x,f,dim,on}){const r=useRef(null),v=useReplay(r),F=FIG[f];
 return <a ref={r} href={x.h} onPointerEnter={e=>e.pointerType==='mouse'&&on(f)} style={{opacity:dim?.42:1,transition:'opacity .4s ease-out',willChange:'opacity'}}>
  <div className="lift">{v?<Roll t={x.n} dir={1}/>:<div className="word num" style={{visibility:'hidden'}}>{x.n}</div>}</div><div role="img" aria-label={x.l} style={{minHeight:164}}>{v&&<F/>}</div><div><h3 className="mid">{x.t}</h3><p>{x.p}</p></div></a>}
function Three({items}){const [h,set]=useState(-1);useEffect(()=>{const e=document.querySelector('.three'),f=()=>set(-1);e.addEventListener('pointerleave',f);return()=>e.removeEventListener('pointerleave',f)},[]);return <MotionConfig reducedMotion="user">{items.map((x,i)=><Card3 key={x.t} x={x} f={i+1} dim={h>0&&h!==i+1} on={set}/>)}</MotionConfig>}
// health and lifestyle: the one you point at opens a little wider
function Duo({items}){const [h,set]=useState(-1),[ph,setPh]=useState(mq.matches);
 useEffect(()=>{const f=()=>setPh(mq.matches);mq.addEventListener('change',f);return()=>mq.removeEventListener('change',f)},[]);
 const W=h<0?[5,7]:h?[4.7,7.3]:[5.8,6.2];
 return <MotionConfig reducedMotion="user"><section className="duoi">{items.map((x,i)=><motion.a key={x.t} id={x.id||undefined} href={x.h} {...(/^https/.test(x.h)?{target:'_blank',rel:'noopener'}:{})} initial={false} animate={{flexGrow:ph?1:W[i]}} transition={{duration:.7,ease:EASE}} onPointerEnter={e=>e.pointerType==='mouse'&&set(i)} onPointerLeave={()=>set(-1)}><img src={x.src} srcSet={x.set||undefined} sizes={x.sz||undefined} alt={x.alt} style={{objectPosition:x.pos||'50% 50%'}} loading="lazy"/><div><h2 className="word">{x.t}</h2><p><span>{x.p}</span><span className="btn inv">{x.c}</span></p></div></motion.a>)}</section></MotionConfig>}
const $q=(q,r=document)=>r.querySelector(q),all=(q,r)=>[...r.querySelectorAll(q)],mount=(el,C,items)=>{if(!el)return;const p=items(el);createRoot(el).render(<C items={p}/>)};
const link=a=>({t:a.textContent,h:a.getAttribute('href'),cur:a.getAttribute('aria-current')==='page'});
mount($q('#nav>div'),Menu,e=>all('a',e).map(link));
mount($q('.four'),Four,e=>all('a',e).map(link));
mount($q('.three'),Three,e=>all(':scope>a',e).map(a=>({h:a.getAttribute('href'),n:$q('.word',a).textContent,l:$q('.ch',a).getAttribute('aria-label'),t:$q('h3',a).textContent,p:$q('p',a).textContent})));
mount($q('.duo'),Duo,e=>{e.classList.add('rx');return all(':scope>a',e).map(a=>({id:a.id,h:a.getAttribute('href'),src:$q('img',a).getAttribute('src'),set:$q('img',a).getAttribute('srcset'),sz:$q('img',a).getAttribute('sizes'),alt:$q('img',a).alt,pos:$q('img',a).style.objectPosition,t:$q('h2',a).textContent,p:$q('p span',a).textContent,c:$q('.btn',a).textContent}))});
if(P)createRoot(document.getElementById('idx')).render(<Work/>);

const big=document.getElementById('big');if(big)createRoot(big).render(<Big slug={big.dataset.slug}/>);
const hg=document.getElementById('huge');if(hg)createRoot(hg).render(<MotionConfig reducedMotion="user"><Roll t={hg.textContent} dir={1}/></MotionConfig>);

document.querySelectorAll('[data-reel]').forEach(e=>{const r=window.REEL[e.dataset.reel];createRoot(e).render(<Reel {...r}/>)});

// about: the same gliding block as the Work list, with the detail opening under the role you press
function Roles({items}){const [cur,set]=useState(0);
 return <MotionConfig reducedMotion="user">{items.map((x,i)=>{const on=cur===i;return <div className="rr" key={x.t} data-on={on||undefined}>
  {on&&<motion.span className="gl2" layoutId="gl2" transition={{type:'spring',stiffness:420,damping:42}}/>}
  <h3><button type="button" id={'role'+i} aria-expanded={on} aria-controls={'rd'+i} onClick={()=>set(on?-1:i)}><motion.span animate={{x:on?16:0}} transition={{duration:.35,ease:EASE}}>{x.t}</motion.span><motion.span animate={{x:on?-16:0}} transition={{duration:.35,ease:EASE}}>{x.d}</motion.span></button></h3>
  <motion.div id={'rd'+i} className="rd" initial={false} animate={{height:on?'auto':0,visibility:on?'visible':'hidden'}} transition={{duration:.4,ease:EASE}}><p>{x.p}</p></motion.div></div>})}</MotionConfig>}
mount($q('#roles'),Roles,e=>all(':scope>div',e).map(d=>({t:$q('h3',d).textContent,d:$q('span',d).textContent,p:$q('p',d).textContent})));

// cv: the section you are reading is the black block, and it glides as you scroll
function Sections({items}){const [cur,set]=useState(0);
 useEffect(()=>{const el=items.map(x=>document.querySelector(x.h));let t=false;const f=()=>{t=false;let n=0;el.forEach((e,i)=>{if(e.getBoundingClientRect().top<innerHeight*.38)n=i});if(el[el.length-1].getBoundingClientRect().bottom<innerHeight*.9)n=el.length-1;set(n)};const g=()=>{if(!t){t=true;requestAnimationFrame(f)}};addEventListener('scroll',g,{passive:true});f();return()=>removeEventListener('scroll',g)},[]);
 return <MotionConfig reducedMotion="user">{items.map((x,i)=><a key={x.h} href={x.h} aria-current={cur===i?'true':undefined}>{cur===i&&<motion.span className="gl3" layoutId="gl3" transition={{type:'spring',stiffness:420,damping:42}}/>}<span>{x.t}</span></a>)}</MotionConfig>}
mount($q('#cvn'),Sections,e=>all('a',e).map(link));
