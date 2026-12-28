export type Terms = {
 currency:string, mode:"rate"|"flat", salary:string, fee:string, flat:string,
 partner:string, commission:string, basis:"net"|"gross"
};
export const currencies=["USD","GBP","EUR","INR","CAD","AUD","NZD","SGD","AED","ZAR"];
export const initial:Terms={currency:"USD",mode:"rate",salary:"100000",fee:"15",flat:"15000",partner:"30",commission:"10",basis:"net"};
export const alternate:Terms={...initial,basis:"gross"};
export const num=(s:string)=>Number(s||'0');
export function amountOK(s:unknown,cap=999999999.99){
 return typeof s==="string"&&/^\d{1,9}(?:\.\d{0,2})?$/.test(s)&& Number(s)<=cap;
}
export function valid(t:Terms){
 return !!t && currencies.includes(t.currency) && ["net","gross"].includes(t.basis) && ["rate","flat"].includes(t.mode)
  && [t.salary,t.flat].every(s=>amountOK(s))&&[t.fee,t.partner,t.commission].every(s=>amountOK(s,100));
}
export function money(cents:number,currency:string){
 const digits=cents%100===0?0:2;
 return new Intl.NumberFormat(currency==="INR"?"en-IN":"en-US",{style:"currency",currency,
 minimumFractionDigits:digits,maximumFractionDigits:digits}).format(cents/100);
}
export function calc(t:Terms){
 const minor=(s:string)=>Math.round(num(s)*100);
 const share=(c:number,s:string)=>Math.floor((c*minor(s)+5000)/10000);
 const fee=t.mode==="flat"?minor(t.flat):share(minor(t.salary),t.fee);
 const partner=share(fee,t.partner), net=fee-partner;
 const base=t.basis==="net"?net:fee;
 const pay=share(base,t.commission), agency=net-pay;
 const error=!valid(t)?"Fill in each amount and use percentages between 0 and 100.":
  fee===0?"Enter a placement fee of at least 0.01.":
  agency<0 || (t.basis==="gross" && minor(t.commission)+minor(t.partner)>10000)?
  "The partner and recruiter shares exceed the fee. Lower a rate or switch to the fee after the split.":"";
 return {fee,partner,net,base,pay,agency,error};
}
export function report(t:Terms) {
 const p=calc(t), fmt=(v:number)=>money(v,t.currency);
 if(p.error)return p.error;
 return ["Recruiter commission estimate · "+t.currency,
  t.mode==="flat"?"Fixed placement fee: "+fmt(p.fee):"Placement fee: "+fmt(Math.round(num(t.salary)*100))+" × "+num(t.fee)+"% = "+fmt(p.fee),
  "Partner share ("+num(t.partner)+"%): "+fmt(p.partner),
  "Commission base ("+(t.basis==="net"?"after partner split":"full fee")+"): "+fmt(p.base),
  "Recruiter commission: "+num(t.commission)+"% × "+fmt(p.base)+" = "+fmt(p.pay),
  "Agency remainder before costs: "+fmt(p.agency),
  "Estimate before taxes. Check payment timing and refund terms."].join("\n");
}
export function encode(t:Terms){
 if(calc(t).error)throw Error("Incomplete deal");
 return [t.currency,t.mode,...(t.mode==="rate"?[t.salary,t.fee]:[t.flat]),t.partner,t.commission,t.basis].join("~");
}
export function decode(s:string){
 const [currency,mode,...parts]=s.split("~");
 if(!(mode==="rate"&&parts.length===5||mode==="flat"&&parts.length===4))return null;
 const [partner,commission,basis]=parts.slice(-3);
 if(basis!=="gross"&&basis!=="net")return null;
 const t:Terms={...initial,currency,mode,partner,commission,basis,...(mode==="rate"?{salary:parts[0],fee:parts[1]}:{flat:parts[0]})};
 return valid(t)&&!calc(t).error?t:null;
}

/** Work in whole cents, using the same rounded payout as the single-deal view. */
export function plan(t:Terms, goal:string) {
 const p=calc(t);
 if(p.error)return {error:p.error} as const;
 if(!amountOK(goal)||num(goal)<=0)return {error:"Enter a commission goal above zero."} as const;
 if(!p.pay)return {error:"This deal pays zero commission. Change the rate or split to reach your goal."} as const;
 const target=Math.round(num(goal)*100);
 const count=Math.ceil(target/p.pay);
 return {error:"",count,target,pay:p.pay,total:count*p.pay,short:target-(count-1)*p.pay} as const;
}

// A partner worksheet never needs salary, internal rate or commission basis.
export type SplitInput={currency:string,flat:string,partner:string};
export function splitLink(t:Terms){
 const p=calc(t);
 if(p.error)return null;
 return "/split-worksheet#split="+[t.currency,(p.fee/100).toFixed(2),t.partner].join("~");
}
export function splitValues(s:string):SplitInput|null{
 const [currency,flat,partner,...extra]=s.split("~");
 if(extra.length||!currencies.includes(currency)||!amountOK(flat)||!num(flat)||!amountOK(partner,100))return null;
 return {currency,flat,partner};
}
export function worksheet({currency,flat,partner}:SplitInput){
 const p=calc({...initial,mode:"flat",commission:"0",currency,flat,partner});
 if(p.error)return {error:p.error};
 const fmt=(n:number)=>money(n,currency);
 return {error:"",fee:fmt(p.fee),partner:fmt(p.partner),kept:fmt(p.net),
  partnerRate:num(partner)+"%",keptRate:(10000-Math.round(num(partner)*100))/100+"%"};
}
