import {Info,TriangleAlert} from 'lucide-react'
import {games,positions,type Data,type Player} from '../lib/football'

export function FixtureTable({data,pool,week,start,bench,onPlayer}:{
 data:Data,pool:Record<number,Player>,week:number,start:number[],bench:number[],onPlayer:(id:number)=>void
}){
 const known=data.fixtures.some(f=>f.week===week)
 const groups=[{label:'Startellever',ids:start},{label:'Benk',ids:bench}]
 return <section className="fixturePanel" aria-labelledby="fixture-title">
  <div className="fixtureTitle"><h2 id="fixture-title">Kamper i runde {week}</h2><details className="infoNote"><summary aria-label="Slik leser du kamptabellen"><Info size={17} aria-hidden="true"/></summary><div className="infoNoteBody"><p>H = hjemme, B = borte. FPLs vanskelighetsgrad går fra 1 (lettest) til 5 (vanskeligst). Flere kamper vises hver for seg. Kamper kan bli flyttet.</p></div></details></div>
  <table className="fixtureTable">
   <thead><tr><th scope="col">Spiller</th><th scope="col">R{week}</th></tr></thead>
   {groups.map(({label,ids})=><tbody key={label}>
    <tr className="fixtureGroup"><th scope="rowgroup" colSpan={2}>{label}</th></tr>
    {ids.map(id=>{
     const p=pool[id]
     if(!p)return null
     const fixtures=games(data,p.team,week)
     const flagged=p.status!=='a'||(p.chance??100)<100
     return <tr key={id}>
      <th scope="row"><button onClick={()=>onPlayer(id)}><span>{p.name}</span>{flagged&&<TriangleAlert size={14} className="yellow" role="img" aria-label="Flagget"/>}<small>{positions[p.pos]}</small></button></th>
      <td>{fixtures.length?fixtures.map(f=><span className={'fixtureCell diff'+f.diff} key={f.opp.id+'-'+f.date} title={f.opp.name+' · '+(f.home?'hjemme':'borte')+' · '+f.diff+'/5'}>
        <b>{f.opp.short}</b>{f.date&&<time dateTime={f.date}>{new Date(f.date).toLocaleString('nb-NO',{timeZone:'Europe/Oslo',weekday:'short',hour:'2-digit',minute:'2-digit'})}</time>}<small>{f.home?'H':'B'}</small><span className="fixtureDifficulty" aria-label={'Vanskelighetsgrad '+f.diff+' av 5'}>{f.diff}</span>
       </span>):<small>{known&&!data.partial?'Fri':'Ukjent'}</small>}</td>
     </tr>
    })}
   </tbody>)}
  </table>
 </section>
}
