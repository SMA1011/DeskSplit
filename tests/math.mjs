import assert from 'node:assert/strict';
import {initial,calc,alternate,money,encode,decode,report} from '../lib/math.ts';
assert.equal(calc(initial).pay,105000);
assert.equal(calc(alternate).pay,150000);
assert.equal(calc({...initial,partner:'0',commission:'7'}).pay,105000);
assert.equal(calc({...initial,partner:'0',commission:'1'}).pay,15000);
assert.equal(calc({...initial,mode:'flat',flat:'100.01',partner:'50'}).partner,5001);
assert.equal(calc({...initial,mode:'flat',flat:'100.01',partner:'50'}).pay,500);
assert.equal(calc({...initial,mode:'flat',flat:'100.01',partner:'50'}).agency,4500);
assert.equal(calc({...initial,partner:'100'}).pay,0);
for(const variant of [{salary:''},{salary:'-1'},{commission:'101'},{fee:'0'},{partner:'91',basis:'gross'},{mode:'flat',flat:'0.001'},{partner:'<img>'},{currency:'abc'}])assert(calc({...initial,...variant}).error);
assert.equal(decode('USD~rate~10000~20~0~100~net~x'),null);
assert.equal(decode('USD~flat~<script>~0~100~net'),null);
assert.deepEqual(decode(encode(initial)),initial);
assert(!encode({...initial,mode:'flat'}).includes(initial.salary));
assert.match(report(initial),/\$1,050/);
assert.equal(money(125050,'USD'),'$1,250.50');
for(let n=1;n<=5000;n++){
 const t={...initial,salary:(1+n*197123.235).toFixed(2),partner:String(n%101),fee:String(n%100+1),commission:String((n/103).toFixed(2))};
 const p=calc(t);
 assert(!p.error);
 assert.equal(p.agency+p.pay+p.partner,p.fee);
 assert(p.agency>=0);
 assert.deepEqual(decode(encode(t)),t);
}
console.log('Commission checks passed, including 5,000 distribution and link round trips.');
import {plan} from '../lib/math.ts';
for(const [terms,goal,n] of [[initial,"5000",5],[alternate,"5000",4],[initial,"5250",5],[initial,"5250.01",6],[initial,"1",1],[{...initial,salary:"1",commission:"10",partner:"0",fee:"10"},"999999999.99",99999999999]]){
 const p=plan(terms,goal);
 assert.equal(p.count,n);
 assert(p.total>=p.target && p.total-p.pay<p.target && p.short>0);
 assert(Number.isSafeInteger(p.total));
}
for(const bad of ["","0","1e3","-1","1.001","1000000000","<script>"])assert(plan(initial,bad).error);
assert(plan({...initial,commission:"0"},"5000").error);
assert(plan({...initial,partner:"100"},"5000").error);
assert(plan({...alternate,partner:"95"},"5000").error);
console.log("Goal calculations passed, including exact boundaries, zero, invalid splits and cent-sized payouts.");
import {splitLink,splitValues,worksheet} from '../lib/math.ts';
const path=splitLink(initial);
assert.equal(path,"/split-worksheet#split=USD~15000.00~30");
assert.equal(path,splitLink({...alternate,commission:"22.52"}));
assert.equal(splitLink({...initial,salary:""}),null);
assert.deepEqual(splitValues(path.split("=")[1]),{currency:"USD",flat:"15000.00",partner:"30"});
for(const s of ["", "EUR~1~0~invalid","xyz~123~15","USD~0~10","USD~55~101","USD~1~","USD~-22~50","USD~<script>~0"])assert.equal(splitValues(s),null);
assert.deepEqual(worksheet(splitValues("USD~100.01~50")),{error:"",fee:"$100.01",partner:"$50.01",kept:"$50",partnerRate:"50%",keptRate:"50%"});
assert.equal(worksheet(splitValues("USD~12000~100")).kept,"$0");
assert.equal(worksheet(splitValues("USD~12000~0")).kept,"$12,000");
assert.equal(worksheet(splitValues("USD~100~66.67")).keptRate,"33.33%");
for(let i=0;i<1000;i++){
 const deal={...initial,partner:(i/10).toFixed(1),salary:String(90000+i)};
 const link=splitLink(deal),values=splitValues(link.split("=")[1]),result=worksheet(values);
 assert.equal(result.kept,money(calc(deal).net,"USD"));assert.equal(result.partner,money(calc(deal).partner,"USD"));
}
console.log("Split worksheet checks passed, including 1,000 calculator transfers, private-field exclusions and cent rounding.");
