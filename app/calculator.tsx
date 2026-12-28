"use client";
import {useState,useEffect,useRef} from "react";
import {RotateCcw,Copy,Link2,Printer,Check,Columns2,Info,Layers3,ChartPie,X,CheckCircle2} from "lucide-react";
import {initial,alternate,splitLink,calc,encode,decode,report,num,money,type Terms} from "@/lib/math";
import {track} from "@/lib/channel";
import {Header,Footer,Waves} from "./shell";
import {Editor} from "./editor";
function Breakdown({t,compare=false}:{t:Terms,compare?:boolean}){
 const p=calc(t),fmt=(n:number)=>money(n,t.currency);
 const items:[string,number,string][]=[["Your commission",p.pay,"blue"],["Partner agency",p.partner,"teal"],["Agency remainder",p.agency,"lilac"]];
 return <><div className={"receipt"+(compare?" compact":"")} aria-live="polite" aria-atomic="true"><Waves/>
 {p.error?<div className="error"><Info size={22}/>{p.error}</div>:<><div className="paylabel">Your commission</div><b className={fmt(p.pay).length>12?"smallpay":""}>{fmt(p.pay)}</b>
 <div className="subpay">{num(t.commission)}% of {fmt(p.base)} {t.basis==="net"?"after partner split":"in total fees"}</div></>}</div>
 {!p.error&&<div className="breakdown">
 <div className="row"><h2><ChartPie size={20}/>Fee breakdown</h2><strong className="total">{fmt(p.fee)}</strong></div>
 <div className="bar" role="img" aria-label="Distribution of the placement fee">{items.map(([name,n,color])=>n>0?<span key={name} className={color} style={{flex:n}}/>:null)}</div>
 {items.map(([name,n,color])=><div className="row detail" key={name}><div><i className={color}/>{name} <span>{Math.round(n/p.fee*10000)/100}%</span></div><strong>{fmt(n)}</strong></div>)}
 </div>}</>
}
function Output({t,copy,print,share}:{t:Terms,copy:()=>void,print:()=>void,share:()=>void}){
 const error=!!calc(t).error;
 return <section className="card output" aria-label="Commission result"><Breakdown t={t}/><div className="actions">
 <button className="btn primary" disabled={error} onClick={copy}><Copy size={18}/>Copy summary</button>
 <button className="btn" disabled={error} onClick={print}><Printer size={18}/>Print / PDF</button>
 <button className="btn square" disabled={error} aria-label="Share calculation" title="Share calculation" onClick={share}><Link2 size={19}/></button>
 </div></section>
}
export default function Calculator(){
 const [a,setA]=useState(initial),[b,setB]=useState(alternate),[compare,setCompare]=useState(false);
 const [notice,setNotice]=useState(""),[shared,setShared]=useState(""),[fallback,setFallback]=useState("");
 const edited=useRef(false),dialog=useRef<HTMLDialogElement>(null);
 function tab(id:string){
  setCompare(id==="compare");
  history.replaceState(null,"",id==="compare"?"#compare":"#calculator");window.scrollTo(0,0);
 }
 useEffect(()=>{
  function load(){
   const s=location.hash.slice(1);
   if(s.startsWith("deal=")){
    const terms=decode(s.slice(5));
    if(terms){setA(terms);setB({...terms,basis:terms.basis==="net"?"gross":"net"});setNotice("Shared terms loaded")}
    else setNotice("Invalid deal link. Showing the example.");
    history.replaceState(null,"","#calculator");
   }
   setCompare(s==="compare");
  }
  load();window.addEventListener("hashchange",load);return()=>window.removeEventListener("hashchange",load);
 },[]);
 useEffect(()=>{if(notice){const ref=setTimeout(()=>setNotice(""),3200);return()=>clearTimeout(ref)}},[notice]);
 function edit(k:"A"|"B",patch:Partial<Terms>){
  if(!edited.current){track("edit");edited.current=true}
  if(patch.currency){setA(x=>({...x,currency:patch.currency!}));setB(x=>({...x,currency:patch.currency!}));if(patch.currency!==a.currency)setNotice("Currency changed. Amounts are not converted.")}
  else (k==="A"?setA:setB)(x=>({...x,...patch}));
 }
 function reset(){setA(initial);setB(alternate);setNotice("Example restored")}
 async function copy(s:string,link=false){
  try{await navigator.clipboard.writeText(s);dialog.current?.close();setNotice(link?"Deal link copied":"Summary copied");track(link?"share":"copy")}
  catch{setFallback(s);if(!dialog.current?.open)dialog.current?.showModal()}
 }
 function print(){track("print");window.print()}
 function share(){
  setShared("https://desksplit.dapperspice4097.chatgpt.site/?src=referral#deal="+encode(a));setFallback("");dialog.current?.showModal();
 }
 const pa=calc(a),pb=calc(b),diff=pb.pay-pa.pay,ok=!pa.error&&(!compare||!pb.error);
 const verdict=diff===0?"Both deals pay the same.":"Deal "+(diff>0?"B":"A")+" pays "+money(Math.abs(diff),a.currency)+" more.";
 const summary=(compare?"Deal A\n"+report(a)+"\n\nDeal B\n"+report(b)+"\n\n"+verdict:report(a))+"\n\nDeskSplit · https://desksplit.dapperspice4097.chatgpt.site/?src=referral";
 return <><Header active={compare?"compare":"calculator"} onTab={tab}/>
 <main className="wrap main"><div className="intro row"><div><h1>{compare?"Compare two deals":"Recruiter commission calculator"}</h1>
 <p>{compare?"Change either offer to see the difference in your commission.":"See how a placement fee splits between you, your partner and your agency."}</p></div>
 <button className="btn reset" aria-label="Reset" onClick={reset}><RotateCcw size={16}/><span>Reset</span></button></div>
 {compare?<><div className="row winner"><strong aria-live="polite">{ok?verdict:"Complete both deals to compare."}</strong><div><button className="textbtn" onClick={()=>{setB({...a});setNotice("Deal A copied to B")}}><Copy size={16}/>Copy A to B</button><button className="textbtn" onClick={()=>{setA({...b});tab("calculator")}}>Use deal B</button></div></div>
 <div className="grid equal">{([a,b]).map((t,i)=><div key={i} className="card compare"><Editor name={i?"Deal B":"Deal A"} t={t} change={patch=>edit(i?"B":"A",patch)}/><Breakdown t={t} compare/></div>)}</div>
 <div className="actions comparebtn"><button className="btn primary" disabled={!ok} onClick={()=>copy(summary)}><Copy size={18}/> Copy comparison</button><button className="btn" disabled={!ok} onClick={print}><Printer size={18}/>Print / PDF</button></div></>:
 <div className="grid"><Editor t={a} name="Placement details" change={p=>edit("A",p)}/><Output t={a} copy={()=>copy(summary)} print={print} share={share}/></div>}
 <div className="under"><span><Info size={16}/>Estimates before taxes and operating costs.</span>{!compare&&<button className="textbtn" onClick={()=>{setB({...a,basis:a.basis==="net"?"gross":"net"});tab("compare")}}><Columns2 size={17}/> Compare commission bases</button>}</div>
 {!compare&&!pa.error&&<div className="sheetlinks"><a className="goalentry" href={"#goal="+encode(a)}>How many placements will hit my monthly goal? </a><a className="goalentry" href={splitLink(a)!.slice("/split-worksheet".length)}>Prepare a partner worksheet</a></div>}
 <div className="promo"><div className="promoicon"><Layers3 size={24}/></div><div><h2>Tracking more than one placement?</h2><p>Keep a payout ledger, export CSVs and print branded reports with the Agency Kit.</p></div><a className="btn" href="https://desksplit.dapperspice4097.chatgpt.site/agency?src=referral">Explore Agency Kit</a></div>
 </main><Footer/>
 <div className="printable"><h1>DeskSplit</h1><pre>{summary}</pre></div>
 {notice&&<div className="toast" role="status"><CheckCircle2 size={18}/>{notice}</div>}
 <dialog ref={dialog}><div className="row"><h2>{fallback?"Copy manually":"Share this calculation"}</h2><button className="icon" aria-label="Close" onClick={()=>dialog.current?.close()}><X size={22}/></button></div>
 <p>{fallback?"Select and copy the text below.":"Anyone with this link can see the amounts and rates in this deal. Share it only with people you trust."}</p>
 <textarea readOnly aria-label="Text to copy" value={fallback||shared} onFocus={e=>e.target.select()} rows={fallback?7:3}/>
 <button className="btn primary" onClick={()=>fallback?dialog.current?.close():copy(shared,true)}>{fallback?<><Check size={17}/>Done</>:<><Link2 size={17}/>Copy link</>}</button></dialog></>
}

