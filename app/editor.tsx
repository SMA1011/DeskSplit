"use client";
import {useState} from "react";
import {SlidersHorizontal,ChevronDown} from "lucide-react";
import {num,money,currencies,type Terms} from "@/lib/math";
type SetTerm=(patch:Partial<Terms>)=>void;
export function NumberBox({label,value,onChange,prefix,percent=false}:{label:string,value:string,onChange:(v:string)=>void,prefix?:string,percent?:boolean}){
 const [focus,setFocus]=useState(false);
 const pretty=(s:string)=>s.replace(/\B(?=(\d{3})+(?!\d))/g,",");
 return <div className={"numberbox"+(percent?" rate":"")}>{prefix&&<span>{prefix}</span>}
 <input aria-label={label} inputMode="decimal" autoComplete="off" value={focus?value:pretty(value)} placeholder="0"
  onFocus={e=>{setFocus(true);e.target.select()}} onBlur={()=>{setFocus(false);if(value!=="")onChange(String(num(value)))}}
  onChange={e=>{let v=e.target.value.trim().replace(/^[$£€₹]\s*/,"");if(v.includes(",")){if(!/^\d{1,3}(,\d{3})+(\.\d{0,2})?$/.test(v))return;v=v.replaceAll(",","");}if(v.startsWith("."))v="0"+v;
  if(/^\d{0,9}(\.\d{0,2})?$/.test(v)&&(!percent||num(v)<=100))onChange(v);}}/>
 {percent&&<span>%</span>}</div>
}
function Choice({value,items,onChange,label}:{value:string,items:[string,string][],onChange:(value:string)=>void,label:string}){
 return <div className="choice" role="group" aria-label={label}>{items.map(([id,name])=><button key={id} type="button" aria-pressed={id===value} onClick={()=>onChange(id)}>{name}</button>)}</div>;
}
function Slider({value,label,onChange}:{value:string,label:string,onChange:(v:string)=>void}){
 return <div className="slider"><div className="row"><strong>{label}</strong><NumberBox label={label} value={value} onChange={onChange} percent/></div>
 <input type="range" min="0" max="100" step="0.5" value={num(value)} aria-label={label+" slider"} style={{background:`linear-gradient(to right,var(--blue) ${num(value)}%,var(--track) ${num(value)}%)`}} onChange={e=>onChange(e.target.value)}/></div>
}
function Currency({t,change}:{t:Terms,change:SetTerm}){
 return <label className="currency"><select title="Currency only. No exchange rate conversion." aria-label="Currency (no conversion)" value={t.currency} onChange={e=>change({currency:e.target.value})}>{currencies.map(c=><option key={c}>{c}</option>)}</select><ChevronDown size={15}/></label>
}
export function Editor({t,change,name}:{t:Terms,change:SetTerm,name:string}){
 const sym=money(0,t.currency).replace(/[\d\s.,]/g,"");
 return <section className="card editor" aria-label={name}><div className="row"><h2><SlidersHorizontal size={21}/>{name}</h2><Currency t={t} change={change}/></div>
 <Choice label="Placement fee type" items={[["rate","% of salary"],["flat","Flat fee"]]} value={t.mode} onChange={v=>change({mode:v as Terms["mode"],flat:t.flat||"0",salary:t.salary||"0",fee:t.fee||"0"})}/>
 {t.mode==="rate"?<div className="inputs">
 <div><strong>Annual salary</strong><NumberBox label="Annual salary" value={t.salary} prefix={sym} onChange={salary=>change({salary})}/></div>
 <div><strong>Placement fee</strong><NumberBox label="Placement fee" value={t.fee} onChange={fee=>change({fee})} percent/></div>
 </div>:<div className="inputs single"><div><strong>Flat placement fee</strong><NumberBox label="Flat placement fee" prefix={sym} value={t.flat} onChange={flat=>change({flat})}/></div></div>}
 <div className="rule"/>
 <Slider label="Partner agency share" value={t.partner} onChange={partner=>change({partner})}/>
 <Slider label="Your commission rate" value={t.commission} onChange={commission=>change({commission})}/>
 <div className="base"><strong>Calculate commission on</strong><Choice label="Commission base" items={[["net","After partner split"],["gross","Full placement fee"]]} value={t.basis} onChange={v=>change({basis:v as Terms["basis"]})}/></div>
 </section>
}
