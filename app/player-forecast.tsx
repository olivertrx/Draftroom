import {availability,forecast,games,type Data,type Player} from '../lib/football'
import {Modal} from './modal'

const number=(v:number)=>v.toFixed(1).replace('.',',')

export function PlayerForecast({player,data,week,now,saved,status,close}:{
 player:Player,data:Data,week:number,now:number,saved:boolean,status:string,close:()=>void
}){
 const fixtures=games(data,player.team,week)
 const {points,mins,cupMinutes}=forecast(player,fixtures)
 const neutral=forecast(player,fixtures.map(f=>({...f,diff:3}))).points
 const change=Math.round((points-neutral)*10)/10
 const fit=Math.round(availability(player)*100)
 const deadline=Date.parse(data.weeks.find(w=>w.id===week)?.deadline??'')
 const incomplete=!fixtures.length&&(data.partial||!data.fixtures.some(f=>f.week===week))
 return <Modal title={player.name+' · Runde '+week} close={close}>
  <section className="forecastSheet" aria-label="Forklaring av poenganslaget">
   <div className="forecastHero"><span>Forventede poeng</span><strong>{incomplete?'–':number(points)+' p.'}</strong></div>
   {!fixtures.length?<p>{incomplete?'Kampdata mangler for denne runden. Det betyr ikke at spilleren har kampfri.':'Ingen kamp i runden. Derfor er anslaget 0 poeng.'}</p>:
    <dl className="forecastFactors">
     <div><dt>Form og sesongsnitt</dt><dd>Form {number(player.form)} teller 55 %. Sesongsnittet på {number(player.avg)} poeng per kamp teller 45 %.</dd></div>
     <div><dt>Spilletid og status</dt><dd>{mins} forventede minutter i runden. {status}.{fit<100?' Modellen vekter spilletid og poeng med '+fit+' % '+(player.chance===null?'ut fra statusflagget.':'ut fra FPLs anslag.') : ' Ingen reduksjon fra tilgjengelighet i modellen.'}{cupMinutes&&cupMinutes>0?' Nylig cupspill gir +'+cupMinutes+' min i modellen.':''}</dd></div>
     <div><dt>Motstand</dt>{fixtures.map((f,i)=><dd key={f.opp.id+'-'+i}>{f.opp.name} ({f.home?'hjemme':'borte'}) · {f.diff>=1&&f.diff<=5?'vanskelighetsgrad '+f.diff+'/5':'ukjent vanskelighetsgrad'}</dd>)}{change!==0&&<dd>Motstanden {change>0?'løfter':'trekker ned'} anslaget med {number(Math.abs(change))} poeng sammenlignet med middels motstand.</dd>}</div>
    </dl>}
   <p className="forecastNote">{Number.isFinite(deadline)&&deadline<=now?'Anslag beregnet med nåværende modell, ikke lagret før fristen eller faktiske poeng.':'Anslag fra Draftrommet, ikke bekreftede poeng.'}{saved?' Vises med sist lagrede data.':data.partial?' Datagrunnlaget er delvis oppdatert.':''}</p>
  </section>
 </Modal>
}
