"use client";
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { ShowcaseProject } from "./ProjectExplorer";
import styles from "./WorkSpotlight.module.scss";
export function WorkSpotlight({ projects }: {projects: ShowcaseProject[]}) {
 const [index,setIndex]=useState(0);const reduced=useReducedMotion();const project=projects[index];
 if(!project)return null;
 const next=(direction:number)=>setIndex(i=>(i+direction+projects.length)%projects.length);
 return <section className={styles.spotlight} aria-label="Featured project spotlight">
 <div className={styles.heading}><div><span className={styles.kicker}>THE SPOTLIGHT</span><h2>Three ways to build smarter.</h2></div><div className={styles.controls}><span>{String(index+1).padStart(2,"0")} / {String(projects.length).padStart(2,"0")}</span><button onClick={()=>next(-1)} aria-label="Previous featured project">←</button><button onClick={()=>next(1)} aria-label="Next featured project">→</button></div></div>
 <div className={styles.stage}><div className={styles.visual}><AnimatePresence mode="sync" initial={false}><motion.div className={styles.imageLayer} key={project.slug} initial={reduced?false:{opacity:0,scale:1.025}} animate={{opacity:1,scale:1}} exit={{opacity:0}} transition={{duration:reduced?0:0.45}}>{project.image && <img src={project.image} alt={project.title + ": " + project.visualType.toLowerCase()} /> }</motion.div></AnimatePresence><span className={styles.visualLabel}>{project.image ? project.visualType : project.platform}</span></div><div className={styles.copy}><AnimatePresence mode="wait" initial={false}><motion.div key={project.slug} initial={reduced?false:{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:reduced?0:-8}} transition={{duration:reduced?0:0.22}}><div className={styles.platform}><span>{project.platform}</span><span>{project.category}</span></div><h3>{project.title}</h3><p>{project.summary}</p><div className={styles.tech}>{project.technologies}</div><Link href={"/work/"+project.slug} className={styles.caseStudy}>Inside the project <span>↗</span></Link></motion.div></AnimatePresence></div></div>
 <div className={styles.tabs} role="group" aria-label="Choose featured project">{projects.map((p,i)=><button key={p.slug} aria-pressed={i===index} onClick={()=>setIndex(i)} className={i===index?styles.selected:""}>{i===index&&<motion.span className={styles.selection} layoutId="spotlight-selection" transition={{type:"spring",stiffness:380,damping:35}}/>}<span className={styles.tabNumber}>{String(i+1).padStart(2,"0")}</span><span className={styles.tabCopy}><strong>{p.platform}</strong><span>{i===0?"Agent orchestration":i===1?"Real-time voice AI":"Business automation"}</span></span><span className={styles.tabArrow}>↗</span></button>)}</div>
 </section>;
}
