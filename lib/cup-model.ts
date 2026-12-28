export type CupMatch={id:string,competition:string,date:string,opponent:string,started:boolean,minutes:number|null,goals:number|null,assists:number|null,lowerDivision:boolean,source:string}
const day=86_400_000;
export function cupForFixture(cup:CupMatch|undefined,kickoff:string){
 if(!cup)return {match:undefined,weight:0};
 const gap=(Date.parse(kickoff)-Date.parse(cup.date))/day;
 return gap>0&&gap<=8?{match:cup,weight:gap<=5?1:0.5}:{match:undefined,weight:0};
}
export function cupMinutes(cup:CupMatch|undefined,kickoff:string,base:number,fit:number){
 const {match,weight}=cupForFixture(cup,kickoff);
 if(!match||!match.started||match.minutes===null||match.minutes<60||fit!==1)return 0;
 // A cup start can reflect rotation. Never let a single match outweigh league minutes.
 const output=(match.goals??0)+(match.assists??0);
 return Math.max(0,Math.min(90-base,(6+(output>=2?4:0))*(match.lowerDivision?0.7:1)*weight));
}
