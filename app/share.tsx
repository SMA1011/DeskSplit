"use client";
import {useState} from 'react';
import {Link2,Check} from 'lucide-react';
import {track} from "@/lib/channel";
export default function Share(){
 const [copied,setCopied]=useState(false),[manual,setManual]=useState("");
 async function act(){
  const url="https://desksplit.dapperspice4097.chatgpt.site/?src=referral#compare";
  try{await navigator.clipboard.writeText(url);setCopied(true);track("example");setTimeout(()=>setCopied(false),3000)}
  catch{setManual(url)}
 }
 return <><button className="btn" onClick={act}>{copied?<Check size={17}/>:<Link2 size={17}/>}{copied?"Example copied":"Share example"}</button>
 {manual&&<textarea aria-label="Copy the example link" value={manual} readOnly onFocus={e=>e.target.select()}/>}</>;
}
