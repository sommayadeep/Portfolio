'use client'
import {useEffect,useRef,useState} from 'react'
import {ArrowLeft,ArrowRight,ExternalLink} from 'lucide-react'
import type {Project} from '../../lib/studies'
import RepositoryCard from './RepositoryCard'
export default function AllProjectsSlider({projects,updatedAt,failed}:{projects:Project[];updatedAt?:string;failed?:boolean}){
 const track=useRef<HTMLDivElement>(null),[index,setIndex]=useState(0),[visible,setVisible]=useState(4)
 useEffect(()=>{const update=()=>setVisible(innerWidth<680?1:innerWidth<1024?2:innerWidth<1280?3:4);update();addEventListener('resize',update);return()=>removeEventListener('resize',update)},[])
 const max=Math.max(0,projects.length-visible),move=(direction:number)=>{const next=Math.min(max,Math.max(0,index+direction));track.current?.scrollTo({left:(track.current.clientWidth/visible)*next,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});setIndex(next)}
 return <section id="all-projects" className="all-projects" aria-labelledby="all-projects-title"><div className="heading"><div><h2 id="all-projects-title">Explore my projects</h2><p>{projects.length} eligible public repositories{updatedAt&&<> · synced {new Date(updatedAt).toLocaleString(undefined,{dateStyle:'medium',timeStyle:'short'})}</>}{failed&&' · showing saved data'}</p></div><div className="slider-actions"><a className="button" href="/projects">View all projects ↗</a><button aria-label="Previous projects" disabled={index===0} onClick={()=>move(-1)}><ArrowLeft size={17}/></button><button aria-label="Next projects" disabled={index===max} onClick={()=>move(1)}><ArrowRight size={17}/></button></div></div><div className="slider-viewport" ref={track} role="region" aria-label="All GitHub projects" tabIndex={0} onKeyDown={e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)}}>{projects.map(p=><div className="slider-item" key={p.repo}><RepositoryCard project={p}/></div>)}</div><div className="slider-progress" role="status" aria-live="polite">Showing {Math.min(index+1,projects.length)}–{Math.min(index+visible,projects.length)} of {projects.length}</div></section>
}
