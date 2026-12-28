import {createRoot} from 'react-dom/client';
import Calculator from './calculator';
import Planner from './goal/planner';
import Worksheet from './split-worksheet/worksheet';
import Guide from './guide/page';
import {Header,Footer} from './shell';

function Privacy(){
 return <><Header active="privacy"/><main className="wrap guide"><article>
 <h1>DeskSplit offline</h1>
 <p>This copy runs in your browser. It has no analytics, accounts or payment form. Changes are temporary. Copy or print your results before leaving a tool.</p>
 <p>Shared deal links include the numbers you entered. Internal links may also put these values in your browser history. Keep links, copied text and downloaded reports private.</p>
 <p>The Agency Kit, online examples and other external links require an internet connection. The <a href="https://desksplit.dapperspice4097.chatgpt.site/privacy">website privacy notice</a> applies to the hosted version.</p>
 </article></main><Footer/></>
}
const root=createRoot(document.getElementById('root')!);
function render(){
 const hash=location.hash;
 const Page=hash==='#goal'||hash.startsWith('#goal=')?Planner:
   hash==='#worksheet'||hash.startsWith('#split=')?Worksheet:
   hash==='#guide'?Guide:hash==='#privacy'?Privacy:Calculator;
 root.render(<Page key={Page===Calculator?'calculator':hash}/>);
 window.scrollTo(0,0);
}
window.addEventListener('hashchange',render);
render();
