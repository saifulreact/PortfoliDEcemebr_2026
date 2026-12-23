import { useState, useEffect } from "react";
import { ME } from "./data";
import logo from "./public/logo.png"
function Typer(){
 const [s,set]=useState({w:0,n:0,del:false});
 useEffect(()=>{const word=ME.roles[s.w];
  const id=setTimeout(()=>{
   if(!s.del&&s.n===word.length)set({...s,del:true});
   else if(s.del&&s.n===0)set({w:(s.w+1)%ME.roles.length,n:0,del:false});
   else set({...s,n:s.n+(s.del?-1:1)});
  },!s.del&&s.n===word.length?1400:s.del?40:80);
  return()=>clearTimeout(id)},[s]);
 return <span className="grad ink">{ME.roles[s.w].slice(0,s.n)}|</span>;
}
const Section=({id,title,children})=><section id={id} className="max-w-6xl mx-auto px-5 py-16 md:py-24"><h2 className="text-3xl md:text-5xl font-extrabold mb-10">{title}</h2>{children}</section>;
const Btn="inline-block grad text-white font-semibold rounded-full px-7 py-3 shadow-lg shadow-fuchsia-500/30 hover:scale-105 transition";

export default function App(){
 const [light,setLight]=useState(false),[menu,setMenu]=useState(false),[filter,setFilter]=useState("All"),[open,setOpen]=useState(null),[msg,setMsg]=useState({name:"",text:""}),[copied,setCopied]=useState(false);
 useEffect(()=>{document.documentElement.classList.toggle("light",light)},[light]);
 useEffect(()=>{const esc=e=>e.key==="Escape"&&setOpen(null);addEventListener("keydown",esc);return()=>removeEventListener("keydown",esc)},[]);
 const links=["about","skills","projects","journey","contact"];
 const list=ME.projects.filter(p=>filter==="All"||p.k===filter);
 const mail=`mailto:${ME.email}?subject=${encodeURIComponent("Hello from "+(msg.name||"a visitor"))}&body=${encodeURIComponent(msg.text)}`;
 const field="w-full card rounded-2xl px-4 py-3 outline-none focus:ring-2 ring-pink-400";
 return <>
  <div className="blob bg-pink-500 -top-20 -left-20"/><div className="blob bg-cyan-400 top-1/3 -right-32"/><div className="blob bg-violet-600 -bottom-32 left-1/4"/>
  <header className="sticky z-20 px-3" style={{top:"env(safe-area-inset-top,0px)"}}>
   <nav className="card max-w-6xl mx-auto mt-3 rounded-3xl px-5 py-3">
    <div className="flex items-center justify-between">
     <a href="#home" className="font-extrabold text-xl grad ink">{ME.name}</a>
     <div className="hidden md:flex gap-7 capitalize">{links.map(l=><a key={l} href={"#"+l} className="hover:text-pink-400">{l}</a>)}</div>
     <div className="flex gap-3">
      <button aria-label="Switch theme" onClick={()=>setLight(!light)}>{light?"🌙":"☀️"}</button>
      <button aria-label="Menu" className="md:hidden text-2xl" onClick={()=>setMenu(!menu)}>{menu?"✕":"☰"}</button>
     </div>
    </div>
    {menu&&<div className="md:hidden grid gap-3 pt-4 capitalize">{links.map(l=><a key={l} href={"#"+l} onClick={()=>setMenu(false)}>{l}</a>)}</div>}
   </nav>
  </header>

  <main>
   <div id="home" className="max-w-6xl mx-auto px-5 py-20 md:py-32 grid md:grid-cols-[1.4fr_1fr] gap-12 items-center">
    <div>
     <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">Hi, I’m {ME.name}.<br/>I’m a <br className="sm:hidden"/><Typer/></h1>
     <p className="mt-6 text-lg opacity-80 max-w-xl">{ME.about}</p>
     <div className="mt-9 flex flex-wrap gap-4"><a href="#projects" className={Btn}>See my work</a><a href="#contact" className="card rounded-full px-7 py-3 font-semibold hover:scale-105 transition">Contact me</a></div>
    </div>
    <div className="rounded-xl">
     <div className="w-full h-full rounded-md "><img className=" rounded-md bg-transparent" src={logo}></img></div>
    </div>
   </div>

   <Section id="about" title="About me">
    <div className="grid sm:grid-cols-3 gap-5">{ME.stats.map(([n,l])=><div key={l} className="card rounded-3xl p-8"><div className="text-5xl font-extrabold grad ink">{n}</div><p className="mt-2 opacity-75">{l}</p></div>)}</div>
   </Section>

   <Section id="skills" title="Skills">
    <div className="grid md:grid-cols-2 gap-x-12 gap-y-6">{ME.skills.map(([n,v])=><div key={n}><div className="flex justify-between mb-2 font-semibold"><span>{n}</span><span>{v}%</span></div><div className="card h-3 rounded-full overflow-hidden"><div className="grad h-full rounded-full" style={{width:v+"%"}}/></div></div>)}</div>
   </Section>

   <Section id="projects" title="Projects">
    <div className="flex flex-wrap gap-3 mb-8">{["All","Web","App","Design"].map(f=><button key={f} onClick={()=>setFilter(f)} className={"rounded-full px-5 py-2 "+(filter===f?"grad text-white":"card")}>{f}</button>)}</div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{list.map(p=><button key={p.t} onClick={()=>setOpen(p)} className="card rounded-3xl overflow-hidden text-left group hover:-translate-y-2 hover:shadow-2xl hover:shadow-pink-500/20 transition">
     <div className={"h-44 grid place-items-center text-7xl bg-gradient-to-br "+p.c}><span className="group-hover:scale-125 transition">{p.i}</span></div>
     <div className="p-5"><h3 className="text-2xl font-extrabold">{p.t}</h3><p className="mt-2 opacity-75">{p.d}</p></div></button>)}</div>
   </Section>

   <Section id="journey" title="My journey">
    <ol className="border-l-4 border-violet-500 space-y-8 pl-6">{ME.timeline.map(([y,t,d])=><li key={t} className="card rounded-2xl p-6 relative"><span className="grad absolute -left-[36px] top-7 w-5 h-5 rounded-full"/><span className="text-pink-400 font-semibold">{y}</span><h3 className="text-xl font-extrabold">{t}</h3><p className="opacity-75">{d}</p></li>)}</ol>
   </Section>

   <Section id="contact" title="Let’s work together">
    <div className="card rounded-[2rem] p-6 md:p-10 grid gap-4 max-w-2xl">
     <input className={field} placeholder="Your name" value={msg.name} onChange={e=>setMsg({...msg,name:e.target.value})}/>
     <textarea className={field} rows="5" placeholder="Your message" value={msg.text} onChange={e=>setMsg({...msg,text:e.target.value})}/>
     <div className="flex flex-wrap gap-4 items-center"><a className={Btn} href={mail} target="_blank" rel="noopener">Open email draft</a>
     <button className="underline" onClick={()=>navigator.clipboard?.writeText(ME.email).then(()=>setCopied(true)).catch(()=>{})}>{copied?"Email copied":"Copy "+ME.email}</button></div>
     <button className="p-3 border-rose-400 border-solid rounded-md">Submit</button>
    </div>
   </Section>
  </main>
  <footer className="text-center py-8 opacity-60">© {new Date().getFullYear()} {ME.name}</footer>

  {open&&<div className="fixed inset-0 z-30 bg-black/70 grid place-items-center p-5" onClick={()=>setOpen(null)}>
   <div role="dialog" aria-modal="true" className="rounded-3xl overflow-hidden max-w-md w-full" style={{background:"var(--bg)"}} onClick={e=>e.stopPropagation()}>
    <div className={"h-40 grid place-items-center text-7xl bg-gradient-to-br "+open.c}>{open.i}</div>
    <div className="p-6"><h3 className="text-3xl font-extrabold">{open.t}</h3><p className="my-3">{open.d}</p><p className="opacity-70 mb-5">Built with {open.s}</p><button autoFocus className={Btn} onClick={()=>setOpen(null)}>Close</button></div>
   </div></div>}
 </>;
}
