import React,{useState,useRef,useEffect,useId} from 'react';
import {motion,MotionConfig} from 'framer-motion';
const calm=matchMedia('(prefers-reduced-motion: reduce)');
// one recording at a time: a list with a gliding block, the clip beside it, and an orange line that is the clip's own progress
export function Reel({items,ratio,name}){
 const [at,set]=useState(0),[up,setUp]=useState(0),[run,setRun]=useState(!calm.matches),[seen,setSeen]=useState(false);
 const box=useRef(null),vs=useRef({}),bar=useRef(null),list=useRef(null),id=useId();
 useEffect(()=>{const io=new IntersectionObserver(es=>setSeen(es[es.length-1].intersectionRatio>=.35),{threshold:[0,.35]});io.observe(box.current);return()=>io.disconnect()},[]);
 useEffect(()=>{Object.entries(vs.current).forEach(([k,v])=>{if(!v)return;if(+k===at&&run&&seen){const p=v.play();p&&p.catch(()=>{})}else v.pause()})},[at,run,seen,up]);
 useEffect(()=>{let r;const f=()=>{const v=vs.current[at];if(v&&bar.current)bar.current.style.transform=`scaleX(${v.duration?v.currentTime/v.duration:0})`;r=requestAnimationFrame(f)};f();return()=>cancelAnimationFrame(r)},[at]);
 useEffect(()=>{const l=list.current,b=l.children[at];if(l.scrollWidth>l.clientWidth)l.scrollTo({left:b.offsetLeft-20,behavior:calm.matches?'auto':'smooth'})},[at]);
 const go=(i,by)=>{const v=vs.current[i];if(v)v.currentTime=0;if(by)setRun(true);if(i===at&&v)v.play().catch(()=>{});set(i)};
 const full=()=>{const v=vs.current[at];(v.requestFullscreen||v.webkitRequestFullscreen||v.webkitEnterFullscreen||(()=>{})).call(v)};
 const near=[at,up,(at+1)%items.length];
 return <MotionConfig reducedMotion="user"><div className="reel">
  <div className="scr" ref={box} style={{aspectRatio:ratio}}>{items.map((x,i)=>near.includes(i)&&seen||i===at?<video key={x.src} ref={e=>{vs.current[i]=e}} src={x.src} poster={x.src.replace('.mp4','.jpg')} muted playsInline preload={i===at?'auto':'metadata'} style={{zIndex:i===at?2:i===up?1:0}} aria-label={`${name}, ${x.t}. ${x.c}`} aria-hidden={i!==at} onPlaying={()=>i===at&&setUp(i)} onEnded={()=>go((at+1)%items.length)} onClick={()=>setRun(r=>!r)}/>:null)}</div>
  <div className="lst" ref={list} role="group" aria-label={name+' sections'}>{items.map((x,i)=><button type="button" key={x.t} aria-pressed={i===at} onClick={()=>go(i,1)}>{i===at&&<motion.span className="gl" layoutId={id} transition={{type:'spring',stiffness:520,damping:44,mass:.8}}/>}<span>{x.t}</span>{i===at&&<i ref={bar}/>}</button>)}</div>
  <div className="cpt"><p className="mid" aria-live="polite">{items[at].c}</p><div><button type="button" className="btn" onClick={()=>setRun(r=>!r)}>{run?'Pause':'Play'}</button><button type="button" className="btn" onClick={full}>Full screen</button></div></div>
 </div></MotionConfig>}
