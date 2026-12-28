"use client";
import {Calculator,Columns2,BookOpen,Layers3,ShieldCheck,Target} from "lucide-react";
import {useEffect} from "react";
import {track} from "@/lib/channel";
export function Header({active,onTab}:{active:string,onTab?:(tab:string)=>void}){
 useEffect(()=>{if(active!=="privacy")track(active)},[active]);
 return <header className="header"><div className="wrap mast">
   <a href="#calculator" className="brand" aria-label="DeskSplit home"><img src="ICON_DATA" alt="" width="36" height="36"/>DeskSplit</a>
   <nav aria-label="Main navigation">{[["calculator","Calculator",Calculator,"#calculator"],["compare","Compare",Columns2,"#compare"],["goal","Goals",Target,"#goal"],["guide","Guide",BookOpen,"#guide"]].map(([id,label,Icon,href])=>
   <a key={String(id)} aria-current={id===active?"page":undefined} href={String(href)} onClick={e=>{if(onTab&&(id==="calculator"||id==="compare")&&!e.ctrlKey&&!e.metaKey){e.preventDefault();onTab(String(id))}}}><Icon size={18}/>{String(label)}</a>)}</nav>
   <a className="btn kitbtn" href="https://desksplit.dapperspice4097.chatgpt.site/agency?src=referral"><Layers3 size={18}/> Agency Kit</a>
   </div></header>
}
export function Footer(){return <footer className="wrap"><span><ShieldCheck size={18}/>Offline edition · No tracking</span><div><a href="#goal">Goal planner</a><a href="#guide">Calculation guide</a><a href="https://desksplit.dapperspice4097.chatgpt.site/agency?src=referral">Agency Kit</a><a href="#privacy">Privacy</a></div></footer>}
export function Waves(){return <svg aria-hidden="true" className="waves" viewBox="0 0 520 190" preserveAspectRatio="none">{Array.from({length:35},(_,i)=><path key={i} d={`M ${100+i*3} 220 C ${270+i*4} ${220-i*6}, ${310+i*2} ${-45+i*8}, 560 ${-30+i*4}`} fill="none" stroke="white" strokeWidth="1"/>)}</svg>}
