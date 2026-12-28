import {Info,TriangleAlert} from 'lucide-react'
import {games,positions,type Data,type Player} from '../lib/football'

export function FixtureTable({data,pool,week,start,bench,unordered,onPlayer}:{
 data:Data,pool:Record<number,Player>,week:number,start:number[],bench:number[],unordered?:number[],onPlayer:(id:number)=>void
}){
 const rounds=Array.from({length:Math.min(3,39-week)},(_,i)=>week+i)
 const knownRounds=new Set(data.fixtures.map(f=>f.week))
 const groups=unordered?[{label:'FPL-tropp · laguttak ubekreftet',ids:unordered}]:[{label:'Startellever',ids:start},{label:'Benk',ids:bench}]
 return <section className="fixturePanel" aria-labelledby="fixture-title">
  <div className="fixtureTitle"><h2 id="fixture-title">Kommende kamper</h2><details className="infoNote"><summary aria-label="Slik leser du kamptabellen"><Info size={17} aria-hidden="true"/></summary><div className="infoNoteBody"><p>H = hjemme, B = borte. FPLs vanskelighetsgrad går fra 1 (lettest) til 5 (vanskeligst). Flere kamper vises hver for seg. Kamper kan bli flyttet.</p></div></details></div>
  <table className="fixtureTable">
   <thead><tr><th scope="col">Spiller</th>{rounds.map(r=><th scope="col" key={r}>R{r}</th>)}</tr></thead>
   {groups.map(({label,ids})=><tbody key={label}>
    <tr className="fixtureGroup"><th scope="rowgroup" colSpan={rounds.length+1}>{label}</th></tr>
    {ids.map(id=>{
     const p=pool[id]
     if(!p)return null
     const flagged=p.status!=='a'||(p.chance??100)<100
     return <tr key={id}>
      <th scope="row"><button onClick={()=>onPlayer(id)}><span>{p.name}</span>{flagged&&<TriangleAlert size={14} className="yellow" role="img" aria-label="Flagget"/>}<small>{positions[p.pos]}</small></button></th>
      {rounds.map(r=>{
       const fixtures=games(data,p.team,r)
       return <td key={r}>{fixtures.length?fixtures.map(f=><span className={'fixtureCell diff'+f.diff} key={f.opp.id+'-'+f.date} title={f.opp.name+' · '+(f.home?'hjemme':'borte')+' · '+f.diff+'/5'}>
        <b>{f.opp.short}</b><small>{f.home?'H':'B'}</small><span className="fixtureDifficulty" aria-label={'Vanskelighetsgrad '+f.diff+' av 5'}>{f.diff}</span>
       </span>):<small>{knownRounds.has(r)&&!data.partial?'Fri':'Ukjent'}</small>}</td>
      })}
     </tr>
    })}
   </tbody>)}
  </table>
 </section>
}
