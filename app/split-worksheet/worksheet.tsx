"use client";
import {useEffect,useState} from "react";
import {ChevronDown,Copy,Printer,RotateCcw,Users,Link2,Layers3} from "lucide-react";
import {Header,Footer,Waves} from "../shell";
import {NumberBox} from "../editor";
import {worksheet,splitValues,currencies,money,type SplitInput} from "@/lib/math";
import {track} from "@/lib/channel";
const example={currency:"USD",flat:"12000",partner:"50"};
const teams=["Lead agency","Partner agency","Both agencies"];
const prompts=[
 ["Client contact",teams],
 ["Candidate updates",teams],
 ["Client invoicing",teams],
 ["Partner fee due",["On candidate start","On client payment","After guarantee period","Other timing to review"]],
 ["If the client gets a refund",["Share in fee proportions","Lead agency covers","Partner agency covers","Other terms to review"]]
] as const;
const empty=()=>prompts.map(()=>"");
const url="https://desksplit.dapperspice4097.chatgpt.site/split-worksheet?src=referral";
export default function Worksheet(){
 const [t,setT]=useState<SplitInput>(example);
 const [answers,setAnswers]=useState(empty);
 const [notice,setNotice]=useState(""),[fallback,setFallback]=useState("");
 useEffect(()=>{
  if(!location.hash.startsWith("#split="))return;
  const values=splitValues(location.hash.slice(7));
  if(values)setT(values);else setT({...example,flat:"",partner:""});
  setNotice(values?"Loaded the client fee and partner share.":"Couldn’t load that split. Enter the fee and partner share.");
  history.replaceState(null,"","#worksheet");
 },[]);
 const p=worksheet(t);
 const clear=()=>{setFallback("");setNotice("")};
 function change(patch:Partial<SplitInput>){clear();setT(prev=>({...prev,...patch}));if(patch.currency)setNotice("Currency changed without converting amounts.")}
 const rows=prompts.map(([label],i)=>[label,answers[i]||"To discuss"]);
 const summary=p.error?"":[
  "Split placement worksheet · "+t.currency+" · Discussion draft",
  "Client fee   "+p.fee,
  "Lead agency ("+p.keptRate+")   "+p.kept,
  "Partner agency ("+p.partnerRate+")   "+p.partner,
  "Before internal commissions and costs.","",
  ...rows.map(([q,a])=>q+" — "+a),"",
  "Confirm deadlines, duplicate submissions and replacement responsibilities together.",
  "DeskSplit · "+url
 ].join("\n");
 async function copy(template=false){
  const value=template?url:summary;if(!value)return;
  clear();
  try{await navigator.clipboard.writeText(value);setNotice(template?"Example link copied. Your inputs are excluded.":"Partner summary copied. Review the figures before sharing.");track(template?"sheetshare":"sheetcopy")}
  catch{setFallback(value);setNotice("Select and copy the text below.")}
 }
 return <><Header active="worksheet"/>
 <main className="wrap main sheet"><div className="intro row"><div>
 <h1>Split placement worksheet</h1>
 <p>Agree on what each agency earns and who handles each step.</p></div>
 <button className="btn reset" aria-label="Reset to example" onClick={()=>{clear();setT(example);setAnswers(empty());setNotice("Example restored.")}}><RotateCcw size={16}/><span>Reset</span></button></div>
 <div className="grid">
 <section className="card editor sheetedit">
 <div className="row"><h2><Users size={20}/>Agency split</h2>
 <label className="currency"><select aria-label="Currency" value={t.currency} onChange={e=>change({currency:e.target.value})}>{currencies.map(c=><option key={c}>{c}</option>)}</select><ChevronDown size={15}/></label></div>
 <div className="inputs"><div><strong>Client fee</strong><NumberBox label="Client fee" prefix={money(0,t.currency).replace(/[\d\s.,]/g,"")} value={t.flat} onChange={flat=>change({flat})}/></div>
 <div><strong>Partner share</strong><NumberBox label="Partner share" percent value={t.partner} onChange={partner=>change({partner})}/></div></div>
 <div className="rule"/>
 <h2>Points to confirm</h2>
 {prompts.map(([label,options],i)=><label className="sheetchoice" key={label}><strong>{label}</strong>
 <span><select value={answers[i]} onChange={e=>{clear();setAnswers(answers.map((a,j)=>j===i?e.target.value:a))}}>
 <option value="">To discuss</option>{options.map(s=><option key={s}>{s}</option>)}
 </select><ChevronDown size={16}/></span></label>)}
 </section>
 <section className="card output sheetout" aria-label="Partner preview">
 <div className="receipt" aria-live="polite"><Waves/>
 {p.error?<div className="error">{p.error}</div>:<><div className="paylabel">Partner agency · {p.partnerRate}</div>
 <b className={(p.partner?.length||0)>11?"smallpay":""}>{p.partner}</b>
 <div className="subpay">Lead agency keeps {p.kept} ({p.keptRate}) of {p.fee} {t.currency}</div></>}</div>
 <div className="breakdown"><h2>Partner copy</h2>
 <p>Includes the fee split and the choices below. Salary and internal commission rates stay out of this copy.</p>
 <dl>{rows.map(([label,answer])=><div key={label}><dt>{label}</dt><dd>{answer}</dd></div>)}</dl></div>
 <div className="actions">
 <button className="btn primary" disabled={!summary} onClick={()=>copy()}><Copy size={17}/>Copy summary</button>
 <button className="btn" disabled={!summary} onClick={()=>{track("sheetprint");window.print()}}><Printer size={17}/>Print / PDF</button>
 </div>
 <button className="textbtn sheetlink" onClick={()=>copy(true)}><Link2 size={16}/>Copy example link without my inputs</button>
 {notice&&<p role="status" className="plannote">{notice}</p>}
 {fallback&&<div className="plannote"><textarea readOnly aria-label="Copy manually" onFocus={e=>e.target.select()} rows={6} value={fallback}/></div>}
 </section>
 </div>
 <div className="under"><span>Discussion draft only. Copy or print before leaving this page.</span><a href="#guide" className="textbtn">How commission bases work</a></div>
 <div className="promo"><div className="promoicon"><Layers3 size={24}/></div><div><h2>Has your recruiter been paid?</h2><p>Track pending and paid recruiter commissions across placements in the offline Agency Kit.</p></div>
 <a className="btn" href="https://desksplit.dapperspice4097.chatgpt.site/agency?src=referral#demo">Try the ledger</a></div>
 <article className="howgoal"><h2>Before you share a candidate</h2>
 <p>Compare the same example with both agencies. On a $12,000 fee, a 50/50 split gives each agency $6,000 before internal commissions. If the client pays in two equal instalments, confirm whether the partner gets $3,000 twice or $6,000 after the final payment.</p>
 <p>Agree on how to handle a duplicate submission, who will arrange a replacement, and how quickly each desk should reply. Use this as a discussion aid. Keep the final terms in your own records.</p>
 <p><strong>Practice with your team.</strong> Two agencies split $18,000 at 60/40. The client gets $4,500 back after both agencies have been paid. How much should each return if they share the refund in the same proportions?</p>
 <p><a href="PDF_DATA" download="DeskSplit-Split-Fee-Training.pdf">Download the five-minute exercise and answer key (fillable PDF)</a></p></article>
 </main><Footer/>
 <div className="printable sheetpaper">
 <h1>DeskSplit</h1><h2>Split placement worksheet</h2>
 {p.error?<p>{p.error}</p>:<>
 <p>Discussion draft · {t.currency} · Before internal commissions and costs</p>
 <dl>{[["Client fee",p.fee],["Lead agency · "+p.keptRate,p.kept],["Partner agency · "+p.partnerRate,p.partner],...rows].map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
 <h2>Notes for both agencies</h2><p>Confirm deadlines, duplicate submissions and replacement responsibilities together.</p><div className="writehere"/><div className="writehere"/><p>desksplit.dapperspice4097.chatgpt.site/split-worksheet</p>
 </>}</div></>
}
