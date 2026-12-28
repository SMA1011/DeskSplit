"use client";
import {useEffect,useRef,useState} from "react";
import {RotateCcw,Target,Copy,Printer,Layers3,Info} from "lucide-react";
import {initial,plan,decode,encode,report,money,type Terms} from "@/lib/math";
import {track} from "@/lib/channel";
import {Editor,NumberBox} from "../editor";
import {Header,Footer,Waves} from "../shell";

const digits=(n:number)=>n.toLocaleString("en-US");
export default function Planner(){
 const [t,setT]=useState<Terms>(initial),[goal,setGoal]=useState("5000");
 const [notice,setNotice]=useState(""),[fallback,setFallback]=useState("");
 const edited=useRef(false);
 useEffect(()=>{
  if(location.hash.startsWith("#goal=")){
   const terms=decode(location.hash.slice(6));
   if(terms)setT(terms);else setNotice("Couldn’t read the deal. Showing an example.");
   history.replaceState(null,"","#goal");
  }
 },[]);
 function edit(){if(!edited.current){track("plan");edited.current=true}setNotice("");setFallback("")}
 const p=plan(t,goal),other=plan({...t,basis:t.basis==="net"?"gross":"net"},goal);
 const fmt=(n:number)=>money(n,t.currency);
 const otherName=t.basis==="net"?"full fee":"fee after the split";
 const summary=p.error?"":[
  "Monthly goal · "+fmt(p.target!)+" "+t.currency,
  digits(p.count!)+" placements × "+fmt(p.pay!)+" = "+fmt(p.total!)+" in commission",
  "Above target by "+fmt(p.total!-p.target!),"",report(t),"",
  "Assumes all placements pay in the same month under identical terms.",
  "DeskSplit · https://desksplit.dapperspice4097.chatgpt.site/goal?src=referral"
 ].join("\n");
 async function copy(){
  try{await navigator.clipboard.writeText(summary);track("copy");setNotice("Plan copied with the amounts shown here.")}
  catch{setFallback(summary)}
 }
 return <><Header active="goal"/>
 <main className="wrap main"><div className="intro row"><div><h1>Recruiter commission goal calculator</h1>
 <p>Set a monthly income target and see how many paid placements it takes.</p></div>
 <button className="btn reset" aria-label="Reset" onClick={()=>{setT(initial);setGoal("5000");setFallback("");setNotice("Example restored")}}><RotateCcw size={16}/><span>Reset</span></button></div>
 <div className="grid goals">
 <section className="card output" aria-label="Monthly target">
 <div className="targetline row"><h2><Target size={21}/>Monthly goal</h2>
 <NumberBox label="Monthly commission goal" prefix={fmt(0).replace(/[\d\s.,]/g,"")} value={goal} onChange={s=>{edit();setGoal(s)}}/></div>
 <div className="receipt" aria-live="polite"><Waves/>
 {p.error?<div className="error"><Info size={20}/>{p.error}</div>:<>
 <div className="paylabel">Placements needed</div><b className={p.count!>999999?"smallpay":""}>{digits(p.count!)}</b>
 <div className="subpay">{fmt(p.pay!)} each · {fmt(p.total!)} in total</div></>}</div>
 {!p.error&&<><div className="breakdown">
 <div className="row"><strong>{digits(p.count!-1)} {p.count===2?"placement":"placements"}</strong><span>{fmt(p.short!)} short</span></div>
 <div className="goalbar"><span style={{width:((p.target!-p.short!)/p.total!*100)+"%"}}/><span style={{width:p.pay!/p.total!*100+"%"}}/><i style={{left:p.target!/p.total!*100+"%"}}/></div>
 <div className="row"><strong>{digits(p.count!)} {p.count===1?"placement":"placements"}</strong><span>{p.total===p.target?"Goal met exactly":fmt(p.total!-p.target!)+" above goal"}</span></div>
 {!other.error&&<button className="flip" onClick={()=>{edit();setT({...t,basis:t.basis==="net"?"gross":"net"})}}>On the {otherName} you’d need {digits(other.count!)} {other.count===1?"placement":"placements"}. <span>Switch basis →</span></button>}
 </div><div className="actions"><button className="btn primary" onClick={copy}><Copy size={17}/>Copy plan</button><button className="btn" onClick={()=>{track("print");window.print()}}><Printer size={17}/>Print / PDF</button></div></>}
 {notice&&<p role="status" className="plannote">{notice}</p>}
 {fallback&&<div className="plannote"><textarea aria-label="Copy this plan manually" rows={6} readOnly value={fallback} onFocus={e=>e.target.select()}/></div>}
 </section>
 <Editor name="Placement details" t={t} change={patch=>{edit();setT({...t,...patch});if(patch.currency&&patch.currency!==t.currency)setNotice("Currency changed. Amounts are not converted.")}}/>
 </div>
 <div className="under"><span><Info size={16}/>Assumes identical placements paid in the same month, before taxes and costs.</span>
 <a className="textbtn" href={p.error?"#calculator":"#deal="+encode(t)}>See the fee breakdown →</a></div>
 <div className="promo"><div className="promoicon"><Layers3 size={24}/></div><div><h2>Which placements actually paid?</h2><p>Track paid and pending commissions by recruiter in the offline ledger.</p></div><a className="btn" href="https://desksplit.dapperspice4097.chatgpt.site/agency?src=referral">Try the sample ledger</a></div>
 <article className="howgoal"><h2>How to calculate your placement target</h2>
 <p>Divide your monthly commission goal by your commission per placement. Round up to the next whole placement if there’s a remainder. With a $5,000 goal and a $1,050 commission, four paid placements leave you $800 short. Five bring in $5,250.</p>
 <p>Count payouts due this month. If a fee is split into installments, use the portion payable this month as a flat fee. <a href="#guide">See how partner splits affect commission.</a></p></article>
 </main><Footer/><div className="printable"><h1>DeskSplit</h1><pre>{summary||p.error}</pre></div></>
}
