import Share from "../share";
import {Header,Footer} from "../shell";
import {Calculator} from "lucide-react";
export const metadata={title:"How to calculate recruiter commission on a split placement | DeskSplit",description:"Compare 10% of a $15,000 placement fee with 10% after the partner agency takes its share. Includes flat fees and a 50/50 split example.",alternates:{canonical:"https://desksplit.dapperspice4097.chatgpt.site/guide"}};
export default function Guide(){return <><Header active="guide"/><main className="wrap guide">
 <article>
 <div className="eyeline">Recruiter’s guide</div>
 <h1>Ten percent of which number?</h1>
 <p className="lead">When two firms share a placement, the order of the calculations can change your pay. Ask which amount your commission applies to before you accept a rate.</p>
 <div className="card example"><h2>A $100,000 hire at a 15% fee</h2>
 <p>The employer pays $15,000. A partner agency receives 30% of that fee, or $4,500. That leaves $10,500 at your firm before your commission.</p>
 <div className="mathline"><div><strong>Full fee</strong><span>10% × $15,000</span></div><b>$1,500</b></div>
 <div className="mathline"><div><strong>After the split</strong><span>10% × $10,500</span></div><b>$1,050</b></div>
 <p>Both offers say 10%. The difference is <strong>$450 per hire</strong>, or $2,250 across five identical placements.</p>
 <div className="examples"><a className="btn primary" href="#compare">Compare these offers</a><Share/></div></div>
 <p><a href="https://desksplit.dapperspice4097.chatgpt.site/commission-example.mp4">Watch the 18-second example online</a></p>
 <h2>Which numbers go where?</h2>
 <p><strong>Placement fee.</strong> Multiply the salary used in the agreement by the agreed fee percentage. If the client pays a fixed amount, select Flat fee and enter that amount instead.</p>
 <p><strong>Partner agency share.</strong> Enter the percentage of the client fee paid to the other firm. Enter zero if you handle both sides. For example, two firms sharing a flat $12,000 fee equally each receive $6,000. A recruiter on 15% of the remaining fee earns $900. <a href="#deal=USD~flat~12000~50~15~net">Open this example</a>.</p>
 <p><strong>Commission rate.</strong> Enter your personal percentage. Select the full fee if your plan pays you on gross billings, or the amount after the partner split if it pays on retained fees. The calculator rounds each amount to the nearest cent, with half cents rounded up.</p>
 <h2>What does the agency keep?</h2>
 <p>Subtract the partner’s share and your commission from the placement fee. In the first example the agency retains $9,450 under the after-split plan. This is before payroll, network charges, refunds or other costs.</p>
 <h2>How many placements make $5,000?</h2>
 <p>At $1,050 per placement, four placements earn $4,200. You need five to reach $5,000. If the plan pays $1,500 per placement instead, four earn $6,000. <a href="#goal">Try your target in the placement planner</a>.</p>
 <h2>What should I confirm in writing?</h2>
 <p><a href="#worksheet">Open the free split placement worksheet</a> to assign client contact, candidate updates and invoicing. Print a copy for your partner that leaves out internal commission rates.</p>
 <blockquote>“For a $15,000 fee with a $4,500 partner payout, is my 10% applied to $15,000 or $10,500? When is it payable, and what happens if the client gets a refund?”</blockquote>
 <p>Training a new recruiter? <a href="PDF_DATA" download="DeskSplit-Split-Fee-Training.pdf">Try the split-fee refund exercise (PDF)</a>. Work through two client payments and a partial refund, then check both agencies’ balances on page two.</p>
 <p>Check for extra deductions, minimum billing thresholds, draws or tiered rates. DeskSplit models one recruiter, one partner firm and a single rate per deal. Currency selection changes the denomination only.</p>
 <p className="source">For a real network example with separate brokerage fees, see <a href="https://npaworldwide.com/for-recruiters/npa-member-advantages/frequently-asked-questions/" target="_blank" rel="noreferrer">NPAworldwide’s placement FAQ</a>. All figures on this page are illustrative.</p>
 <a className="btn primary" href="#calculator"><Calculator size={18}/>Calculate a commission</a>
 </article>
 </main><Footer/></>}
