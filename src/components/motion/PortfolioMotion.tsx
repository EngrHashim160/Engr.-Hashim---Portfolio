"use client";
import { useEffect, useState, type ReactNode, type PointerEvent } from "react";
import { usePathname } from "next/navigation";
import { MotionConfig, motion, useMotionValue, useReducedMotion, useScroll, useSpring } from "motion/react";
import styles from "./PortfolioMotion.module.scss";

export function PortfolioMotion({ children }: { children: ReactNode }) {
 return <MotionConfig reducedMotion="user"><Atmosphere />{children}</MotionConfig>;
}
function Atmosphere() {
 const reduced=useReducedMotion();
 const { scrollYProgress }=useScroll();
 const progress=useSpring(scrollYProgress,{stiffness:110,damping:30,restDelta:0.001});
 return <><motion.div aria-hidden="true" className={styles.progress} style={{scaleX:reduced?scrollYProgress:progress}} /><div aria-hidden="true" className={styles.atmosphere}><div className={styles.mesh} /><div className={styles.lightOne} /><div className={styles.lightTwo} /></div></>;
}
export function PageEntrance({ children }: { children: ReactNode }) {
 const pathname=usePathname();const reduced=useReducedMotion();
 return <motion.div key={pathname} className={styles.pageEntrance} initial={false} animate={reduced?{opacity:1}:{opacity:[0.45,1],y:[10,0]}} transition={{duration:0.5,ease:[0.22,1,0.36,1]}}>{children}</motion.div>;
}
export function Reveal({ children, className, delay=0, as="div", id }: { children: ReactNode; className?:string; delay?:number; as?:"div"|"section"; id?:string }) {
 const reduced=useReducedMotion();const Element=as==="section"?motion.section:motion.div;
 return <Element id={id} data-reveal="true" className={className} initial={false} whileInView={reduced?{opacity:1,y:0}:{opacity:[0,1],y:[28,0]}} viewport={{once:true,amount:0.12}} transition={{duration:0.7,delay:reduced?0:delay,ease:[0.22,1,0.36,1]}}>{children}</Element>;
}
export function InteractiveCard({ children, className, delay=0 }: {children:ReactNode;className?:string;delay?:number}) {
 const reduced=useReducedMotion();const rx=useMotionValue(0),ry=useMotionValue(0);const rotateX=useSpring(rx,{stiffness:190,damping:25});const rotateY=useSpring(ry,{stiffness:190,damping:25});
 function move(e:PointerEvent<HTMLElement>) {if(reduced||e.pointerType!=="mouse")return;const box=e.currentTarget.getBoundingClientRect();rx.set(((e.clientY-box.top)/box.height-.5)*-4);ry.set(((e.clientX-box.left)/box.width-.5)*4);}
 return <motion.article data-interactive-card="true" className={className} layout="position" initial={false} whileInView={reduced?{opacity:1}:{opacity:[0,1],y:[20,0]}} viewport={{once:true,amount:0.08}} exit={reduced?{opacity:0}:{opacity:0,scale:0.97}} whileHover={reduced?undefined:{y:-6}} onPointerMove={move} onPointerLeave={()=>{rx.set(0);ry.set(0);}} style={{rotateX:reduced?0:rotateX,rotateY:reduced?0:rotateY,transformPerspective:1100}} transition={{duration:reduced?0:0.35,delay:reduced?0:delay,ease:[0.22,1,0.36,1]}}>{children}</motion.article>;
}
export function HeroHeading() {
 const reduced=useReducedMotion();return <h1 id="hero-title" className={styles.heroHeading}>{["BIG IDEAS.","BUILT RIGHT."].map((line,i)=><span key={line} className={styles.lineMask}><motion.span initial={false} animate={reduced?{y:0}:{y:["110%","0%"]}} transition={{duration:0.85,delay:reduced?0:i*0.12,ease:[0.22,1,0.36,1]}}>{line}</motion.span></span>)}</h1>;
}
export function SpecialtyCycle() {
 const reduced=useReducedMotion();const [index,setIndex]=useState(0);const values=["AI AGENTS & RAG","FULL STACK APPLICATIONS","CONNECTED BUSINESS WORKFLOWS","API & CLOUD ENGINEERING"];
 useEffect(()=>{if(reduced)return;const timer=setInterval(()=>setIndex(v=>(v+1)%values.length),4200);return()=>clearInterval(timer);},[reduced]);
 return <div className={styles.specialty} aria-label="AI, full stack, automation, and cloud development"><span className={styles.statusDot}/><motion.span key={index} aria-hidden="true" initial={false} animate={reduced?{opacity:1}:{opacity:[0,1],y:[8,0]}} transition={{duration:0.45}}>{values[index]}</motion.span></div>;
}
export function TechMarquee() {
 const tech=["OpenAI","Python","Next.js","n8n","Make","PostgreSQL","Docker","AWS","LangGraph","FastAPI"];
 return <div className={styles.marquee} aria-label={"Core technologies: "+tech.join(", ")}><span className={styles.marqueeLabel}>THE TOOLKIT</span><div className={styles.marqueeWindow}><div className={styles.marqueeTrack} aria-hidden="true">{[0,1].map(copy=><div key={copy} className={styles.marqueeSet}>{tech.map((t,i)=><span key={t}><i>{String(i+1).padStart(2,"0")}</i>{t}<b>+</b></span>)}</div>)}</div></div></div>;
}
