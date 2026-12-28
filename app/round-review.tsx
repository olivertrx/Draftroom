import {Info} from 'lucide-react'
import type {ScoreReview} from '../lib/score-review'
const number=(n:number)=>new Intl.NumberFormat('nb-NO',{maximumFractionDigits:1}).format(n)
export function RoundReview({report,stale}:{report:ScoreReview,stale:boolean}){
 const {actual,forecast,round,final,captured}=report
 const diff=actual!==null&&forecast!==null?actual-forecast:null
 return <section className="card roundReview" aria-label={'Poeng i runde '+round}>
  <div className="reviewTitle"><h2>Poeng · R{round}</h2><details className="infoNote"><summary aria-label="Slik sammenlignes poengene"><Info size={17} aria-hidden="true"/></summary><div className="infoNoteBody">
   <p>Anslaget bruker spillervurderinger lagret før fristen for den elleveren du faktisk stilte med. Underveis vises poengene for startelleveren. Fasit fra FPL inkluderer eventuelle automatiske benkebytter.</p>{captured&&<p>Lagret {new Date(captured).toLocaleString('nb-NO',{timeZone:'Europe/Oslo',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}.</p>}
  </div></details></div>
  <dl><div><dt>Anslag før frist</dt><dd>{forecast===null?'Ikke lagret':number(forecast)}</dd></div><div><dt>{final?'Fasit fra FPL':stale?'Sist hentet':'Poeng så langt'}</dt><dd>{actual===null?'Ikke tilgjengelig':number(actual)}</dd></div><div><dt>{final?'Avvik':'Avvik så langt'}</dt><dd className={diff===null?'':diff>0?'positive':diff<0?'red':''}>{diff===null?'–':(diff>0?'+':'')+number(diff)}</dd></div></dl>
 </section>
}
