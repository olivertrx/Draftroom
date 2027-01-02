const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./planner-C1OYvYcb.js","./rolldown-runtime-DbPLJOff.js","./icons-DOYwdGqh.js","./react-BHI454fJ.js","./draft-tools-RzuhOGBm.js","./football-data-YQDC_zTQ.js"])))=>i.map(i=>d[i]);
import"./rolldown-runtime-DbPLJOff.js";import{F as e}from"./icons-DOYwdGqh.js";import{n as t,t as n}from"./react-BHI454fJ.js";import{t as r}from"./round-history-D0ivmTwb.js";import{C as i,t as a}from"./draft-tools-RzuhOGBm.js";import{n as o,t as s}from"./default-team-data-fb8xjWNE.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})(),e();var c=t(),l=`@font-face{font-family:DM;src:url(/fonts/dm.ttf) format("truetype");font-weight:100 1000;font-display:swap}
:root{
 color-scheme:dark;
 --bg:#0e0d0c;--panel:#1e1d1c;--panel2:#2b2a29;--line:#3b3a39;
 --muted:#c0bfbe;--dim:#a7a6a5;--accent:#ffda26;--sky:#cac9c8;
 --positive:#74edbf;--red:#ff8992;--gold:#ffb462;--radius:0;
 --rim:#ffffff17;--surface:#171615;--ink:#1a1918;
}
*{box-sizing:border-box}
html{background:var(--bg);font-family:DM,Arial,sans-serif;color:#faf9f8;-webkit-font-smoothing:antialiased;scroll-padding-top:12px}
body,h1,h2,h3,p{margin:0}
body{
 min-width:320px;min-height:100vh;font-size:1rem;line-height:1.45;
 position:relative;isolation:isolate;
 background:var(--panel);
}
body::before{
 content:"";position:absolute;z-index:-1;pointer-events:none;
 left:0;right:0;top:28px;height:236px;
 background:var(--panel);
 mask-image:none;
}
::selection{background:var(--accent);color:#141312}
@media(min-width:1700px){
 body::before{height:266px;top:21px}
 .wrap.lineTop,main.wrap>.lineTop{min-height:170px}
}
@media(max-width:880px){
 body::before{height:217px;top:27px}
}
@media(max-width:610px){
 body::before{top:42px;height:155px;background:var(--panel)}
}

button,select,input,textarea{font:inherit;color:inherit;min-width:0}
button,select{cursor:pointer}
button{border:0;background:none;display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:0;font-weight:650;transition:background-color .18s,color .18s,box-shadow .18s,opacity .18s,transform .18s}
button:disabled{opacity:.4;cursor:default}
button:focus-visible,select:focus-visible,input:focus-visible,textarea:focus-visible,a:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
a{color:var(--accent);text-underline-offset:3px}
h1,h2,h3,b,strong{font-weight:730;line-height:1.2}
h1{font-size:clamp(2rem,3.35vw,3rem);letter-spacing:-.055em;font-weight:900;font-style:italic;text-shadow:none}
h1 span{color:var(--accent)}
.round h1{padding-right:.08em}
h2{font-size:1.3rem;letter-spacing:-.55px}
h3{font-size:1rem;letter-spacing:-.22px}
small{color:var(--muted);font-size:.8125rem}
p{color:var(--muted);line-height:1.55}
svg{flex-shrink:0}
.wrap{max-width:1240px;width:calc(100% - 100px);margin:auto}
header{background:#100f0ef7;border-bottom:1px solid var(--rim)}
.bar,.brand,.right,nav,.lineTop,.round,.dates,.deadline,.arrows,.tools,.boardBar,.seg,.subHead,.club,.stats,.actions,.healthHead,.alertRow,.estimate,.summary,.heading,.controls,.picks,.simActions,.dialogTitle,.sync,footer,.savedWeeks,.changes,.menu>button{display:flex;align-items:center}
.bar{height:72px;justify-content:space-between;gap:20px}
.brand{font-style:italic;font-size:1.48rem;letter-spacing:-1.12px;font-weight:920;gap:10px}
.brand svg{color:var(--accent);height:31px}
nav{align-self:stretch;gap:clamp(16px,2.7vw,40px)}
nav button{height:100%;font-size:.96875rem;font-weight:600;letter-spacing:-.12px;position:relative;color:#cccbca;white-space:nowrap}
nav button.on,.accent{color:var(--accent)!important}
.positive{color:var(--positive)!important}
nav button.on:after{content:"";height:3px;background:var(--accent);border-radius:0;position:absolute;bottom:-1px;left:0;right:0}
nav button b,.number{border-radius:0;padding:2px 6px;background:#383736;font-size:.8125rem;text-align:center;min-width:21px}
.right{gap:22px}
.sync{color:var(--muted);font-weight:500;font-size:.875rem;gap:7px}
.avatar{width:39px;height:39px;border-radius:0;background:var(--accent);color:#181716;font-size:.9375rem;letter-spacing:-.4px;font-weight:800}
.lineTop{min-height:157px;justify-content:space-between;gap:24px;padding:0 0 16px}
.round{gap:18px;white-space:nowrap}
.arrows{border-radius:0;border:1px solid var(--line);background:var(--panel);overflow:hidden}
.arrows button{width:35px;height:35px}
.arrows button+button{border-left:1px solid var(--line)}
.dates{margin-right:auto;gap:32px;border-left:1px solid var(--line);padding-left:28px}
.deadline{gap:11px;white-space:nowrap;line-height:1.3}
.deadline>svg{color:var(--muted)}
.deadline small,.deadline strong{display:block}
.deadline strong{font-size:.925rem;font-weight:600;margin-top:4px}
.deadline strong:first-letter{text-transform:uppercase}
.tools,.actions{gap:10px}
.btn,.select select,.search,input,textarea{border-radius:0;min-height:43px;font-size:.921875rem;letter-spacing:-.1px}
.btn{padding:0 16px;white-space:nowrap;line-height:1.2}
.secondary{background:var(--panel2);border:1px solid #454443}
.tools .secondary,.arrows{background:#161514db;border-color:#ffffff38;box-shadow:none;backdrop-filter:none}
.arrows button+button{border-left-color:#ffffff2b}
.dates{border-color:#ffffff42;text-shadow:none}
.deadline small{color:#e9e8e7;font-weight:590}
.deadline>svg{color:var(--accent);filter:none}
.primary{background:var(--accent);color:var(--ink);border:1px solid var(--accent);font-weight:770}
.auto{color:var(--ink);background:var(--accent);border:1px solid var(--accent);margin-left:auto;font-weight:760}
.select{position:relative;display:inline-flex;align-items:center;min-width:0}
.select select{appearance:none;background:#2b2a29;border:1px solid #454443;font-weight:630;padding:0 38px 0 14px;width:100%}
.select svg{pointer-events:none;position:absolute;right:12px;top:calc(50% - 8px);color:var(--muted)}
.layout{display:grid;grid-template-columns:minmax(0,2.06fr) minmax(350px,1fr);gap:22px;align-items:start}
.card{background:var(--panel);border:1px solid var(--rim);overflow:hidden;border-radius:0;box-shadow:none}
.boardBar{padding:15px 20px;gap:14px}
.seg{background:#151413;padding:4px;border-radius:0;gap:2px}
.seg button{color:var(--muted);font-size:.90625rem;gap:7px;border-radius:0;height:35px;padding:0 13px}
.seg button[aria-pressed=true]{background:#424140;color:#fff;box-shadow:none}
.formation select{background:var(--panel);font-size:.96875rem;letter-spacing:.3px}
.pitch{height:clamp(510px,43.3vw,588px);isolation:isolate;position:relative;overflow:hidden;display:flex;flex-direction:column;justify-content:space-around;padding:17px 0 13px}
.pitch::before{content:"";position:absolute;inset:0;pointer-events:none;box-shadow:none}
.field{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
.pitchRow{display:flex;justify-content:space-evenly;align-items:center;position:relative;width:100%;margin:0 auto;flex:1}
.count3{width:91%}
.count4{width:98%}
.count5{width:100%}
.playerTile{position:relative;width:clamp(91px,8.15vw,113px);min-width:0}
.player{position:relative;width:100%;min-height:0;padding:0;flex-direction:column;gap:0;isolation:isolate;line-height:1.1}
.jersey{position:relative;display:inline-flex;justify-content:center;align-items:flex-end;transition:transform .18s ease-out;z-index:1}
.kit{object-fit:contain;display:block}
.jersey .kit{height:clamp(60px,4.95vw,70px);width:auto;filter:none}
.tag{width:100%;position:relative;display:flex;align-items:center;flex-direction:column;font-size:.90625rem;margin-top:2px;line-height:1.2;letter-spacing:-.15px}
.tag strong{max-width:100%;width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;background:#131211f0;color:white;border-radius:0;box-shadow:none;padding:5px 4px;font-weight:730;line-height:1.2}
.tag>span{margin-top:4px;font-weight:700;font-size:.8125rem;letter-spacing:.05px;color:#f2fff9;text-shadow:none;white-space:nowrap}
.active .tag strong,.possible .tag strong{background:var(--accent);color:#191817}
.active .jersey .kit{filter:none}
.active .jersey:before{position:absolute;content:"";width:150%;height:110%;bottom:-4%;background:var(--panel);z-index:-1}
.flag,.in,.switch{position:absolute;right:-14px;top:6px;display:grid;place-items:center;border:2px solid var(--panel);width:21px;height:21px;border-radius:0;color:#220d12;background:#ff747e;font-size:.9375rem;font-weight:900}
.in,.switch{background:var(--accent);top:0;left:-14px}
.doubt{background:var(--gold)}
.bench{padding:12px 15px 16px;background:#191817;position:relative}
.benchHeading{color:#bfbebd;font-size:.8125rem;font-weight:680;position:absolute;left:21px;top:15px}
.reserves{display:flex;justify-content:space-evenly;gap:4px;margin:auto;position:relative;width:95%}
.reserve .jersey .kit{height:49px}
.reserve .tag strong{background:transparent;font-size:.9rem;box-shadow:none;padding:3px 1px}
.reserve .tag>span{color:var(--muted);margin:0;font-size:.8125rem;text-shadow:none}
.reserve.active .tag strong,.reserve.possible .tag strong{color:var(--accent)}
.benchNo{position:absolute;left:calc(50% - 44px);top:2px;padding:3px 4px;color:#d4d3d2;border-radius:0;font-size:.75rem;background:#343332;min-width:20px}
aside{display:grid;gap:20px;min-width:0}
.portrait{height:183px;position:relative;background:var(--panel);overflow:hidden;isolation:isolate}
.portrait:before,.portrait:after{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none}
.portrait:before{background:var(--panel)}
.portrait:after{background:var(--panel);mask-image:none}
.profileText{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:14px;padding:18px 22px;position:relative;height:100%;z-index:1;pointer-events:none}
.club{gap:6px;font-weight:570;font-size:.875rem;color:#f1f0ef;letter-spacing:-.12px}
.crest{object-fit:contain;display:inline-block}
.club img{margin-right:3px}
.titleName>span{font-size:1.25rem;line-height:1.1;font-weight:520;letter-spacing:-.45px}
.titleName h2{font-style:italic;font-size:2.25rem;font-weight:850;line-height:1.03;letter-spacing:-1.4px;overflow-wrap:anywhere;max-width:230px}
.titleName.long h2{font-size:1.52rem;max-width:190px}
.fitness{color:#97f7c7;font-weight:650;display:inline-flex;align-items:center;gap:5px;font-size:.8125rem;padding:5px 9px;border-radius:0;line-height:1;background:#16403596}
.fitness.hurt{color:#ffb2b5;background:#5b223c}
.fitness.warn{color:var(--gold);background:#5c4137}
.face,.bigshirt{position:absolute;right:-5%;bottom:-4px;width:51%;height:100%;object-fit:contain;object-position:center bottom;filter:none}
.bigshirt{right:2.5%;width:39%;bottom:-20px;transform:rotate(9deg)}
.bigshirt img{width:100%;height:100%}
.profileInner{padding:21px 21px 20px}
.stats{display:grid;grid-template-columns:.87fr 1fr 1.17fr;justify-content:space-between;padding:0 0 18px;border-bottom:1px solid var(--line)}
.stats div{display:flex;flex-direction:column;align-items:center;gap:5px;text-align:center}
.stats div+div{border-left:1px solid #3c3b3a}
.stats span{display:inline-flex;align-items:center;gap:4px;color:#cecdcc;font-size:.875rem;white-space:nowrap}
.stats svg,.estimate svg,.comparison h3 svg,.copy h3 svg{color:var(--accent)}
.stats b{font-size:1.57rem;letter-spacing:-.8px;line-height:1.2}
.subHead{margin:17px 0 11px;justify-content:space-between}
.subHead button{color:var(--muted);padding:4px}
.matches{display:flex;gap:9px}
.weekMatch{flex:1;display:flex;flex-direction:column;gap:4px;background:#2b2a29;border-radius:0;text-align:center;overflow:hidden;padding-top:7px}
.weekMatch small{font-size:.75rem;letter-spacing:.2px;font-weight:580}
.game{display:flex;align-items:center;justify-content:center;gap:6px;padding:0 2px 10px;border-bottom:3px solid var(--difficulty);font-size:.875rem;font-weight:710}
.game em{font-size:.8125rem;color:#c8c7c6;font-weight:520;font-style:normal}
.diff1{--difficulty:#2dd490}.diff2{--difficulty:#75dfa6}.diff3{--difficulty:#bcbbba}.diff4{--difficulty:#ff9a76}.diff5{--difficulty:#ec5f83}
.textButton{font-size:.875rem;color:var(--muted);font-weight:600}
.detail{width:100%;min-height:50px}
.more,.news{display:grid;gap:6px;background:#171615;padding:14px;font-size:.91rem;margin-bottom:12px;color:#dcdbda;border-radius:0}
.news{margin:15px 0 0;color:#ffc1a0}
.profile .actions .btn{flex:1;padding:0 9px}
.health{padding:20px 21px 12px}
.healthHead{gap:9px;margin-bottom:10px}
.health h2{font-size:1.15rem}
.number{font-weight:700;color:#c7c6c5}
.alertRow{width:100%;text-align:left;gap:12px;justify-content:flex-start;padding:10px 0;line-height:1.25}
.alertRow>span:nth-child(2){display:flex;flex-direction:column;gap:3px}
.alertRow strong{font-size:.952rem}
.alertRow small{font-weight:500}
.alertRow>svg{margin-left:auto;color:var(--dim)}
.alertIcon{display:grid;place-items:center;width:34px;height:34px;background:#fb64721a;color:var(--red);border-radius:0}
.alertIcon.caution{background:#ffb74718;color:var(--gold)}
.estimate{width:100%;border-top:1px solid var(--line);padding:14px 0 4px;margin-top:7px;justify-content:flex-start;font-size:.9375rem;font-weight:560}
.estimate b{margin-left:auto;font-size:1.0625rem}
footer{justify-content:space-between;padding:22px 0 32px;color:var(--muted);font-size:.8125rem}
footer button{font-size:.875rem;font-weight:550}
.spin{animation:spin 1.25s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.swapMsg,.banner,.explain{display:flex;align-items:center;gap:10px;padding:14px 18px;color:#efdbad;background:#30281b;font-size:.9375rem}
.swapMsg{background:#332d19;color:var(--accent);position:sticky;top:0;z-index:4}
.swapMsg button{margin-left:auto;text-decoration:underline}
.banner{border-radius:0;margin-bottom:16px}
.banner .textButton{color:inherit}
.list{padding:0 20px 16px}
.list h3{margin:15px 0 5px}
.listRow,.candidate{display:grid;align-items:center;text-align:left;gap:10px;width:100%;grid-template-columns:1.7fr 1.1fr .65fr .6fr .6fr;font-size:.9375rem;padding:10px;border-bottom:1px solid var(--line);font-weight:550}
.listRow>span:last-child,.listRow>strong{text-align:right}
.listRow:last-of-type{margin-bottom:15px}
.chosen{background:#ffd93116;color:var(--accent)}
.identity{display:flex;gap:12px;align-items:center;min-width:0}
.identity .kit{width:29px;height:39px;flex-shrink:0}
.identity strong,.identity small{display:block;overflow-wrap:anywhere}
.identity small{font-size:.8125rem;margin-top:2px;font-weight:500}
.red{color:var(--red)!important}.yellow{color:var(--gold)!important}
.pagePanel{padding:30px}
.heading{justify-content:space-between;gap:20px;margin-bottom:25px}
.heading h2{font-size:1.75rem;letter-spacing:-1px}
.heading p{margin-top:8px;max-width:750px}
.segments{display:flex;gap:25px;border-bottom:1px solid var(--line);overflow:auto;scrollbar-width:none}
.segments button{border-bottom:2px solid transparent;padding:13px 2px;flex-shrink:0;font-size:.9375rem;color:var(--muted)}
.segments button[aria-pressed=true]{border-color:var(--accent);color:var(--accent)}
.controls{margin:24px 0 16px;gap:12px}
.search,textarea{display:flex;padding:0 13px;align-items:center;gap:8px;background:#181716;border:1px solid #454443;color:var(--muted);flex:1}
.search:focus-within{border-color:var(--accent)}
input,textarea{background:transparent;color:#fff;width:100%;font-size:1rem;border:0;outline:0!important;padding:0}
input::placeholder,textarea::placeholder{color:#acabaa}
textarea{border:1px solid #454443;background:#181716;padding:10px;resize:vertical}
textarea:focus-visible{border-color:var(--accent)}
.explain{background:#2c2b2a;color:#d5d4d3;display:block;border-radius:0;margin:12px 0}
.explain svg{vertical-align:middle;margin-right:8px}
.explain a{color:#f7f6f5}
.candidate{grid-template-columns:minmax(145px,1.8fr) .65fr .8fr .75fr 1.05fr 1.16fr 1.3fr 1.3fr;padding:13px 0;gap:11px}
.rowTitles{font-weight:550;color:var(--muted);font-size:.86rem}
.candidate>span:not(.identity)>small{display:none}
.owner select{font-size:.875rem;min-height:39px;padding-left:10px}
.owner.free select{color:var(--positive);background:#113b36}
.owner.taken select{color:#ffbf96}
.candidate .btn{min-height:39px;padding:0 12px;font-size:.875rem}
.empty{text-align:center;padding:54px 12px;max-width:600px;margin:auto}
.empty>svg{color:var(--sky);margin:0 auto 14px}
.empty h3{font-size:1.25rem}
.empty p{margin:10px auto}
.empty>.btn{margin-top:14px}
.moreBtn{margin:22px auto 0;display:flex}
.picks,.comparison{max-width:850px;margin:auto}
.picks{gap:18px}
.picks>label{flex:1;display:grid;gap:7px;color:#cbcac9;font-size:.89rem;min-width:0}
.picks>label button,.picks select{color:#fff;justify-content:space-between}
.versus{margin-top:20px;background:var(--panel);border-radius:0;display:grid;grid-template-columns:1fr 36px 1fr;align-items:center;text-align:center;padding:24px 10px}
.compareOverview{display:flex;align-items:center;flex-direction:column;gap:5px;min-width:0;overflow-wrap:anywhere}
.compareOverview .kit{width:62px;margin-bottom:6px;filter:none}
.compareOverview span{color:#e1e0df;font-size:.9375rem}
.versus>b{font-weight:940;font-style:italic;color:var(--sky)}
.metric{display:grid;grid-template-columns:1fr .85fr 1fr;align-items:center;justify-items:center;text-align:center;padding:13px 0;gap:5px;border-bottom:1px solid var(--line);font-size:1rem}
.metric>span:nth-child(2),.metric>.pairGame+span{font-size:.9375rem;color:var(--muted)}
.metric>.r{grid-row:1;grid-column:3}
.pairGame span{display:flex;align-items:center;gap:7px;font-weight:620;border-bottom:3px solid var(--difficulty);padding-bottom:5px}
.metric.big b{font-size:1.5rem;color:var(--accent)}
.comparison h3,.copy h3{display:flex;gap:8px;align-items:center;margin:25px 0 6px}
.comparison h3{background:#2b2a29;padding:12px;border-radius:0}
.simActions{padding:20px 0 10px;gap:10px;justify-content:space-between}
.simActions strong{color:var(--accent)}
.trade{display:grid;grid-template-columns:1.1fr .4fr 1.1fr 1fr auto;border-top:1px solid var(--line);padding:20px 0;gap:12px;align-items:center}
.trade>div{display:grid;gap:8px}
.trade>svg{color:var(--sky)}
.trade .recheck{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between}
.savedWeeks{border-top:1px solid var(--line);padding-top:20px;flex-wrap:wrap;gap:10px;margin-top:24px}
.savedWeeks h3{width:100%}
dialog{background:var(--panel);padding:0;border:1px solid #4d4c4b;border-radius:0;color:white;max-width:min(94vw,520px);width:100%;max-height:90dvh;scrollbar-width:thin;overscroll-behavior:contain;box-shadow:none}
dialog::backdrop{background:#080706bd;backdrop-filter:none}
.dialogBody{padding:0 23px 24px}
.dialogBody>.profile{border:0}
.dialogTitle{justify-content:space-between;margin:0 -3px 0 0;gap:10px;position:sticky;top:0;padding:17px 0;background:var(--panel);z-index:3}
.iconBtn{width:35px;height:35px;border-radius:0;background:var(--panel2);color:#e0dfde;flex-shrink:0}
.dialogBody p,.copy p{margin:0 0 14px;font-size:.975rem}
.copy p:last-child{margin:0}
.copy h3:first-child{margin-top:2px}
.copy h3{color:white;margin-bottom:10px}
.key{display:flex;gap:10px;margin-bottom:15px}
.key span{border-bottom:4px solid var(--difficulty);padding:5px 16px;border-radius:0;background:#2b2a29}
.summary{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:20px}
.summary>div{display:flex;flex-direction:column;padding:14px;gap:5px;background:var(--panel2);border-radius:0}
.summary b{font-size:1.58rem}
.changes{align-items:flex-start;border-top:1px solid var(--line);padding:10px 0;gap:12px;font-size:.9375rem}
.changes>span{color:var(--muted);min-width:45px}
.end{justify-content:flex-end;margin-top:20px}
.menu{border-top:1px solid var(--line);margin:20px 0}
.menu button,.miniList button{width:100%;border-bottom:1px solid var(--line);justify-content:flex-start;gap:12px;text-align:left;padding:15px 0}
.menu button svg{color:var(--muted)}
.miniList button{justify-content:space-between;font-size:.953rem;padding:10px 3px}
.miniList h3{color:var(--sky);margin:20px 0 4px}
.miniList svg,.miniList button>span+span{color:var(--muted)}
.sticky{position:sticky;bottom:0;background:var(--panel);padding:13px 0;margin-bottom:-12px}
.chooseList{height:48dvh;overflow:auto;scrollbar-width:thin}
.search+p{margin-top:13px}
.toast{position:fixed;max-width:95vw;left:50%;transform:translateX(-50%);bottom:22px;padding:14px 15px 14px 20px;background:#3d3c3b;box-shadow:none;color:white;display:flex;align-items:center;gap:15px;border-radius:0;z-index:12;width:max-content;font-size:.9375rem}
.toast button{color:var(--accent)}
.toast button:last-child{color:#d4d3d2}
@media(hover:hover){
 .arrows button:not(:disabled):hover,.secondary:not(:disabled):hover,.seg button:hover,.iconBtn:hover,.listRow:not(:disabled):hover,.miniList button:hover,.menu button:hover{background:#3e3d3c}
 .primary:not(:disabled):hover{background:#ffe570}
 .auto:not(:disabled):hover{background:#ffe570}
 .player:not(:disabled):hover .jersey{transform:translateY(-4px)}
 .player:not(:disabled):hover .tag strong{outline:1px solid var(--accent)}
 .textButton:hover,nav button:hover,.sync:hover,.segments button:hover,footer button:hover,.estimate:hover,.alertRow:hover strong{color:var(--accent)}
}
@media(max-width:1160px){
 .wrap{width:calc(100% - 52px)}
 .bar{gap:14px}
 .right{gap:12px}
 nav{gap:20px}
 .dates{gap:20px;padding-left:18px}
 .lineTop{gap:17px}
 .round{gap:11px}
 h1{font-size:2rem}
 .tools .btn{padding:0 12px}
 .deadline{gap:7px}
 .layout{gap:16px;grid-template-columns:minmax(0,1.8fr) minmax(332px,1fr)}
 .profileInner{padding:18px 15px}
 .matches{gap:6px}
 .game{gap:4px}
 .health{padding:16px}
 .boardBar{padding:14px;gap:10px}
 .seg button{padding:0 9px}
 .stats span{font-size:.8125rem}
 .pagePanel{padding:22px}
 .candidate{font-size:.875rem;gap:6px}
 .candidate .btn{padding:0 9px}
 .candidate .btn svg{display:none}
 .identity{gap:8px}
 .candidate .select select{padding:0 27px 0 8px}
 .candidate .select svg{right:8px}
}
@media(max-width:1010px){
 .wrap{width:calc(100% - 36px)}
 .brand{font-size:1.35rem}
 .tools .btn span,.sync span{display:none}
 .tools .btn{width:42px;padding:0}
 .playerTile{width:86px}
 .benchHeading{position:static;text-align:center;margin-bottom:8px}
 .bench{padding:8px 8px 15px}
 nav{gap:16px}
 .seg button span{display:none}
 .seg button{width:40px}
 .portrait{height:171px}
 .titleName h2{font-size:2rem}
 .listRow{padding:10px 0;font-size:.875rem}
 .candidate{grid-template-columns:1.6fr .53fr .76fr .78fr .93fr 1fr 1.25fr 1.2fr}
}
@media(max-width:880px){
 .wrap{width:calc(100% - 36px);max-width:730px}
 .bar{height:65px}
 .right{gap:17px}
 .sync span,.tools .btn span,.seg button span{display:unset}
 .seg button,.tools .btn{width:auto;padding:0 11px}
 .layout{display:block}
 .sideProfile{display:none}
 .health{margin-top:16px}
 .pitch{height:clamp(478px,76vw,565px)}
 .boardBar{padding:13px 15px}
 .jersey .kit{height:clamp(56px,8.55vw,68px)}
 .lineTop{flex-wrap:wrap;gap:14px;justify-content:space-between;padding:22px 0;min-height:133px}
 .dates{order:3;width:100%;padding:0;border:none;gap:24px}
 .deadline>div{display:flex;align-items:center;gap:8px}
 .deadline strong{margin:0;font-size:.875rem}
 .deadline svg{height:16px;width:16px}
 aside{display:block}
 nav{position:fixed;bottom:0;left:0;width:100%;justify-content:space-around;gap:0;z-index:9;box-shadow:none;background:#141312f7;backdrop-filter:none;border-top:1px solid var(--line);padding-bottom:env(safe-area-inset-bottom)}
 nav button{height:65px;flex-direction:column;gap:4px;font-size:.8125rem;flex:1}
 nav button.on:after{top:-1px;bottom:auto;left:28%;right:28%;height:2px}
 nav button b{position:absolute;top:4px;right:17%;background:var(--accent);color:#1b1a19}
 body{padding-bottom:calc(65px + env(safe-area-inset-bottom))}
 .toast{bottom:calc(80px + env(safe-area-inset-bottom))}
 .candidate{grid-template-columns:repeat(4,1fr);gap:12px 8px;padding:16px 0}
 .candidate>.identity{grid-column:span 2;font-size:1rem}
 .candidate>span:nth-child(6){grid-column:3/5;grid-row:1;text-align:right;color:var(--muted)}
 .candidate .select,.candidate .btn{grid-column:span 2}
 .candidate>span:not(.identity)>small{display:block;font-size:.78rem;margin-bottom:3px}
 .candidate .btn svg{display:block}
 .candidate.rowTitles{display:none}
 .heading{flex-wrap:wrap;gap:14px}
 .controls{flex-wrap:wrap;gap:8px}
 .controls .search{flex:0 0 100%}
 .controls .select{flex:1}
 .trade{grid-template-columns:1fr 26px 1fr;gap:14px}
 .trade>button{grid-column:3}
 .game{gap:6px}
 .profileText{padding-left:20px}
 .portrait{height:185px}
 .dialogBody .profile{margin:0 -8px}
 .profileInner{padding-bottom:0}
}
@media(max-width:610px){
 .wrap{width:calc(100% - 24px)}
 .bar{height:60px;padding:0 4px}
 .brand{font-size:1.28rem;gap:7px;letter-spacing:-.75px}
 .brand svg{width:30px}
 .avatar{width:33px;height:33px;font-size:.813rem}
 .right{gap:12px}
 .sync{font-size:.813rem;gap:5px}
 .lineTop{padding:23px 2px 20px;gap:12px;min-height:0}
 h1{font-size:clamp(1.72rem,7.6vw,2.2rem);letter-spacing:-.05em}
 .arrows button{width:32px;height:33px}
 .tools .btn,.tools .btn span{font-size:.85rem}
 .tools .btn{min-height:37px;padding:0 10px}
 .tools .btn span,.seg button span{display:none}
 .tools{gap:7px}
 .dates{gap:8px;justify-content:space-between}
 .deadline{gap:6px;flex:1}
 .deadline>div{display:block}
 .deadline strong{margin-top:3px;font-size:.82rem}
 .deadline small{font-size:.75rem}
 .deadline svg{width:15px;height:15px}
 .card{border-radius:0}
 .boardBar{gap:8px;padding:10px}
 .seg{padding:3px}
 .seg button{height:31px;width:34px;padding:0}
 .formation select{font-size:.875rem;padding:0 26px 0 8px;min-height:37px}
 .formation svg{right:7px;width:14px}
 .auto{padding:0 10px;gap:6px;font-size:.84rem;min-height:37px}
 .auto svg{width:15px}
 .pitch{height:clamp(395px,101vw,495px);padding:14px 0 8px}
 .field{width:105%;left:-2.5%}
 .count3,.count4,.count5{width:100%}
 .playerTile{width:clamp(69px,20.8vw,90px)}
 .count5 .playerTile{width:19%}
 .jersey .kit{height:clamp(44px,12vw,57px)}
 .tag strong,.reserve .tag strong{font-size:.8125rem;letter-spacing:-.3px;padding:4px 2px;border-radius:0;line-height:1.17}
 .count5 .tag strong{font-size:.75rem}
 .tag>span,.reserve .tag>span{margin-top:3px;font-size:.75rem;letter-spacing:0}
 .reserve .tag>span{margin:0}
 .reserve .jersey .kit{height:39px}
 .reserves{width:100%}
 .bench{padding:8px 3px 12px}
 .benchHeading{margin-bottom:6px;font-size:.75rem}
 .benchNo{left:0;font-size:.75rem;padding:2px;min-width:16px}
 .flag,.in{height:18px;width:18px;right:-10px;top:1px;font-size:.8rem}
 .switch,.in{right:auto;left:-12px}
 .health{padding:16px}
 .list{padding:0 10px 10px}
 .listRow{gap:4px;grid-template-columns:1.6fr 1fr .57fr .53fr .45fr;font-size:.8125rem}
 .listRow .kit{display:none}
 .listRow .identity small{font-size:.75rem}
 .listRow .identity strong{font-size:.875rem}
 .listRow>span:nth-child(2){font-size:.75rem}
 .swapMsg,.banner{font-size:.875rem;padding:11px}
 .pagePanel{padding:17px 14px}
 .heading h2{font-size:1.45rem}
 .heading p,.pagePanel p{font-size:.9375rem}
 .segments{gap:18px}
 .controls .select select{padding-left:9px;font-size:.844rem;padding-right:25px}
 .controls .select svg{right:7px}
 .picks{gap:8px}
 .picks select,.picks button{font-size:.875rem;padding-left:9px;padding-right:27px;text-overflow:ellipsis}
 .picks button{padding-right:9px}
 .picks>label{font-size:.8125rem}
 .versus{padding:18px 4px;grid-template-columns:1fr 26px 1fr}
 .versus h2{font-size:1.125rem}
 .compareOverview .kit{width:46px}
 .compareOverview span,.compareOverview small{font-size:.75rem}
 .metric{font-size:.875rem;gap:6px;grid-template-columns:1fr .84fr 1fr}
 .metric>span:nth-child(2),.metric>.pairGame+span{font-size:.8125rem}
 .metric select{font-size:.8125rem;padding:0 20px 0 6px}
 .metric .select svg{right:4px;width:14px}
 .simActions{flex-direction:column}
 .end{flex-wrap:wrap}
 .end .btn{font-size:.875rem;padding:0 10px}
 .pairGame span{gap:4px;font-size:.813rem}
 .empty{padding:30px 5px}
 .dialogBody{padding:0 16px 18px}
 .dialogTitle{padding:11px 0}
 .dialogTitle h2{font-size:1.14rem}
 .dialogBody .profile{margin:0 -6px}
 .profileInner{padding:16px 4px 0}
 .profileText{padding:14px}
 .portrait{height:165px}
 .titleName h2{font-size:1.9rem}
 .club{font-size:.8125rem}
 .game{gap:4px;font-size:.8125rem}
 .game img{width:20px;height:20px}
 .game em{font-size:.75rem}
 .profile .actions .btn{padding:0 6px;gap:5px;font-size:.855rem}
 .actions .btn svg{width:15px}
 footer{padding:18px 0 24px;flex-wrap:wrap;gap:9px;font-size:.75rem}
}
@media(max-width:375px){
 .deadline svg,.auto svg,.profile .actions .btn svg,.candidate .btn svg{display:none}
 .deadline strong{font-size:.776rem}
 .playerTile{width:23%}
 .auto{font-size:.795rem;padding:0 6px}
 .tag strong,.reserve .tag strong{font-size:.75rem}
 .boardBar{gap:5px;padding:9px 6px}
 .btn{padding:0 9px}
 .stats span{font-size:.75rem}
 .stats span svg{width:11px}
 .club{font-size:.75rem}
 .titleName h2{font-size:1.7rem}
 .game{flex-wrap:wrap}
 .formation select{padding:0 22px 0 7px}
 .identity .kit{width:25px}
 .sync span{display:none}
}
@media(max-width:350px){
 .lineTop{column-gap:7px}
 .round{gap:7px}
 .round h1{font-size:1.53rem}
 .tools{gap:5px}
 .tools .btn{padding:0 9px}
}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
.upload{display:inline-flex;align-items:center;cursor:pointer;margin-bottom:14px;position:relative;overflow:hidden}
.upload input{position:absolute;inset:0;opacity:0;cursor:pointer}
.upload:focus-within{outline:2px solid var(--accent)}
.banner .textButton{text-decoration:underline}
.copy textarea{margin-bottom:12px}
/* League and verified availability */
.miniLeague,.waiverLink,.ladderHead,.leagueHero,.leagueName,.shortHeading,.shortHeading h3,.sug,.teamHead,.squadList button,.dealRow div,.leagueNote{display:flex;align-items:center}
.miniLeague,.waiverLink{width:100%;justify-content:flex-start;gap:9px;color:var(--sky);font-size:.9375rem}
.miniLeague{border-bottom:1px solid var(--line);padding:0 0 15px;margin-bottom:16px}
.miniLeague strong{color:white;font-size:1.025rem}
.miniLeague>span{margin-left:auto;font-size:.875rem;color:#c9c8c7;font-weight:550}
.miniLeague svg:last-child,.waiverLink svg:last-child{color:var(--dim)}
.waiverLink{padding:16px 0 0;border-top:1px solid var(--line);color:var(--accent)}
.waiverLink svg:last-child{margin-left:auto}
.leagueHero{justify-content:space-between;gap:15px;padding:26px 29px;background:var(--panel);border-color:#484746}
.leagueName{gap:17px;min-width:0}
.leagueName>svg{width:48px;height:48px;color:var(--sky);padding:11px;background:#c8c7c619;border-radius:0}
.leagueName h2{margin-top:4px;font-size:1.35rem;overflow-wrap:anywhere}
.leagueName small{color:#d7d6d5;font-size:.9rem}
.leagueStats{display:grid;grid-template-columns:repeat(4,1fr)}
.leagueStats div{text-align:center;min-width:96px;padding:0 10px}
.leagueStats div+div{border-left:1px solid #484746}
.leagueStats b,.leagueStats span{display:block}
.leagueStats b{font-size:1.52rem;letter-spacing:-.6px}
.leagueStats span{color:#c1c0bf;font-size:.875rem;margin-top:4px}
.leagueStats div:first-child b{color:var(--accent)}
.leagueGrid{display:grid;grid-template-columns:1.48fr 1fr;align-items:start;gap:20px;margin-top:20px}
.ladder,.clubPanel{padding:23px}
.ladderHead,.teamHead,.shortHeading{justify-content:space-between;gap:10px}
.ladderHead{margin-bottom:14px}
.ladderHead small{font-size:.875rem}
.ladderRow{display:grid;grid-template-columns:30px minmax(0,1fr) 66px 64px 65px 16px;align-items:center;gap:10px;text-align:right;border-bottom:1px solid var(--line);padding:17px 11px;width:100%;font-weight:530;font-size:.96875rem}
.ladderRow.chosen{border-radius:0;border-bottom:1px solid transparent}
.ladderRow.head{font-size:.84rem;padding-top:8px;color:var(--muted);padding-bottom:11px}
.ladderRow>span:first-child,.ladderRow>b:first-child,.ladderRow>span:nth-child(2){text-align:left}
.sideName{font-weight:650;letter-spacing:-.12px;overflow-wrap:anywhere}
.sideName em{padding:2px 6px;background:#ffda261c;color:var(--accent);font-style:normal;font-size:.75rem;margin-left:7px;border-radius:0}
.ladderRow svg{color:#9b9a99}
.leagueNote{font-size:.86rem;gap:9px;padding:16px 0}
.clubPanel{padding-top:8px}
.teamHead{margin-top:21px}
.teamHead h2{font-size:1.24rem;overflow-wrap:anywhere}
.teamHead span{color:var(--accent);font-weight:690;font-size:.9375rem;white-space:nowrap}
.sideDescription{font-size:.8875rem;margin:8px 0 16px}
.squadList h3{color:var(--sky);font-size:.9rem;padding:14px 0 5px}
.squadList button{width:100%;text-align:left;border-bottom:1px solid var(--line);gap:11px;justify-content:flex-start;padding:11px 0}
.squadList button>small{margin-left:auto;font-weight:540}
.squadList b{min-width:32px;text-align:right}
.squadList svg{color:var(--dim)}
.movesTitle{margin-top:20px}
.dealRow{border-bottom:1px solid var(--line);padding:12px 0}
.dealRow div{margin-top:6px;gap:8px;font-weight:670;flex-wrap:wrap}
.dealRow span{color:var(--red);font-size:.86rem}
.dealRow span+span{margin-left:13px}
.shortList{background:var(--panel);padding:19px 20px;margin:0 0 14px;border:1px solid var(--line);border-radius:0}
.shortHeading h3{gap:8px;font-size:1.02rem}
.shortHeading h3 svg,.shortHeading .textButton{color:var(--sky)}
.sugGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;margin:16px 0 10px}
.sug{background:var(--surface);color:var(--theme-text);border:1px solid var(--line);padding:14px 15px;border-radius:0;gap:12px;justify-content:flex-start;text-align:left}
.sug .kit{width:34px}
.sug span{display:grid;gap:3px;min-width:0}
.sug strong{font-size:1rem;overflow-wrap:anywhere}
.sug small{font-weight:540}
.sug b{margin-left:auto;color:var(--positive);font-size:1rem;white-space:nowrap}
.sug svg{color:var(--dim)}
.shortList>small{display:block;font-size:.86rem;line-height:1.45}
.marketNotes{padding:2px 0 10px;font-size:.875rem}
.ownerBadge{display:inline-flex;gap:4px;text-align:left;align-items:center;justify-self:start;background:#3b3a39;padding:6px 10px;border-radius:0;color:#e5e4e3;font-weight:640;overflow-wrap:anywhere;font-size:.85rem;max-width:100%}
.ownerBadge.free{color:#97efbd;background:#183b31}
.metric .ownerBadge{justify-self:center;text-align:center}
.ownerBadge.locked{color:var(--gold)}
@media(hover:hover){
 .ladderRow:not(.head):hover,.sug:hover,.squadList button:hover{background:#3f3e3d}
 .sug:hover{background:var(--panel2);border-color:var(--accent)}
 .miniLeague:hover strong{color:var(--accent)}
}
@media(min-width:881px) and (max-width:1160px){
 nav{gap:16px}
 nav button{font-size:.88rem;gap:6px}
 .bar{gap:10px}
 .brand{font-size:1.26rem;gap:6px}
 .brand svg{width:30px}
 .sync span{display:none}
 .leagueGrid{grid-template-columns:1.35fr 1fr;gap:15px}
 .ladderRow{grid-template-columns:20px minmax(0,1fr) 36px 42px 54px 16px;gap:8px;padding:16px 7px}
 .ladder,.clubPanel{padding:18px}
 .sug{padding:13px;gap:9px}
 .candidate .ownerBadge{padding:5px 7px;font-size:.8125rem}
}
@media(max-width:880px){
 .leagueHero{align-items:stretch;flex-direction:column;padding:20px;gap:20px}
 .leagueGrid{grid-template-columns:1fr;gap:14px;margin-top:14px}
 .sugGrid{grid-template-columns:1fr;gap:8px}
 .sug{padding:10px 14px}
 .sug .kit{width:29px}
 .candidate .ownerBadge{grid-column:span 2;max-width:100%;justify-self:start}
 nav button{min-width:0;flex:1 1 0;font-size:.79rem;letter-spacing:-.12px}
 nav button:nth-child(3){flex-grow:1.24}
 nav button:nth-child(4){flex-grow:1.1}
 nav button:nth-child(5){flex-grow:.79}
 nav button b{right:4%;top:4px}
}
@media(max-width:610px){
 .leagueHero{padding:16px 10px;gap:17px}
 .leagueName{padding:0 5px;gap:11px}
 .leagueName>svg{width:39px;height:39px;padding:8px}
 .leagueName h2{font-size:1.05rem;letter-spacing:-.28px}
 .leagueName small{font-size:.79rem}
 .leagueStats div{min-width:0;padding:0 2px}
 .leagueStats b{font-size:1.26rem}
 .leagueStats span{font-size:.75rem}
 .ladder,.clubPanel{padding:16px 13px}
 .clubPanel{padding-top:3px}
 .ladderRow{grid-template-columns:17px minmax(0,1fr) 29px 35px 43px 12px;padding:15px 2px;gap:6px;font-size:.865rem}
 .ladderRow.head{font-size:.77rem}
 .sideName em{padding:0;background:none;margin-left:4px}
 .ladderHead h2,.teamHead h2{font-size:1.1rem}
 .ladderRow svg{width:13px}
 .leagueNote{font-size:.8125rem;align-items:flex-start}
 .shortList{padding:12px}
 .sugGrid{margin:12px 0}
 .sug{padding:9px 10px;gap:8px}
 .sug strong,.sug b{font-size:.9rem}
 .sug .kit{width:26px}
 .shortHeading h3{font-size:.95rem}
 .shortList>small{font-size:.81rem}
 .marketTabs{display:grid;grid-template-columns:1fr 1fr;gap:3px;border:0}
 .marketTabs button{padding:9px 4px;min-height:44px;border-radius:0;border:1px solid var(--line);background:var(--panel2);font-size:.84rem}
 .marketTabs button[aria-pressed=true]{background:var(--accent);color:var(--ink);border-color:var(--accent)}
 .marketNotes{font-size:.81rem}
 .ownerBadge{font-size:.8rem;padding:6px}
 .miniLeague{gap:6px}
 .miniLeague>span{font-size:.82rem}
}
@media(max-width:375px){
 nav button{font-size:.75rem;letter-spacing:-.5px}
 .ladderRow{gap:4px;font-size:.79rem;grid-template-columns:16px minmax(0,1fr) 26px 33px 42px 10px}
 .sug svg{display:none}
 .sug strong,.sug b{font-size:.85rem}
}
.impact{background:#2c2b2a;border:1px solid #4a4948;border-radius:0;margin-top:21px;padding:18px}
.impactHead{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
.impact .impactHead h3{margin:0;background:none;padding:0;display:flex;gap:8px;align-items:center}
.impactHead svg{color:var(--sky)}
.impact p{font-size:.875rem;margin:6px 0 15px;color:#cccbca}
.weeks{display:flex;gap:10px}
.weeks>div{border-radius:0;background:#1e1d1c;flex:1;display:grid;gap:5px;text-align:center;padding:12px 5px}
.weeks strong{font-size:1.075rem}
@media(max-width:610px){
 .impact{padding:13px 10px}
 .impact .impactHead h3,.impactHead b{font-size:.88rem}
 .weeks{gap:5px}
 .weeks>div{padding:9px 2px}
 .weeks small{font-size:.75rem}
 .weeks strong{font-size:.91rem}
}
.bell{position:relative;width:36px;height:40px;color:#e4e3e2;flex:none}
.bell i,.bell b{position:absolute;right:0;top:4px;border-radius:0;background:var(--accent);color:#191817;font-size:11px;font-weight:800;min-width:16px;padding:0 3px}
.bell i{width:9px;min-width:0;height:9px;background:var(--gold);right:4px;top:7px}
.newsTip,.newsItem{display:flex;align-items:center;gap:12px;border-radius:0;padding:13px 15px;background:#31302f;text-align:left;font-size:.9rem;width:100%}
.newsTip{margin-bottom:16px;color:var(--accent);border:1px solid #51533b}
.newsTip span{flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;color:#f8f4e4}
.newsHead{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.inbox{display:grid;gap:9px;overflow-wrap:anywhere}
.inbox h3{margin:12px 0 4px}
.inbox small{display:block;color:var(--muted);line-height:1.55}
.newsItem{align-items:flex-start;background:var(--panel2)}
.newsItem strong{display:block;padding:3px 0}
.newsItem.seen{background:transparent;color:var(--muted)}
.dotMark{background:var(--accent);flex:0 0 7px;height:7px;border-radius:0;margin-top:6px}
.seen .dotMark{background:var(--dim)}
.cautionItem{background:#332c23;color:var(--gold)}
.cautionItem svg{margin-top:5px;flex:none}
.cautionItem small{color:#efddc7}
.newsActions{position:sticky;bottom:0;background:var(--panel);padding:12px 0;justify-content:space-between}
@media(max-width:460px){.bar .right{gap:6px}.bar .sync{display:none}.newsActions .btn{font-size:13px;padding:0 12px}}

/* Trades between managers */
.swapNav,.swapSwitch{display:inline-flex;gap:4px;background:#141312;border:1px solid #403f3e;border-radius:0;padding:4px;max-width:100%}
.swapNav{margin:0 0 24px;min-width:min(100%,360px)}
.swapNav button,.swapSwitch button{min-height:39px;flex:1;font-size:.925rem;padding:0 17px;white-space:nowrap;border-radius:0;color:#b6b5b4}
.swapNav button[aria-pressed=true]{background:var(--accent);color:#191817}
.swapSwitch button{padding:0 15px;font-size:.87rem;min-height:34px}
.swapSwitch button[aria-pressed=true]{background:#434241;color:#f2f1f0}
.swapTitle,.swapSettings,.swapCount,.swapTop,.swapVerdict,.swapFooter,.swapPlayer>div:first-child{display:flex;align-items:center;justify-content:space-between;gap:10px}
.swapTitle,.swapSettings{flex-wrap:wrap}
.swapTitle h3{font-size:1.33rem;letter-spacing:-.6px}
.swapTitle p{font-size:.89rem;color:var(--muted);margin-top:4px}
.swapClock,.swapCount button{display:flex;align-items:center;gap:7px;font-size:.84rem;color:var(--muted)}
.swapSettings{margin:20px 0 15px}
.swapFilters{display:grid;grid-template-columns:1fr 1.2fr 1fr 1fr;gap:12px}
.offerLabel{display:grid;gap:6px;min-width:0;color:var(--muted);font-size:.83rem;font-weight:560}
.offerLabel select,.offerLabel input{min-width:0;color:white;text-overflow:ellipsis}
.offerLabel select option{background:var(--panel2)}
.offerLabel .search{min-width:0;height:43px}
.offerLabel .search>svg{flex:none}
.swapHelp{margin-top:16px;display:flex;align-items:flex-start;gap:8px;color:#c2c1c0;font-size:.85rem}
.swapHelp svg{color:var(--sky);flex-shrink:0;margin-top:2px}
.swapHelp button,.tradeLogic a,.swapDetail summary{display:inline;color:#d3d2d1;font-size:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
.swapCount{padding:18px 0 10px}
.swapCount b{font-size:.94rem;font-weight:660}
.swapCount button{min-height:34px;padding:0 10px;border:1px solid #525150;border-radius:0;color:#dddcdb}
.swapCount button[aria-pressed=true],.swapStar[aria-pressed=true]{color:var(--accent);background:#ffda2612}
.swapGrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.swapCard{background:#262524;border:1px solid #434241;border-radius:0;min-width:0;overflow:hidden;display:flex;flex-direction:column}
.swapCard.swapGood{border-color:#736636}
.swapCard:focus-within,.swapCard:hover{border-color:#afaead}
.swapTop{padding:7px 10px 3px 18px;color:#c9c8c7;font-size:.9rem;font-weight:630;overflow-wrap:anywhere;line-height:1.22}
.swapStar{flex:none;width:39px;height:39px;color:var(--muted);border-radius:0}
.swapStar:hover{background:#ffffff0e;color:white}
.swapOpen{width:100%;padding:0 18px 14px;display:flex;flex-direction:column;align-items:stretch;gap:13px;text-align:left;flex:1;font-weight:500}
.swapOpen:focus-visible{outline-offset:-4px}
.swapPair,.swapTotals{display:grid;align-items:center;position:relative}
.swapPair{grid-template-columns:repeat(2,minmax(0,1fr));gap:44px;flex:1}
.swapPair>div{min-width:0;align-self:start}
.swapPair>div>div{margin-top:7px}
.swapPair>svg{position:absolute;left:50%;top:calc(50% + 10px);transform:translate(-50%,-50%);color:var(--sky)}
.swapPair>div>small,.swapTotals small{display:block;font-size:.81rem;color:#b8b7b6}
.swapPair .identity{gap:10px;line-height:1.25}
.swapPair .identity>span{min-width:0}
.swapPair .identity .kit{display:block;width:35px;height:43px}
.swapPair .identity strong{font-size:1.03rem;letter-spacing:-.3px}
.swapPair .identity small{font-size:.77rem;margin-top:3px}
.swapTotals{grid-template-columns:1fr 1fr 1fr;gap:4px;background:#191817;border-radius:0;padding:12px 3px;text-align:center;font-variant-numeric:tabular-nums}
.swapTotals>span+span{border-left:1px solid #403f3e}
.swapTotals strong{display:block;margin-top:3px;font-size:1.13rem;letter-spacing:-.4px}
.swapTotals .chance{color:#d0cfce}
.swapVerdict{font-size:.83rem;line-height:1.3;color:var(--muted)}
.swapVerdict>span{display:flex;gap:3px;align-items:center;color:#f2f1f0}
.swapDetail{font-size:.91rem}
.swapDetail .swapPair{margin:5px 0 15px}
.swapDetail h3{margin:21px 0 9px}
.swapDetail p,.tradeLogic p{font-size:.91rem;line-height:1.52;color:#cac9c8;margin-bottom:11px}
.swapDetail p b,.tradeLogic b{color:#fcfbfa}
.swapDetail .altBox,.swapPitch{background:#2f2e2d;border-radius:0;padding:12px 14px}
.swapFactors,.swapGames{display:flex;flex-wrap:wrap;gap:6px;margin:9px 0}
.swapFactors span{font-size:.78rem;border:1px solid #484746;padding:5px 7px;border-radius:0}
.swapDetail details{margin-top:10px;font-size:.83rem}
.swapDetail summary{display:list-item;list-style-position:inside;margin-bottom:10px}
.simTable>div{display:grid;grid-template-columns:.8fr 1.8fr 1.25fr .85fr;gap:4px;border-bottom:1px solid var(--line);padding:9px 0;text-align:right;font-size:.88rem;font-variant-numeric:tabular-nums}
.simTable>div>:first-child{text-align:left}
.swapPlayer{border-top:1px solid var(--line);padding:12px 0 4px}
.swapPlayer>div>b{white-space:nowrap;font-size:.87rem}
.swapPlayer>small{display:block;margin-top:6px}
.swapGames>span{display:grid;gap:3px;font-size:.74rem}
.swapGames>span>span{background:var(--difficulty,#d6d5d4);font-weight:700;border-radius:0;padding:3px 6px;color:#141312}
.swapFooter{margin:14px -2px -1px;background:var(--panel);position:sticky;bottom:0;padding:12px 0}
.swapFooter .swapStar{border:1px solid var(--line);width:44px;height:44px}
.swapDetail .swapFooter .btn{min-height:44px;flex:1}
.swapPitch{user-select:text}
.dialogTitle h2{overflow-wrap:anywhere}
@media(max-width:990px){
 .swapFilters{grid-template-columns:repeat(2,minmax(0,1fr))}
 .swapOpen{padding:0 12px 12px}
 .swapPair{gap:30px}
 .swapPair .identity{gap:6px}
 .swapPair .identity .kit{width:27px;height:35px}
 .swapPair .identity strong{font-size:.91rem}
 .swapTotals strong{font-size:1rem}
}
@media(max-width:880px){
 .swapGrid{grid-template-columns:minmax(0,1fr)}
 .swapOpen{padding:0 17px 15px}
 .swapTitle p{font-size:.85rem}
}
@media(max-width:580px){
 .swapNav{width:100%;margin-bottom:18px}
 .swapNav button{font-size:.86rem;padding:0 4px;gap:5px}
 .swapSettings{gap:7px;margin:15px 0}
 .swapSwitch{display:flex;flex:1 0 100%}
 .swapSwitch button{padding:0 7px;min-height:34px}
 .swapFilters{gap:9px}
 .offerLabel .select select,.offerLabel .search{min-height:42px;font-size:.83rem;padding-left:9px}
 .offerLabel .search{padding:0 7px;gap:4px}
 .offerLabel .search input{font-size:16px;width:100%;min-width:0}
 .offerLabel .search input::placeholder{font-size:.81rem}
 .swapPair .identity .kit{width:24px;height:31px}
 .swapPair .identity small{font-size:.67rem}
 .swapOpen{padding:0 10px 11px;gap:11px}
 .swapTop{padding:2px 4px 0 11px;font-size:.81rem}
 .swapTotals small,.swapPair>div>small,.simTable small{font-size:.7rem}
 .swapVerdict,.swapCount button,.swapCount b,.swapHelp,.swapClock{font-size:.78rem}
 .swapCount button{padding:0 7px}
 .swapTitle h3{font-size:1.13rem}
 .swapDetail p,.tradeLogic p,.swapTitle p{font-size:.86rem}
 .swapTotals strong{font-size:.94rem}
 .swapTotals{padding:9px 0;gap:1px}
 .swapPair{gap:24px}
 .swapPair>svg{width:14px}
 .swapPair .identity strong{font-size:.86rem}
 .simTable>div{font-size:.78rem}
}
@media(max-width:365px){
 .swapNav button svg,.offerLabel .search>svg,.swapVerdict svg{display:none}
 .swapPair .identity{flex-direction:column;align-items:flex-start}
 .swapPair .identity strong{font-size:.81rem}
 .swapTotals strong{font-size:.82rem}
 .swapTotals small,.simTable small{font-size:.65rem}
 .simTable>div{font-size:.72rem}
 .swapVerdict,.swapCount b,.swapCount button{font-size:.73rem}
}
.swapCount{flex-wrap:wrap;gap:7px}
.swapTools{display:flex;gap:7px;flex-wrap:wrap}
.heldSummary{display:flex;text-align:left;color:var(--sky);font-size:.85rem;margin:0 0 10px}
.keepList{display:grid;gap:6px}
.keepList button{justify-content:space-between;text-align:left;border:1px solid var(--line);border-radius:0;padding:8px 12px}
.keepList button[aria-pressed=true]{border-color:#9d8736;background:#333122}
.keepList button>span:last-child{display:grid;place-items:center;border:1px solid #81807f;border-radius:0;width:23px;height:23px;flex:none}
.keepList button[aria-pressed=true]>span:last-child{background:var(--accent);color:#0e0d0c}
@media(max-width:480px){.swapTools{width:100%}.swapTools button{flex:1;min-height:38px}.swapCount{margin-bottom:2px}.swapCount b{font-size:.86rem}.offerLabel .select select{padding-right:19px}}
@media(max-width:320px){body{min-width:0}.swapPair .identity small{font-size:.65rem}.swapSwitch button{font-size:.8rem;padding:0 3px}.swapClock{font-size:.735rem}}

.cupSignal{margin:14px 0;padding:12px;border:1px solid #6d5a2d;border-radius:0;background:#f7d35b0d;overflow-wrap:anywhere}
.cupSignal>div{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:5px 12px}
.cupSignal strong,.cupSignal>div>span,.cupSignal a{color:#f5d266}
.cupSignal>div>span,.cupSignal small{font-size:.875rem}
.cupSignal p{margin:4px 0;font-size:.875rem}
.cupSignal small{display:block;margin-top:6px}
.cupSignal a{text-decoration:underline}

/* Compact, expandable comparison immediately above the pitch. */
.squadSources{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:0 0 10px;align-items:start}
.squadSource{padding:0}
.squadSource.squadPlan{border-left:2px solid var(--accent)}
.squadSource summary{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:8px;cursor:pointer;list-style:none;padding:8px 11px;min-height:48px}
.squadSource summary::-webkit-details-marker{display:none}
.squadSource summary:focus-visible{outline:2px solid var(--accent);outline-offset:-3px}
.squadSource summary>svg{color:var(--muted)}
.squadSource[open] summary>svg:last-child{transform:rotate(180deg)}
.squadSourceText{min-width:0;display:grid;gap:2px}
.squadSourceText>strong{font-size:.9375rem}
.squadSourceText>span{font-size:.8125rem;line-height:1.25;color:var(--muted)}
.squadSourceText>.squadWarning{color:var(--gold)}
.squadSourceText time{font-variant-numeric:tabular-nums}
.squadSourceBody{border-top:1px solid var(--line);padding:8px 11px 11px}
.squadSourceBody p{margin:0 0 6px;font-size:.875rem;overflow-wrap:anywhere}
.squadSourceBody h3{font-size:.875rem;margin-top:9px}
.squadSourceBody ul{margin:5px 0 0;padding:0;list-style:none;display:flex;flex-wrap:wrap;gap:5px}
.squadSourceBody li{background:var(--panel2);padding:4px 7px;font-size:.875rem}
@media(max-width:610px){
 .squadSources{gap:6px}
 .squadSource summary{gap:5px;padding:7px 8px}
 .squadSource summary>svg:first-child{display:none}
 .squadSource summary{grid-template-columns:minmax(0,1fr) auto}
 .squadSource summary>svg:last-child{width:14px;height:14px}
}

/* Matchday dashboard: solid surfaces, restrained accents, readable numbers. */
:root{--bg:#131211;--panel:#1c1b1a;--panel2:#262524;--line:#3f3e3d;--rim:#3f3e3d;--surface:#181716;--radius:0;--accent:#f5d44d}
body{background:var(--bg)}
body::before,.portrait::before,.portrait::after,.active .jersey::before,.pitch::before{display:none}
header,nav{background:#181716;box-shadow:none;backdrop-filter:none}
h1,.brand,.titleName h2{font-style:normal;text-shadow:none;letter-spacing:-.035em}
h1{font-weight:760}
.brand{font-weight:800}
.lineTop,main.wrap>.lineTop{min-height:116px}
.card,.seg button[aria-pressed=true],.tag strong,.tools .secondary,.arrows{box-shadow:none;backdrop-filter:none}
.portrait,.versus,.leagueHero,.shortList{background:#232221}
.dates{border-color:var(--line);text-shadow:none}
.deadline>svg,.active .jersey .kit{filter:none}
.tag strong{border-radius:0}
.btn,.select select,.search,.seg,textarea,dialog,.shortList,.versus{border-radius:0}
.seg{background:#181716}
.select select,.secondary,.tools .secondary,.arrows{background:var(--panel2);border-color:var(--line)}
.planReport{margin:18px 0 24px;border-block:1px solid var(--line);padding:16px 0;display:grid;gap:12px}
.planReportTitle{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
.planReportTitle h3{font-size:1.15rem;margin-bottom:4px}
.planReportTitle>strong{font-size:1.35rem;white-space:nowrap;font-variant-numeric:tabular-nums}
.planReport p{font-size:.9375rem}
.planTableScroll{overflow:auto}
.planTable{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums;text-align:right;font-size:.9375rem}
.planTable th,.planTable td{padding:10px 8px;border-bottom:1px solid var(--line);white-space:nowrap}
.planTable th:first-child{text-align:left;white-space:normal;min-width:92px}
.planTable thead{color:var(--muted);background:var(--surface)}
.planTable small{display:block;font-weight:500;margin-top:3px}
.clubExposure{border-top:1px solid var(--line);padding-top:12px}
.clubExposure summary{cursor:pointer;font-weight:700}
.clubExposure p{margin:8px 0 0}
.clubExposure ul{list-style:none;padding:0;margin:8px 0 0;display:grid;gap:0}
.clubExposure li{display:flex;justify-content:space-between;gap:8px 20px;flex-wrap:wrap;padding:9px 0;border-top:1px solid var(--line);font-size:.9rem}
.clubExposure li span{color:var(--muted)}
@media(max-width:610px){.lineTop,main.wrap>.lineTop{min-height:0;padding:16px 0}.planTable th,.planTable td{padding:8px 5px;font-size:.8125rem}}

.planHeading,.shortHeading{display:flex;align-items:center;gap:8px}
.roundRange{margin-left:auto;color:var(--muted);white-space:nowrap;font-size:.875rem;font-variant-numeric:tabular-nums}
.infoNote{position:relative;flex:none}
.infoNote>summary{list-style:none;min-width:38px;min-height:38px;display:grid;place-items:center;color:var(--sky);cursor:pointer}
.infoNote>summary::-webkit-details-marker{display:none}
.infoNote>summary:focus-visible{outline:2px solid var(--accent);outline-offset:1px}
.infoNote[open]>summary{background:var(--panel2)}
.infoNoteBody{position:absolute;z-index:4;top:100%;right:0;width:min(260px,70vw);padding:12px;background:var(--panel2);border:1px solid var(--line);font-size:.875rem}
.planHeading .infoNoteBody{left:0;right:auto}
@media (max-width:420px){.planHeading .infoNoteBody{left:auto;right:-60px;width:225px}.infoNote>summary{min-width:44px;min-height:44px}}
.infoNoteBody p{font-size:inherit}
.infoNoteBody .textButton{margin-top:8px}
.materialNote{border-left:2px solid var(--accent);padding-left:10px}

/* Keep the match data aligned and the small interactions responsive. */
body{min-height:100svh}
:root{--muted:#c4c3c2;--dim:#b3b2b1;--panel:#1f1e1d;--panel2:#282726}
.deadline strong,.stats b,.estimate b,.candidate>span,.planReportTitle{font-variant-numeric:tabular-nums}
.deadlineSoon{display:block;margin-top:3px;color:var(--accent);font-size:.8125rem;font-weight:720;font-style:normal}
.planTable{table-layout:fixed}
.planTable th:first-child{width:36%;min-width:0;overflow-wrap:anywhere}
.planTable td,.planTable thead th:not(:first-child){padding-inline:4px}
.planTableScroll{overflow:visible}
.pagePanel,.tradeList,.planReport,.compareOverview{min-width:0}
.infoNote[open] .infoNoteBody{animation:quietReveal .15s ease-out both}
.scoreIn{display:inline-block;animation:quietReveal .16s ease-out both}
.toast{animation:toastIn .18s ease-out both}
.savedCheck path{stroke-dasharray:1;stroke-dashoffset:0;animation:drawCheck .22s ease-out both}
@keyframes quietReveal{from{opacity:0;transform:translateY(3px)}to{opacity:1;transform:translateY(0)}}
@keyframes toastIn{from{opacity:0;transform:translate(-50%,6px)}to{opacity:1;transform:translate(-50%,0)}}
@keyframes drawCheck{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@media(max-width:610px){
 .deadline small,.deadline strong{font-size:.875rem}
 .deadline strong{white-space:normal;overflow-wrap:normal}
 .dates{border-left:0;padding-left:0}
 .planTable th:first-child{width:30%}
 .planTable th,.planTable td{padding-inline:3px}
 .planTable th small,.planTable thead th{font-size:.8125rem}
 .swapTotals small,.simTable small,.simTable>div,.swapPair .identity small{font-size:.8125rem}
 .end{gap:7px}
}
@media(max-width:360px){.planTable th:first-child{width:25%}.planTable th,.planTable td{padding-inline:2px}}
@media(prefers-reduced-motion:reduce){
 *,*::before,*::after{animation-duration:.001ms!important;transition-duration:.001ms!important;scroll-behavior:auto!important}
}
@media(max-width:360px){
 .planTable{border-spacing:0;table-layout:fixed}
 .planTable th:first-child{width:25%}
 .planTable td,.planTable thead th:not(:first-child){white-space:normal;overflow-wrap:anywhere;letter-spacing:-.025em;padding-inline:1px}
}

/* Charcoal chrome; only tactical and status elements carry colour. */
:root{--bg:#171714;--panel:#22221f;--panel2:#2b2b27;--line:#464640;--rim:var(--line);--surface:#1c1c19;--ink:#1b1b16;--muted:#c8c8bf;--dim:#b3b3aa;--sky:#dddcd1}
header,nav{background:#20201d}
html{color:#f6f5ed}
.portrait,.versus,.leagueHero,.shortList{background:var(--panel2)}
.lineTop,main.wrap>.lineTop{min-height:0;padding:12px 0;gap:14px}
.newsTip,.banner{padding:7px 10px;margin-bottom:7px;min-height:36px;gap:8px}
.newsTip{background:var(--panel);border-color:var(--line)}
.banner{border-left:2px solid var(--gold);background:#30281d}
@media(min-width:881px){.bar{height:60px}}
@media(max-width:610px){
 .lineTop,main.wrap>.lineTop{padding:9px 0;gap:8px}
 .dates{gap:6px}
 .boardBar{padding-block:7px}
 .newsTip,.banner{padding:6px 8px;margin-bottom:6px}
}

.roundReview{display:flex;align-items:center;gap:12px;padding:4px 10px;margin:0 0 10px;overflow:visible}
.reviewTitle{display:flex;align-items:center;gap:3px;flex:none}
.reviewTitle h2{font-size:.9375rem;letter-spacing:0}
.reviewTitle .infoNoteBody{right:auto;left:0}
.roundReview dl{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));flex:1;gap:8px;margin:0}
.roundReview dt{font-size:.8125rem;color:var(--muted)}
.roundReview dd{font-size:.9375rem;font-weight:750;margin:1px 0 0;font-variant-numeric:tabular-nums}
@media(max-width:550px){
 .roundReview{display:block;padding:0 8px 7px}
 .reviewTitle{height:31px}
 .reviewTitle .infoNote>summary{min-width:38px;min-height:31px}
 .reviewTitle .infoNoteBody{left:-45px}
}

/* Keep the match surface quiet: real vs planned team, then one display control. */
:root{--bg:#161714;--surface:#1b1d19;--panel:#21231f;--panel2:#292c26;--line:#3d4237;--muted:#c6c9c0;--dim:#aeb3a8;--sky:#dbded4}
header,nav{background:#1b1d19}
.layout{gap:16px}
.board{overflow:visible}
.boardHeader{display:flex;justify-content:space-between;align-items:center;gap:4px 12px;border-bottom:1px solid var(--line);padding:0 12px;background:var(--surface);position:relative;flex-wrap:wrap}
.boardSource{display:flex;gap:10px}
.boardSource button{position:relative;min-height:44px;color:var(--muted);font-size:.9375rem;white-space:nowrap;padding:0 3px}
.boardSource button[aria-pressed=true]{color:#fff}
.boardSource button[aria-pressed=true]::after{content:'';position:absolute;bottom:0;inset-inline:0;height:2px;background:var(--accent)}
.boardSource button[aria-pressed=true] svg{color:var(--accent)}
.boardContext{display:flex;align-items:center;gap:4px;font-size:.8125rem;color:var(--muted);font-variant-numeric:tabular-nums}
.boardXp b{color:#f4f5ef;white-space:nowrap}
.boardContext .infoNote>summary{min-height:34px;min-width:34px}
.boardContext .infoNoteBody{font-variant-numeric:normal;z-index:7}
.boardContext .infoNoteBody p+p{margin-top:8px}
.boardBar{justify-content:space-between;gap:6px 12px;padding:6px 12px;flex-wrap:wrap;background:var(--panel)}
.boardViews.seg{padding:0;background:none;gap:2px}
.boardViews.seg button{height:44px;min-width:44px;padding:0 9px;color:var(--muted)}
.boardViews.seg button[aria-pressed=true]{background:var(--panel2);color:#fff}
.boardViews.seg button[aria-pressed=true] svg{color:var(--accent)}
.boardActions{display:flex;gap:6px;align-items:center;margin-left:auto}
.boardActions .auto{min-height:42px}
.boardActions .auto{font-size:.875rem}
.pitch{border-block:1px solid #378365}
.tag strong{background:#171d17}
.active .tag strong,.possible .tag strong{background:var(--accent);color:#171914}
.bench{background:var(--surface)}
.list.officialList .listRow{grid-template-columns:minmax(0,1fr) auto}
.officialRoster{padding:12px}
.officialRoster .miniList{margin-top:7px}
.fixturePanel{padding:0 12px 12px}
.fixtureTitle{display:flex;align-items:center;justify-content:space-between;color:#f2f4eb}
.fixtureTitle h2{font-size:1rem;letter-spacing:0}
.fixtureTable{table-layout:fixed;border-collapse:collapse;text-align:center;width:100%;font-size:.875rem}
.fixtureTable th,.fixtureTable td{border-bottom:1px solid var(--line);padding:4px;overflow-wrap:anywhere}
.fixtureTable thead th{background:var(--surface);height:32px;font-variant-numeric:tabular-nums;color:var(--muted)}
.fixtureTable th:first-child{width:39%;text-align:left}
.fixtureTable th button{padding:5px 0;min-height:44px;display:flex;flex-wrap:wrap;justify-content:flex-start;text-align:left;column-gap:4px;row-gap:1px;line-height:1.2;width:100%;overflow-wrap:anywhere}
.fixtureTable th button small{flex-basis:100%;font-weight:500}
.fixtureTable .fixtureGroup th{padding-top:11px;color:var(--muted);font-weight:680}
.fixtureCell{display:flex;justify-content:center;align-items:center;gap:3px 5px;padding:4px 2px;min-height:30px;line-height:1.1}
.fixtureCell+.fixtureCell{margin-top:3px}
.fixtureCell b{font-weight:750}
.fixtureCell small{color:inherit}
.fixtureDifficulty{color:inherit;font-size:.8125rem;font-variant-numeric:tabular-nums;border-left:1px solid currentColor;padding-left:4px}
.compareDecision>h3:first-child{margin-top:10px}
.compareDecision .metric.big{border-bottom:1px solid var(--line);background:var(--surface);color:var(--accent)}
.compareDecision .impact{background:var(--surface);margin-top:10px;border-left:2px solid var(--accent)}
.compareDetails{margin-top:12px;border-top:1px solid var(--line)}
.compareDetails>summary{min-height:44px;padding:12px 0;cursor:pointer;font-size:.9375rem;color:var(--muted)}
.compareDetails>summary:focus-visible{outline:2px solid var(--accent)}
.compareDetails>h3{margin-top:8px}
.versus{padding:10px 8px;margin-top:10px}
.versus>b{font-style:normal;color:var(--dim);font-size:.8125rem}
.versus .compareOverview>div{height:44px;margin:0 auto 4px}
.versus .compareOverview .kit{height:44px}
@media(max-width:610px){
 .boardHeader{padding-inline:8px;gap:0 6px}
 .boardBar{padding:3px 8px}
 .roundReview{margin-bottom:7px}
 .boardSource{gap:7px}
 .boardSource button{font-size:.875rem}
 .boardContext{gap:0}
 .boardContext .infoNoteBody{right:0}
 .boardViews.seg button{padding:0 7px;gap:4px;font-size:.875rem}
 .boardActions .auto{min-height:39px}
 .fixturePanel{padding:0 7px 7px}
 .fixtureTable th,.fixtureTable td{padding-inline:3px}
 .fixtureCell{column-gap:3px}
 .fixtureDifficulty{padding-left:3px}
 .simActions{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center}
 .simActions>span{font-size:.875rem}
}
@media(max-width:510px){
 .boardHeader{display:block}
 .boardSource button{flex:1}
 .boardContext{justify-content:space-between;border-top:1px solid var(--line);min-height:34px}
 .boardBar{display:flex}
 .boardViews.seg{flex:1}
 .boardViews.seg button{flex:1}
 .boardActions{flex:1;justify-content:space-between}
 .boardActions .auto{margin-left:0}
 .boardActions .auto{flex:1}
}
@media(max-width:365px){
 .fixtureCell{flex-wrap:wrap;min-height:35px}
 .fixtureTable th:first-child{width:36%}
 .boardViews.seg button{gap:3px;padding-inline:4px}
 .boardViews.seg button svg{width:14px}
 .simActions{grid-template-columns:1fr}
}
@media(max-width:510px){
 .boardViews.seg button span{display:inline}
 .boardViews.seg,.boardActions{flex:1 1 100%}
 .boardActions .auto{flex:1}
}
.fixtureDifficulty{color:var(--difficulty,var(--muted));border-left-color:var(--line)}
@media(max-width:365px){
 .fixtureCell{display:grid;grid-template-columns:1fr auto;gap:1px 4px}
 .fixtureCell b{text-align:right}
 .fixtureCell small{text-align:left}
 .fixtureDifficulty{grid-column:span 2;border-left:0;padding-left:0}
}


/* Keep waiver help inside its card, even on narrow Safari viewports. */
.shortHeading{
 position:relative;display:grid;grid-template-columns:minmax(0,1fr) auto;
 align-items:center;gap:0 8px;min-width:0
}
.shortHeading h3,.shortHeading .roundRange{display:flex;align-items:center;min-height:44px}
.shortHeading .roundRange{margin:0 44px 0 0}
.shortHeading .infoNote{grid-column:1/-1;position:static;min-width:0}
.shortHeading .infoNote>summary{position:absolute;top:0;right:0;width:44px;height:44px}
.shortHeading .infoNoteBody{
 position:static;width:auto;margin-top:4px;overflow-wrap:anywhere;animation:none
}
.shortHeading .infoNoteBody .textButton{min-height:44px}

.playerInfo{
 position:absolute;top:0;right:0;z-index:2;width:30px;height:30px;
 color:#f2fff8;display:grid;place-items:center
}
.playerInfo svg{background:#182820;border-radius:50%}
.playerInfo:hover{color:var(--accent)}
.playerTile .flag{top:auto;bottom:0;right:-7px}
.reserve.active .tag strong,.reserve.possible .tag strong{color:#171914}
.forecastSheet{display:grid;gap:12px;min-width:0}
.forecastHero{display:flex;align-items:center;justify-content:space-between;gap:12px;background:var(--surface);border-left:2px solid var(--accent);padding:10px 12px}
.forecastHero span{font-weight:660}
.forecastHero strong{color:var(--accent);font-size:1.7rem;white-space:nowrap;font-variant-numeric:tabular-nums}
.forecastFactors{margin:0;display:grid}
.forecastFactors>div{padding:9px 0;border-bottom:1px solid var(--line)}
.forecastFactors dt{font-weight:720}
.forecastFactors dd{margin:2px 0 0;font-size:.925rem;color:var(--muted);overflow-wrap:anywhere}
.forecastFactors dd+dd{margin-top:4px}
.forecastNote{font-size:.875rem}
@media(pointer:coarse){.playerInfo{width:34px;height:34px}}

/* Show the next round separately from posted league points. */
.ladderRow{grid-template-columns:24px minmax(0,1fr) 40px 45px 46px 54px 14px;gap:8px;font-variant-numeric:tabular-nums}
.ladderForecast{color:#d8e5bd;white-space:nowrap}
.ladderRow.head .ladderForecast{font-weight:650}
.ladderRow.head .ladderForecast span{display:block;font-size:.75rem}
.ladderHead{position:relative;display:grid;grid-template-columns:minmax(0,1fr) 44px;align-items:start;min-height:44px}
.ladderHead h2{align-self:start;padding-top:10px}
.ladderHelp{min-width:0}
.ladderHelp[open]{grid-column:1/-1}
.ladderHelp summary{position:absolute;right:0;top:0;width:44px;height:44px;display:grid;place-items:center;cursor:pointer;color:var(--muted);list-style:none}
.ladderHelp summary::-webkit-details-marker{display:none}
.ladderHelp summary:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}
.ladderHelp p{margin:7px 0 4px;padding:8px 10px;border-left:2px solid var(--accent);background:var(--surface);font-size:.875rem}
@media(max-width:610px){
 .ladderRow{grid-template-columns:16px minmax(0,1fr) 25px 33px 40px 41px 11px;gap:5px}
 .ladderRow.head .ladderForecast span{font-size:.72rem}
}
@media(max-width:365px){
 .ladderRow{grid-template-columns:15px minmax(0,1fr) 23px 30px 36px 36px 9px;gap:4px}
 .ladderRow svg{width:10px}
}
.leagueChase{
 display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:start;gap:8px;
 padding:10px;margin:0 0 7px;background:var(--surface);border-left:2px solid var(--accent);
 font-variant-numeric:tabular-nums
}
.leagueChase h3{font-size:.9375rem}
.leagueChase small{display:block;margin-top:3px;line-height:1.25;overflow-wrap:anywhere}
.leagueChase>div:last-child{text-align:right}
.leagueChase>div:last-child strong{white-space:nowrap}
@media(max-width:365px){.leagueChase{padding-inline:7px}.leagueChase h3{font-size:.875rem}}

/* Optional analysis stays collapsed and in the normal page flow. */
.draftExtra{min-width:0;margin:10px 0;border:1px solid var(--line);background:var(--surface)}
.draftExtra summary{display:grid;grid-template-columns:auto minmax(0,1fr) auto auto;align-items:center;gap:8px;min-height:44px;padding:6px 11px;cursor:pointer;list-style:none}
.draftExtra summary::-webkit-details-marker{display:none}
.draftExtra summary>svg{color:var(--muted)}
.draftExtra summary>svg:last-child{grid-column:4}
.draftExtra[open] summary>svg:last-child{transform:rotate(180deg)}
.draftExtra summary:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}
.draftExtra summary>strong{font-size:.9375rem}
.draftExtra summary>small{white-space:nowrap}
.draftExtraBody{display:grid;gap:9px;padding:10px 11px 12px;border-top:1px solid var(--line);min-width:0}
.draftExtraBody p{margin:0;font-size:.875rem;overflow-wrap:anywhere}
.draftAccuracy{margin-top:14px}
.queueSelect{display:flex;flex-wrap:wrap;align-items:center;gap:7px;font-size:.875rem}
.queueSelect select{min-height:44px;border:1px solid var(--line);background:var(--panel2);padding:0 8px;max-width:100%}
.queueRows{margin:0;padding:0;list-style:none}
.queueRows li+li{border-top:1px solid var(--line)}
.queueRows button{min-height:48px;width:100%;padding:5px 3px;justify-content:space-between;text-align:left}
.queueRows small{display:block}
.queueRows b{font-variant-numeric:tabular-nums;white-space:nowrap}
.extraTable{width:100%;border-collapse:collapse;table-layout:fixed;text-align:right;font-size:.875rem;font-variant-numeric:tabular-nums}
.extraTable th,.extraTable td{border-bottom:1px solid var(--line);padding:6px 3px;overflow-wrap:anywhere}
.extraTable th:first-child{text-align:left}
.extraTable thead{color:var(--muted)}
.roundArchive{display:grid;gap:10px;max-width:760px}
.roundArchive .roundReview{margin:0}
.archiveHead{padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.archiveHead h2{display:flex;align-items:center;gap:7px;font-size:1.08rem}
.archiveHead h2 svg{color:var(--accent)}
.archiveMsg,.archiveRoster{padding:12px}
.archiveRoster table{width:100%;text-align:left;border-collapse:collapse;font-variant-numeric:tabular-nums;margin:8px 0}
.archiveRoster th,.archiveRoster td{border-bottom:1px solid var(--line);padding:7px 5px}
.archiveRoster td,.archiveRoster thead th:last-child{text-align:right}
.archiveGroup{background:var(--surface);color:var(--muted)}
.archiveRoster p,.archiveLink{font-size:.875rem}
.archiveLink{padding:4px 0}

/* Appearance applies to the interface only. Status colours stay semantic. */
:root{--theme-yellow:#f5d44d;--theme-pink:#ffafd4;--theme-blue:#96d0ff;--title-font:DM,Arial,sans-serif}
:root[data-accent="yellow"]{--accent:var(--theme-yellow)}
:root[data-accent="pink"]{--accent:var(--theme-pink)}
:root[data-accent="blue"]{--accent:var(--theme-blue)}
:root[data-look="minimal"]{
 --bg:#141414;--surface:#191919;--panel:#202020;--panel2:#292929;--line:#444;--ink:#161616;
 --muted:#cbcbcb;--dim:#b7b7b7;--sky:#e0e0e0;--theme-text:#f7f7f7;--tag-bg:#161916;--field-edge:#378365
}
:root[data-look="coquette"]{
 --bg:#25191f;--surface:#30212a;--panel:#3b2934;--panel2:#4a3340;--line:#765461;
 --ink:#281920;--muted:#edccd8;--dim:#d9b7c5;--sky:#ffe1eb;--theme-text:#fff4f7;
 --title-font:Georgia,"Times New Roman",serif;--tag-bg:#2b2028;--field-base:#44323f;--field-stripe:#503a4a;--field-mark:#d5a5bb;--field-edge:#876275
}
:root[data-look="stadium"]{
 --bg:#151918;--surface:#1a201e;--panel:#222b28;--panel2:#2d3834;--line:#4b5d55;
 --ink:#17211c;--muted:#c6d4cc;--dim:#b4c4bc;--sky:#d8e7de;--theme-text:#f0f8f3;
 --tag-bg:#101d18;--field-base:#173d32;--field-stripe:#1d4c3e;--field-mark:#b4d4bd;--field-edge:#4c8f71
}
html{color:var(--theme-text,#f6f5ed)}
:root[data-look] header,:root[data-look] nav{background:var(--surface)}
:root[data-look] .seg button[aria-pressed=true],:root[data-look] .comparison h3,:root[data-look] .benchNo{background:var(--panel2)}
:root[data-look] .search,:root[data-look] textarea,:root[data-look] .swapNav,:root[data-look] .boardBar .formation select{background:var(--surface);border-color:var(--line)}
:root[data-look] dialog{border-color:var(--line);color:var(--theme-text)}
:root[data-look] .player .tag strong{background:var(--tag-bg)}
:root[data-look] .player.active .tag strong,:root[data-look] .player.possible .tag strong{background:var(--accent);color:var(--ink)}
:root[data-look] .reserve:not(.active):not(.possible) .tag strong{background:transparent}
:root[data-look] .pitch{border-color:var(--field-edge)}
:root[data-look] .round h1,:root[data-look] .brand,:root[data-look] h2{font-family:var(--title-font)}
:root[data-look="coquette"] h2{font-weight:600;letter-spacing:-.025em}
:root[data-look="coquette"] .brand,:root[data-look="coquette"] .round h1{font-weight:700;letter-spacing:-.035em}
:root[data-look="coquette"] .card{border-color:color-mix(in srgb,var(--line),var(--accent) 14%)}
:root[data-look="coquette"] .boardHeader,:root[data-look="coquette"] .leagueHero{border-top:2px solid var(--accent)}
:root[data-look="coquette"] .portrait{background:var(--panel2)}
:root[data-look="stadium"] .round h1,:root[data-look="stadium"] .brand,:root[data-look="stadium"] .pagePanel>.heading h2{font-weight:900}
:root[data-look="stadium"] .round h1,:root[data-look="stadium"] .leagueHero .leagueName small,:root[data-look="stadium"] .benchHeading{text-transform:uppercase;letter-spacing:.035em}
:root[data-look="stadium"] .board,:root[data-look="stadium"] .leagueHero{border-top:3px solid var(--accent)}
:root[data-look="stadium"] .boardContext,:root[data-look="stadium"] .ladderForecast,:root[data-look="stadium"] .stats b{font-family:ui-monospace,monospace}
:root[data-accent] .sideName em,:root[data-accent] .ladderRow.chosen,:root[data-accent] .swapCount button[aria-pressed=true],:root[data-accent] .swapStar[aria-pressed=true]{background:color-mix(in srgb,var(--accent) 12%,var(--panel))}
.appearanceTrigger{width:36px;height:40px;flex:none;color:var(--muted)}
.appearanceTrigger:hover{color:var(--accent)}
.appearanceChoices{display:grid;gap:14px;margin:0 0 12px}
.appearanceChoices fieldset{width:100%;min-width:0;margin:0;padding:0;border:0}
.appearanceChoices legend{font-weight:720;font-size:.9375rem;margin-bottom:6px}
.appearanceChoices>p{margin:0;color:var(--muted);font-size:.875rem}
.appearanceColors,.appearanceStyles{display:grid;gap:6px}
.appearanceColors{grid-template-columns:repeat(3,minmax(0,1fr))}
.appearanceOption{position:relative;display:flex;align-items:center;gap:6px;min-height:44px;cursor:pointer;padding:6px;background:var(--surface);border:1px solid var(--line);font-size:.875rem}
.appearanceOption:has(input:checked){border-color:var(--accent)}
.appearanceOption:focus-within{outline:2px solid var(--accent);outline-offset:1px}
.appearanceOption input{position:absolute;inset:0;margin:0;width:100%;height:100%;opacity:0;cursor:pointer}
.swatch{width:22px;height:22px;flex:none;color:#1c171a;display:grid;place-items:center}
.swatch-yellow{background:var(--theme-yellow)}
.swatch-pink{background:var(--theme-pink)}
.swatch-blue{background:var(--theme-blue)}
.styleOption{padding:5px 10px;gap:10px}
.styleOption strong,.styleOption small{display:block}
.styleOption small{font-size:.8125rem}
.styleSample{background:#161616;color:#f5f5f5;width:45px;height:31px;flex:none;display:grid;place-items:center;border:1px solid #737373;letter-spacing:-.06em;font-weight:850}
.sample-coquette{background:#533545;color:#ffb9d8;border-color:#c0819d}
.sample-coquette svg{width:25px;height:21px}
.sample-stadium{background:#273c33;color:#ebf5ef;border:1px solid #6d9480;border-top:3px solid #a6d5c0;text-transform:uppercase;letter-spacing:.05em}
.styleCheck{margin-left:auto;color:var(--accent)}
@media(max-width:370px){
 .bar{gap:4px}
 .bar .brand{font-size:1.16rem;gap:5px}
 .bar .brand svg{width:27px}
 .bar .right{gap:4px}
 .appearanceTrigger,.bar .bell{width:32px}
 .bar .avatar{width:34px;height:36px}
 .appearanceOption{gap:5px}
}

/* Coquette: silk ribbon masthead and a framed, illustrated pitch. */
.coquetteMark{display:none}
:root[data-look="coquette"]{
 --bg:#291922;--surface:#36232e;--panel:#412a38;--panel2:#503444;
 --line:#815668;--muted:#f3cfdc;--sky:#ffe2eb;--ink:#351d2a;
 --field-base:#47313f;--field-stripe:#553a4d;--field-edge:#ac758d;
 --pearl:#f7d8e3;--pearl-ink:#512b40;--silk:color-mix(in srgb,var(--accent),#f6ccd8 32%)
}
:root[data-look="coquette"] body{
 background-image:radial-gradient(ellipse at 50% 5%,#582f46 0,transparent 52rem)
}
:root[data-look="coquette"] header{
 color:var(--pearl-ink);background:linear-gradient(110deg,#f9e2e8,var(--pearl) 60%,#f5c9da);
 border-bottom:3px double #a76683
}
:root[data-look="coquette"] .brand{
 color:var(--pearl-ink);font-style:italic;letter-spacing:-.055em
}
:root[data-look="coquette"] .brand .defaultMark{display:none}
:root[data-look="coquette"] .brand .coquetteMark{
 display:block;color:#914765;width:39px;height:32px;overflow:visible;
 animation:ribbonTwirl .75s cubic-bezier(.22,.61,.36,1) both
}
:root[data-look="coquette"] header .right>button{color:var(--pearl-ink)}
:root[data-look="coquette"] header .avatar{
 border:1px solid #9b627b;border-radius:50%;background:#fff0f5
}
:root[data-look="coquette"] .bell b{border-radius:9px}
:root[data-look="coquette"] .bell i{border-radius:50%}
:root[data-look="coquette"] .round h1 span{font-style:italic;color:var(--silk)}
:root[data-look="coquette"] .card,
:root[data-look="coquette"] .board,
:root[data-look="coquette"] dialog{
 border-radius:17px;
 box-shadow:0 5px 15px #180e1570
}
:root[data-look="coquette"] .boardHeader{border-radius:16px 16px 0 0}
:root[data-look="coquette"] .board .bench{border-radius:0 0 16px 16px}
:root[data-look="coquette"] .btn,
:root[data-look="coquette"] .seg button,
:root[data-look="coquette"] .appearanceOption,
:root[data-look="coquette"] .draftExtra,
:root[data-look="coquette"] .search,
:root[data-look="coquette"] .select select{border-radius:12px}
:root[data-look="coquette"] .btn.primary,:root[data-look="coquette"] .btn.auto{
 background:linear-gradient(105deg,#ffe8f0,var(--silk) 70%,var(--accent));
 border-color:var(--silk);color:var(--ink);box-shadow:inset 0 0 0 2px #fff3f55c
}
:root[data-look="coquette"] .pitch{border-block:3px double var(--field-edge)}
:root[data-look="coquette"] .player .tag strong{border-radius:10px 10px 4px 4px}
:root[data-look="coquette"] .sample-coquette{border-radius:9px;background:#f5cfde;color:#863d60}
:root[data-look="coquette"] .lineTop .arrows{border-radius:9px}
@keyframes ribbonTwirl{
 from{transform:rotate(-30deg) scale(.82);opacity:.6}
 60%{transform:rotate(12deg) scale(1.07);opacity:1}
 to{transform:rotate(0) scale(1);opacity:1}
}
@media(min-width:881px){
 :root[data-look="coquette"] header nav{background:transparent}
 :root[data-look="coquette"] header nav button{color:var(--pearl-ink)}
 :root[data-look="coquette"] header nav button.on{color:#66334d!important}
 :root[data-look="coquette"] header nav button.on::after{background:#914765}
 :root[data-look="coquette"] header nav button b{background:#f4bfd3;color:#512b40}
}
@media(max-width:370px){
 :root[data-look="coquette"] .brand .coquetteMark{width:29px;height:28px}
}
@media(prefers-reduced-motion:reduce){
 :root[data-look="coquette"] .brand .coquetteMark{animation:none!important}
}

/* Kawaii game skin. */
:root[data-look="coquette"]{
 --bg:#301a35;--surface:#3d2145;--panel:#46274d;--panel2:#59345f;--line:#93628e;
 --muted:#f6d9ec;--sky:#ffe5f3;--ink:#352039;--theme-text:#fff4fc;
 --field-base:#492953;--field-stripe:#58315f;--field-mark:#edbcdc;--field-edge:#c57db4;
 --tag-bg:#381a41;--silk:color-mix(in srgb,var(--accent),#ffcee9 24%)
}
:root[data-look="coquette"] body{
 background-image:radial-gradient(ellipse at 65% -5%,#78417e 0,transparent 26rem),radial-gradient(ellipse at 10% 28%,#532652 0,transparent 35rem);
}
:root[data-look="coquette"] header{
 background:linear-gradient(112deg,#fff0fc 3%,#ffd6ed 48%,#efd9ff 96%);
 border-bottom:2px solid #c17bad
}
:root[data-look="coquette"] .brand{font-family:DM,Arial,sans-serif;font-style:normal;font-weight:900;letter-spacing:-.05em;color:#53244f}
:root[data-look="coquette"] .brand .coquetteMark{
 width:40px;height:36px;filter:drop-shadow(0 2px 2px #9f557c65);
 animation:kawaiiHop .52s cubic-bezier(.2,.72,.26,1.15) both
}
:root[data-look="coquette"] .board{
 border:2px solid #bb76a8;
 box-shadow:0 0 0 2px #ffb7df18,0 7px 15px #1b0a2580
}

:root[data-look="coquette"] .round h1{font-family:DM,Arial,sans-serif;letter-spacing:-.04em;font-weight:880}
:root[data-look="coquette"] .round h1 span{font-family:ui-monospace,Consolas,monospace;font-style:normal;letter-spacing:-.065em}
:root[data-look="coquette"] .roundReview dd,:root[data-look="coquette"] .benchNo,:root[data-look="coquette"] .boardXp b{font-family:ui-monospace,Consolas,monospace}
:root[data-look="coquette"] .boardViews.seg button[aria-pressed=true]{background:#673a68;box-shadow:inset 0 0 0 1px #ac77a6}
:root[data-look="coquette"] .btn.primary,:root[data-look="coquette"] .btn.auto{
 background:linear-gradient(#fff0fc 0%,var(--silk) 58%,var(--accent) 100%);
 box-shadow:inset 0 0 0 1px #fff3f599,0 3px 0 #8b497b;
 color:#381e3a
}
:root[data-look="coquette"] .btn.primary:active,:root[data-look="coquette"] .btn.auto:active{
 transform:translateY(2px);box-shadow:inset 0 0 0 1px #fff3f599,0 1px 0 #8b497b
}
:root[data-look="coquette"] .player .tag strong{border-radius:8px;background:var(--tag-bg)}
:root[data-look="coquette"] .player.active .tag strong,:root[data-look="coquette"] .player.possible .tag strong{background:var(--accent)}
:root[data-look="coquette"] .playerInfo svg{background:#522d58;color:#fff2fc}
:root[data-look="coquette"] .benchHeading::after{content:' ♡';color:var(--accent);font-weight:800}
:root[data-look="coquette"] .sample-coquette{background:#f5d6f2;border-color:#bc81b0}
:root[data-look="coquette"] .sample-coquette svg{width:26px;height:26px}
@keyframes kawaiiHop{
 0%{transform:translateY(2px) scale(.83) rotate(-8deg)}
 52%{transform:translateY(-4px) scale(1.08) rotate(6deg)}
 100%{transform:translateY(0) scale(1) rotate(0)}
}
@media(max-width:370px){:root[data-look="coquette"] .brand .coquetteMark{width:29px;height:29px}}
@media(prefers-reduced-motion:reduce){:root[data-look="coquette"] .brand .coquetteMark{animation:none!important}}

/* Candy tones and compact controls for Coquette. */
:root[data-look="coquette"]{
 --bg:#2c1c3b;--surface:#3c244b;--panel:#442953;--panel2:#573665;
 --line:#916798;--muted:#f0d8ef;--sky:#ffebfa;--ink:#351f42;
 --field-base:#503365;--field-stripe:#5d3b72;--field-mark:#edc5e9;--field-edge:#cb86c1;
 --tag-bg:#321e44;
}
:root[data-look="coquette"] body{
 background-image:radial-gradient(ellipse at 85% 4%,#935586 0,transparent 29rem),radial-gradient(ellipse at 9% 42%,#604184 0,transparent 43rem);
}
:root[data-look="coquette"] .board,
:root[data-look="coquette"] .card,
:root[data-look="coquette"] dialog{border-radius:19px}
:root[data-look="coquette"] .boardHeader{border-radius:17px 17px 0 0}
:root[data-look="coquette"] .boardSource button[aria-pressed=true]{color:#ffeaf7}
:root[data-look="coquette"] .seg button[aria-pressed=true],:root[data-look="coquette"] .boardViews.seg button[aria-pressed=true]{
 background:linear-gradient(150deg,#74436f,#61377c);box-shadow:inset 0 0 0 1px #a379a1;
}
:root[data-look="coquette"] .btn.primary,:root[data-look="coquette"] .btn.auto{
 border-radius:999px;
 box-shadow:inset 0 2px 0 #fff6fb,inset 0 -3px 0 #a35a8d3d,0 3px 0 #5d305d;
}
:root[data-look="coquette"] .leagueHero,:root[data-look="coquette"] .roundReview{
 background:linear-gradient(120deg,var(--panel2),var(--panel) 70%);
}
:root[data-look="coquette"] .leagueStats>div:first-child b,
:root[data-look="coquette"] .roundReview dd,
:root[data-look="coquette"] .forecastHero strong{color:var(--silk)}
:root[data-look="coquette"] .player:not(.reserve) .tag strong{border-radius:999px;box-shadow:inset 0 0 0 1px #be83af70}
:root[data-look="coquette"] .playerInfo svg{background:#6c4077;filter:drop-shadow(0 1px 1px #210924)}
:root[data-look="coquette"] .bench{background:linear-gradient(105deg,#41264e,var(--surface))}
:root[data-look="coquette"] .draftExtra summary svg:first-child{color:var(--accent)}
:root[data-look="coquette"] .appearanceOption:has(input:checked){background:color-mix(in srgb,var(--accent) 15%,var(--surface))}
:root[data-look="coquette"] .sample-coquette svg{width:34px;height:29px}

/* Vintage boutique: pale paper, satin trim, and calligraphy only for the wordmark. */
@font-face{font-family:Parisienne;src:url('/fonts/parisienne.ttf') format('truetype');font-style:normal;font-weight:400;font-display:swap}
:root[data-look="coquette"]{
 color-scheme:light;
 --bg:#fcf6fa;--surface:#faeef6;--panel:#fffdfd;--panel2:#f6e7f2;--line:#dfc9da;
 --theme-text:#392434;--ink:#412537;--muted:#624957;--dim:#765968;--sky:#6f4563;
 --positive:#176949;--red:#a31e46;--gold:#824418;
 --accent:#913260;--silk:#f8b9db;--satin-end:#f6a8d4;
 --field-base:#f6ebf6;--field-stripe:#eddef0;--field-mark:#9a6b92;--field-edge:#ca9cba;--tag-bg:#fff7fc;
 --title-font:Georgia,"Times New Roman",serif;
}
:root[data-look="coquette"][data-accent="blue"]{--accent:#345f91;--silk:#d7e5fb;--satin-end:#b6d3f6;--field-base:#edf1fb;--field-stripe:#e2e8f7;--field-edge:#aab9d8;--field-mark:#6781a5}
:root[data-look="coquette"][data-accent="yellow"]{--accent:#775115;--silk:#f8e3aa;--satin-end:#f0cf83;--field-base:#f9f2e6;--field-stripe:#f1e7d2;--field-edge:#cbb589;--field-mark:#9a8157}
:root[data-look="coquette"] body{
 background-image:radial-gradient(ellipse at 12% 0,#f7dceb99,transparent 31rem),radial-gradient(ellipse at 96% 24%,#eae1ff88,transparent 39rem);
}
:root[data-look="coquette"] header{
 position:relative;color:var(--ink);border-bottom:1px solid #ddb1cc;
 background:linear-gradient(105deg,#fffafd,#f9eff7)
}
:root[data-look="coquette"] header::after{
 content:"";position:absolute;inset:auto 0 -4px;height:5px;z-index:2;pointer-events:none;
 background:radial-gradient(ellipse at 50% 0,#dbabc88c 0 58%,transparent 65%) 0 0/12px 5px repeat-x;
}
:root[data-look="coquette"] .brand{
 font-family:Parisienne,"Snell Roundhand","Apple Chancery",cursive;
 font-weight:400;font-size:1.96rem;line-height:1.1;letter-spacing:-.048em;color:#a43475;
}
:root[data-look="coquette"] .brand .coquetteMark{filter:none}
:root[data-look="coquette"] header .right>button{color:var(--ink)}
:root[data-look="coquette"] header .avatar{background:#fff9fc;border-color:#cb97b6}
:root[data-look="coquette"] .bell b{background:var(--silk);color:var(--ink)}
:root[data-look="coquette"] h2,:root[data-look="coquette"] .round h1{font-family:var(--title-font);color:var(--theme-text)}
:root[data-look="coquette"] .round h1{font-weight:700;letter-spacing:-.045em}
:root[data-look="coquette"] .round h1 span{font:inherit;color:var(--accent)}
:root[data-look="coquette"] .card,:root[data-look="coquette"] .board,:root[data-look="coquette"] dialog{
 border:1px solid var(--line);box-shadow:0 3px 14px #7545620e;
}
:root[data-look="coquette"] .board{position:relative}
:root[data-look="coquette"] .boardHeader{background:var(--surface)}
:root[data-look="coquette"] .boardHeader{border-top:3px double var(--field-edge)}
:root[data-look="coquette"] .leagueHero,:root[data-look="coquette"] .roundReview{
 background:linear-gradient(105deg,#fffdfd,var(--surface));
}
:root[data-look="coquette"] .boardSource button[aria-pressed=true],:root[data-look="coquette"] .boardXp b{color:var(--theme-text)}
:root[data-look="coquette"] .boardViews.seg button[aria-pressed=true],:root[data-look="coquette"] .seg button[aria-pressed=true]{
 color:var(--theme-text);background:var(--panel2);box-shadow:inset 0 0 0 1px var(--line);
}
:root[data-look="coquette"] .btn.primary,:root[data-look="coquette"] .btn.auto{
 color:var(--ink);border-color:var(--satin-end);
 background:linear-gradient(110deg,#fff2fa,var(--silk) 66%,var(--satin-end));
 box-shadow:inset 0 0 0 2px #fffafc65,0 2px 0 #a0698c32;
}
:root[data-look="coquette"] .newsTip{background:var(--silk);border-color:var(--satin-end);border-radius:9px}
:root[data-look="coquette"] .newsTip span,:root[data-look="coquette"] .newsTip b{color:var(--ink)}
:root[data-look="coquette"] .banner,:root[data-look="coquette"] .explain,:root[data-look="coquette"] .cautionItem{
 color:#653f2b;background:#fff0e6;border-color:#c18a66;
}
:root[data-look="coquette"] .banner .textButton,:root[data-look="coquette"] .explain a{color:#653f2b}
:root[data-look="coquette"] .pitch {border-color:var(--field-edge)}
:root[data-look="coquette"] .pitch .jersey .kit,:root[data-look="coquette"] .bench .jersey .kit{filter:drop-shadow(0 2px 1px #58385165)}
:root[data-look="coquette"] .pitch .active .jersey .kit{filter:drop-shadow(0 2px 1px #58385165)}
:root[data-look="coquette"] .player .tag strong,:root[data-look="coquette"] .player .tag>span{color:var(--theme-text)}
:root[data-look="coquette"] .player.active .tag strong,:root[data-look="coquette"] .player.possible .tag strong{
 background:var(--silk);color:var(--ink)
}
:root[data-look="coquette"] .playerInfo svg{background:var(--panel);color:var(--accent);filter:none}
:root[data-look="coquette"] .bench{background:linear-gradient(105deg,var(--panel),var(--surface))}
:root[data-look="coquette"] .benchHeading,:root[data-look="coquette"] .deadline small,:root[data-look="coquette"] .roundReview dd,:root[data-look="coquette"] .profile .club{color:var(--theme-text)}
:root[data-look="coquette"] .benchNo,:root[data-look="coquette"] .number,:root[data-look="coquette"] .iconBtn{color:var(--theme-text)}
:root[data-look="coquette"] nav{color:var(--muted);background:#fff7fc}
:root[data-look="coquette"] header nav button,:root[data-look="coquette"] .segments button,:root[data-look="coquette"] .swapNav button{
 color:var(--muted)
}
:root[data-look="coquette"] nav button.on,:root[data-look="coquette"] header nav button.on{color:var(--accent)!important}
:root[data-look="coquette"] nav button.on::after,:root[data-look="coquette"] header nav button.on::after{background:var(--accent)}
:root[data-look="coquette"] nav button b,:root[data-look="coquette"] header nav button b{background:var(--silk);color:var(--ink)}
:root[data-look="coquette"] input,:root[data-look="coquette"] textarea,:root[data-look="coquette"] .picks select,:root[data-look="coquette"] .picks>label button,:root[data-look="coquette"] .copy h3,:root[data-look="coquette"] .compareOverview span,:root[data-look="coquette"] .swapDetail p b,:root[data-look="coquette"] .tradeLogic b,:root[data-look="coquette"] .swapVerdict>span,:root[data-look="coquette"] .offerLabel select{color:var(--theme-text)}
:root[data-look="coquette"] input::placeholder,:root[data-look="coquette"] textarea::placeholder,:root[data-look="coquette"] .stats span,:root[data-look="coquette"] .game em,:root[data-look="coquette"] .picks>label,:root[data-look="coquette"] .swapHelp,:root[data-look="coquette"] .swapHelp button,:root[data-look="coquette"] .swapTop,:root[data-look="coquette"] .swapTotals small,:root[data-look="coquette"] .swapTotals .chance,:root[data-look="coquette"] .swapDetail p,:root[data-look="coquette"] .tradeLogic p,:root[data-look="coquette"] .swapDetail summary,:root[data-look="coquette"] .impact p,:root[data-look="coquette"] .swapPair>div>small,:root[data-look="coquette"] .cautionItem small{color:var(--muted)}
:root[data-look="coquette"] .more,:root[data-look="coquette"] .key span,:root[data-look="coquette"] .weekMatch,:root[data-look="coquette"] .weeks>div,:root[data-look="coquette"] .swapCard,:root[data-look="coquette"] .swapTotals,:root[data-look="coquette"] .swapDetail .altBox,:root[data-look="coquette"] .swapPitch,:root[data-look="coquette"] .swapSwitch,:root[data-look="coquette"] .toast{
 background:var(--panel2);border-color:var(--line);color:var(--theme-text)
}
:root[data-look="coquette"] .swapNav button[aria-pressed=true],:root[data-look="coquette"] .swapSwitch button[aria-pressed=true]{
 background:var(--silk);color:var(--ink)
}
:root[data-look="coquette"] .ladderForecast,:root[data-look="coquette"] .leagueStats>div:first-child b,:root[data-look="coquette"] .forecastHero strong{color:var(--accent)}
:root[data-look="coquette"] .owner.free select{background:#eaf6ed;color:var(--positive)}
:root[data-look="coquette"] .owner.taken select{color:#824418}
:root[data-look="coquette"] .chosen{background:var(--panel2)}
:root[data-look="coquette"] .swapMsg{background:var(--panel2);color:var(--accent)}
:root[data-look="coquette"] .diff1{--difficulty:#137453}
:root[data-look="coquette"] .diff2{--difficulty:#2f7659}
:root[data-look="coquette"] .diff3{--difficulty:#6f6170}
:root[data-look="coquette"] .diff4{--difficulty:#9d4b24}
:root[data-look="coquette"] .diff5{--difficulty:#a73766}
:root[data-look="coquette"] .swapGames>span>span{color:#fff}
:root[data-look="coquette"] .alertIcon.caution,:root[data-look="coquette"] .cupSignal,:root[data-look="coquette"] .news{background:#fff0e6;color:#744015}
:root[data-look="coquette"] .cupSignal strong,:root[data-look="coquette"] .cupSignal>div>span,:root[data-look="coquette"] .cupSignal a{color:#744015}
:root[data-look="coquette"] .fitness{background:#e0f4e8;color:var(--positive)}
:root[data-look="coquette"] .fitness.warn{background:#fff0e6;color:#744015}
:root[data-look="coquette"] .fitness.hurt{background:#fde2ec;color:var(--red)}
@media(hover:hover){
 :root[data-look="coquette"] .secondary:not(:disabled):hover,:root[data-look="coquette"] .listRow:not(:disabled):hover,:root[data-look="coquette"] .ladderRow:not(.head):hover,:root[data-look="coquette"] .sug:hover,:root[data-look="coquette"] .miniList button:hover,:root[data-look="coquette"] .menu button:hover,:root[data-look="coquette"] .squadList button:hover{background:var(--panel2)}
}
@media(min-width:881px){:root[data-look="coquette"] header nav{background:transparent}}
@media(max-width:370px){:root[data-look="coquette"] .bar .brand{font-size:1.64rem}}

/* Keep the full standing silhouette legible at phone size. */
:root[data-look="coquette"] .brand .coquetteMark{width:38px;height:43px;flex:none}
@media(max-width:370px){
 :root[data-look="coquette"] .brand .coquetteMark{width:29px;height:35px}
}

/* In Coquette the lettering, not the combined sticker and letters, is centered. */
:root[data-look="coquette"] .bar{
 display:grid;position:relative;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);
 grid-template-rows:54px;gap:0;height:auto;
}
:root[data-look="coquette"] .bar .brand{grid-area:1 / 2;position:relative;gap:0;white-space:nowrap}
:root[data-look="coquette"] .bar .brand .coquetteMark{
 position:absolute;right:calc(100% + 7px);top:50%;translate:0 -50%;animation:none;
}
:root[data-look="coquette"] .bar .right{grid-area:1 / 3;justify-self:end}
@media(min-width:881px){
 :root[data-look="coquette"] .bar{grid-template-rows:53px 37px}
 :root[data-look="coquette"] .bar nav{grid-area:2 / 1 / 3 / -1;justify-content:center}
}
@media(max-width:460px){
 :root[data-look="coquette"] .bar .right{display:contents}
 :root[data-look="coquette"] .bar .appearanceTrigger,
 :root[data-look="coquette"] .bar .bell{grid-area:1 / 1;justify-self:start;width:32px}
 :root[data-look="coquette"] .bar .bell{margin-left:33px}
 :root[data-look="coquette"] .bar .avatar{grid-area:1 / 3;justify-self:end}
 :root[data-look="coquette"] .bar .brand .coquetteMark{left:calc(100% + 3px);right:auto;width:29px;height:35px}
 :root[data-look="coquette"] .bar .brand{font-size:clamp(1.45rem,6.9vw,1.85rem)}
}
.kuromiKiss,.kuromiPucker{opacity:0}
@media(prefers-reduced-motion:no-preference){
 :root[data-look="coquette"] .kuromiKiss{transform-box:fill-box;transform-origin:center;animation:kuromi-kiss 1.25s .35s ease-out both}
 :root[data-look="coquette"] .kuromiPucker{animation:kuromi-pucker 1.25s .35s both}
 :root[data-look="coquette"] .kuromiSmile{animation:kuromi-smile 1.25s .35s both}
}
@keyframes kuromi-kiss{
 0%,12%{opacity:0;transform:translate(-7px,2px) scale(.4)}
 27%{opacity:1;transform:translate(7px,-7px) scale(1.12)}
 66%{opacity:1;transform:translate(24px,-30px) rotate(-12deg) scale(1.42)}
 100%{opacity:0;transform:translate(33px,-47px) rotate(-22deg) scale(1.02)}
}
@keyframes kuromi-pucker{0%,8%,63%,100%{opacity:0} 15%,43%{opacity:1}}
@keyframes kuromi-smile{0%,8%,63%,100%{opacity:1} 15%,43%{opacity:0}}

/* Appearance palette: tune the accent for its material, not as a global overlay.
   Match difficulty, injury, and ownership keep their own semantic colors. */
:root[data-look="minimal"]{
 --theme-blue:#adcae0;--theme-pink:#e4aac5;--theme-yellow:#e7cd83;
 --rim:var(--line);
}
:root[data-look="minimal"][data-accent="blue"]{
 --accent:#adcae0;--bg:#151718;--surface:#1a1d20;--panel:#21252a;--panel2:#292f35;--line:#424b53;
 --theme-text:#f4f6f8;--muted:#c3ccd3;--dim:#aebbc5;--ink:#171c22;--field-edge:#426a60;
}
:root[data-look="minimal"][data-accent="pink"]{
 --accent:#e4aac5;--bg:#181618;--surface:#201b1e;--panel:#262127;--panel2:#302931;--line:#51434d;
 --theme-text:#f8f3f6;--muted:#d5c6cf;--dim:#bfadb8;--ink:#241721;--field-edge:#52695a;
}
:root[data-look="minimal"][data-accent="yellow"]{
 --accent:#e7cd83;--bg:#171713;--surface:#1d1d18;--panel:#24241e;--panel2:#2d2c24;--line:#4d493a;
 --theme-text:#f7f5ed;--muted:#d3cdbd;--dim:#bfb7a2;--ink:#211d14;--field-edge:#516b53;
}
:root[data-look="minimal"] .seg button[aria-pressed=true]{
 color:var(--theme-text);box-shadow:inset 0 -1px var(--accent);
}

:root[data-look="stadium"]{
 --theme-blue:#9bcbff;--theme-pink:#f1a2c1;--theme-yellow:#f4cf64;
 --rim:var(--line);
}
:root[data-look="stadium"][data-accent="blue"]{
 --accent:#9bcbff;--bg:#10191e;--surface:#16242b;--panel:#1a2b34;--panel2:#233943;--line:#42616f;
 --theme-text:#f1f8fb;--muted:#c0d4df;--dim:#a7c2d0;--ink:#142027;--tag-bg:#14262d;
 --field-base:#173d3d;--field-stripe:#1d4948;--field-mark:#a8cecc;--field-edge:#528584;
}
:root[data-look="stadium"][data-accent="pink"]{
 --accent:#f1a2c1;--bg:#1c151a;--surface:#281c24;--panel:#32232e;--panel2:#402d3b;--line:#6b4a5d;
 --theme-text:#fff5fa;--muted:#e2cbd8;--dim:#cdb0c2;--ink:#251522;--tag-bg:#29202b;
 --field-base:#283d36;--field-stripe:#304a40;--field-mark:#c6dac8;--field-edge:#748779;
}
:root[data-look="stadium"][data-accent="yellow"]{
 --accent:#f4cf64;--bg:#161b14;--surface:#1d261a;--panel:#253123;--panel2:#303d2a;--line:#53654a;
 --theme-text:#f5f9ed;--muted:#d2dcc7;--dim:#b9c8ad;--ink:#222013;--tag-bg:#1c291c;
 --field-base:#243f29;--field-stripe:#2c4d32;--field-mark:#c9d9ab;--field-edge:#718853;
}
:root[data-look="stadium"] .seg button[aria-pressed=true]{
 color:var(--accent);box-shadow:inset 0 -2px var(--accent);
}
:root[data-look="stadium"] .boardHeader{background:var(--panel)}

:root[data-look="coquette"]{
 --theme-blue:#ccdef5;--theme-pink:#f6c5de;--theme-yellow:#f5e0a7;
 --rim:var(--line);
}
:root[data-look="coquette"][data-accent="blue"]{
 --accent:#345782;--bg:#f7f9fd;--surface:#edf3fb;--panel:#fcfdff;--panel2:#e4eef8;--line:#c3d2e6;
 --theme-text:#252e48;--muted:#465872;--dim:#51617b;--ink:#263a56;--sky:#405c80;
 --silk:#d7e5f7;--satin-end:#bfd5ef;--sheen:#f8fbff;--wash:#dceafa;--undertone:#eee4fb;--lace:#b0c4e0;
 --tag-bg:#f8fbff;--field-base:#eaf1fb;--field-stripe:#deeaf8;--field-mark:#728caf;--field-edge:#a5b9d4;
}
:root[data-look="coquette"][data-accent="pink"]{
 --accent:#8f365f;--bg:#fff8fc;--surface:#faedf5;--panel:#fffdfd;--panel2:#f6e5ef;--line:#e5c5d6;
 --theme-text:#382637;--muted:#654657;--dim:#705263;--ink:#48273e;--sky:#714860;
 --silk:#f8d5e8;--satin-end:#f0b9d7;--sheen:#fffbfd;--wash:#f9e1ef;--undertone:#f4eaf8;--lace:#deb0ca;
 --tag-bg:#fff8fc;--field-base:#f9edf5;--field-stripe:#f2e2ed;--field-mark:#a77398;--field-edge:#cba2bb;
}
:root[data-look="coquette"][data-accent="yellow"]{
 --accent:#745019;--bg:#fffbf2;--surface:#fbf1db;--panel:#fffdf7;--panel2:#f6e9c9;--line:#e1cdaa;
 --theme-text:#403128;--muted:#614e36;--dim:#69543a;--ink:#493723;--sky:#6c5536;
 --silk:#f8e7b9;--satin-end:#eed394;--sheen:#fffdf6;--wash:#fcf0ce;--undertone:#f7e9ee;--lace:#dbc393;
 --tag-bg:#fffbf1;--field-base:#f8f0df;--field-stripe:#f1e7d0;--field-mark:#9a8058;--field-edge:#cbb38b;
}
:root[data-look="coquette"] body{
 background-image:radial-gradient(ellipse at 14% 0%,var(--wash) 0%, transparent 56%),
                  radial-gradient(ellipse at 90% 16%,var(--undertone) 0%, transparent 68%);
 background-repeat:no-repeat;background-size:100% min(52rem,120svh);
}
:root[data-look="coquette"] header{
 background:linear-gradient(110deg,var(--sheen),var(--panel) 42%,var(--surface) 100%);
 border-bottom-color:var(--line);
}
:root[data-look="coquette"] header::after{
 background:radial-gradient(ellipse at 50% 0,var(--lace) 0 53%,transparent 72%) 0 0/12px 5px repeat-x;
}
:root[data-look="coquette"] .brand{color:var(--accent)}
:root[data-look="coquette"] header .avatar{background:var(--sheen);border-color:var(--lace)}
:root[data-look="coquette"] nav{background:var(--panel)}
:root[data-look="coquette"] .bench,
:root[data-look="coquette"] .leagueHero,
:root[data-look="coquette"] .roundReview{
 background:linear-gradient(115deg,var(--panel),var(--panel) 24%,var(--surface));
}
:root[data-look="coquette"] .btn.primary,:root[data-look="coquette"] .btn.auto{
 background:linear-gradient(145deg,var(--sheen),var(--silk) 56%,var(--satin-end));
 border-color:var(--lace);box-shadow:inset 0 1px 0 #fff8,0 1px 2px color-mix(in srgb,var(--ink) 15%,transparent);
}
:root[data-look="coquette"] .btn.primary:active,:root[data-look="coquette"] .btn.auto:active{
 box-shadow:inset 0 1px 2px color-mix(in srgb,var(--ink) 14%,transparent);
}
:root[data-look="coquette"] .sample-coquette{background:var(--silk);border-color:var(--lace)}
:root[data-look="coquette"] .appearanceOption:has(input:checked){background:var(--panel2)}
:root[data-look="coquette"] .swatch{border:1px solid color-mix(in srgb,var(--ink) 24%,transparent)}

/* Let the ink follow the side of the pitch and dissolve toward the players. */
.coquetteFlowers{display:none}
:root[data-look="coquette"] .coquetteFlowers{
 display:block;position:absolute;inset:0;z-index:-1;pointer-events:none;color:var(--accent);
}
.coquetteFlowers svg{position:absolute;height:auto;overflow:visible}
.coquetteFlowers .flowerSweep{
 left:-1%;top:14%;width:clamp(89px,23%,192px);opacity:.47;transform:rotate(-10deg);
 mask-image:linear-gradient(109deg,#000 16%,#000 47%,#0005 74%,transparent 95%);
}
.coquetteFlowers .flowerDrift{
 right:-1%;top:41%;width:clamp(67px,18%,151px);opacity:.34;transform:rotate(15deg);
 mask-image:linear-gradient(250deg,#000 17%,#000 42%,#0005 70%,transparent 93%);
}
@media(max-width:460px){
 .coquetteFlowers .flowerSweep{left:-2%;top:12%;opacity:.39}
 .coquetteFlowers .flowerDrift{right:-2%;top:48%;opacity:.32}
}
@media(prefers-reduced-motion:no-preference){
 :root[data-look="coquette"] .flowerBloom{
  transform-box:fill-box;transform-origin:center bottom;
  animation:flower-open .75s .10s ease-out both;
 }
 :root[data-look="coquette"] .flowerDrift .flowerBloom{animation-delay:.26s}
 :root[data-look="coquette"] .flowerBud{animation-delay:.36s}
}
@keyframes flower-open{
 from{opacity:0;transform:scale(.62,.80)}
 to{opacity:1;transform:scale(1)}
}

/* Coquette botanical stationery: each tab has its own composition without extra layout. */
.pageFlowers{display:none}
:root[data-look="coquette"] .flowerSurface{position:relative;isolation:isolate}
:root[data-look="coquette"] .pageFlowers{
 display:block;position:absolute;inset:0;overflow:hidden;overflow:clip;
 border-radius:inherit;z-index:-1;pointer-events:none;color:var(--accent);
}
.pageFlowers svg{position:absolute;height:auto;overflow:visible}
.pageFlowers[data-flower-region="round"]{
 inset:0 -8px;
 mask-image:linear-gradient(to bottom,transparent,#000 13%,#000 85%,transparent);
}
.pageFlowers[data-flower-region="round"] svg{
 left:var(--bloom-x,35%);top:var(--bloom-y,-88px);width:clamp(178px,34vw,370px);
 transform:rotate(var(--bloom-angle,-39deg));opacity:var(--bloom-alpha,.29);
 mask-image:linear-gradient(105deg,transparent,#000 27%,#000 60%,transparent 97%);
}
[data-flower-view="team"]{--bloom-x:13%;--bloom-y:-110px;--bloom-angle:-53deg;--bloom-alpha:.33}
[data-flower-view="waivers"]{--bloom-x:37%;--bloom-y:-123px;--bloom-angle:47deg;--bloom-alpha:.32}
[data-flower-view="compare"]{--bloom-x:25%;--bloom-y:-82px;--bloom-angle:-17deg;--bloom-alpha:.32}
[data-flower-view="plan"]{--bloom-x:42%;--bloom-y:-145px;--bloom-angle:52deg;--bloom-alpha:.31}
[data-flower-view="league"]{--bloom-x:28%;--bloom-y:-73px;--bloom-angle:12deg;--bloom-alpha:.31}
.pageFlowers[data-flower-region="section"]{
 inset:-8px -1px;
 mask-image:linear-gradient(to bottom,transparent,#000 21%,#000 73%,transparent);
}
.pageFlowers[data-flower-region="section"] svg{
 right:var(--section-x,5%);top:var(--section-y,-104px);width:clamp(168px,32vw,340px);
 opacity:.29;transform:rotate(var(--section-angle,12deg));
 mask-image:linear-gradient(108deg,transparent,#000 30%,#000 68%,transparent);
}
[data-flower-view="waivers"]{--section-x:16%;--section-y:-100px;--section-angle:-17deg}
[data-flower-view="compare"]{--section-x:2%;--section-y:-105px;--section-angle:-57deg}
[data-flower-view="plan"]{--section-x:19%;--section-y:-103px;--section-angle:32deg}
[data-flower-view="league"]{--section-x:4%;--section-y:-126px;--section-angle:49deg}
.pageFlowers[data-flower-region="footer"]{
 inset:0 -6px;mask-image:linear-gradient(to bottom,transparent,#000 35%,transparent);
}
.pageFlowers[data-flower-region="footer"] svg{
 width:clamp(165px,26vw,290px);top:-100px;left:38%;opacity:.27;transform:rotate(-36deg);
}
.coquetteFlowers .flowerSweep{width:clamp(114px,29%,238px)}
.coquetteFlowers .flowerDrift{width:clamp(90px,24%,187px)}
@media(max-width:600px){
 .pageFlowers[data-flower-region="round"] svg{top:calc(var(--bloom-y,-88px) + 60px)}
 .pageFlowers[data-flower-region="section"] svg{top:calc(var(--section-y,-104px) + 55px)}
 .pageFlowers[data-flower-region="footer"] svg{top:-65px;left:22%}
}

/* Matchday. Reserve the same two lines before, during and after kickoff. */
.matchPitch{height:auto;min-height:clamp(550px,45vw,612px);gap:12px;padding-block:16px}
.matchPitch .pitchRow{flex:1 0 auto}
.playerTile{container-type:inline-size}
.player .tag>.matchUpcoming,.player .tag>.pitchResult,.player .tag>.noMatch{
 display:grid;justify-items:center;align-content:center;min-height:2.625rem;width:100%;gap:2px;
 margin:0;font-variant-numeric:tabular-nums;line-height:1.15;font-size:.875rem;letter-spacing:0
}
.matchUpcoming>span:first-child{font-weight:620}
.kickoffTimer,.scoreRow,.pointsRow,.liveMark,.matchSides{display:inline-flex;align-items:center;justify-content:center;font-variant-numeric:tabular-nums}
.kickoffTimer{gap:4px;white-space:nowrap;font-weight:750}
.matchUpcoming .kickoffTimer{font-size:.8125rem;color:#d1f5e7}
.bench .matchUpcoming .kickoffTimer,.matchDetail .kickoffTimer{color:var(--accent)}
:root[data-look="coquette"] .matchUpcoming .kickoffTimer{color:var(--accent)}
.tag>.pitchResult{background:var(--surface);color:var(--theme-text)}
.scoreRow{gap:6px;color:var(--theme-text)}
.scoreRow img,.matchSides img{object-fit:contain}
.pointsRow{gap:6px;font-size:.8125rem;color:var(--muted);font-weight:580;line-height:1.2}
.pointsRow b{font-weight:820;color:var(--accent)}
.pitchResult.isLive{box-shadow:inset 0 -2px var(--positive)}
.isLive .pointsRow span{color:var(--positive);font-weight:800}
.liveMark{gap:5px;color:var(--positive);font-size:.8125rem;white-space:nowrap}
.liveMark::before{content:'';width:7px;height:7px;background:currentColor;border-radius:50%}
.matchDetails{display:grid;gap:8px}
.profileInner>.matchDetails{padding-bottom:14px;border-bottom:1px solid var(--line);margin-bottom:15px}
.matchDetail{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap}
.matchDetail small{display:block;margin-bottom:4px}
.matchDetail .kickoffTimer{font-size:1rem}
.matchSides{gap:6px;font-weight:700}
.matchSides img{width:20px;height:20px}
.matchSides b{margin:0 3px}
.matchReturn{text-align:right;white-space:nowrap}
.matchReturn b{font-size:1.125rem;color:var(--accent)}
.matchReturn small{margin:2px 0 0}
.matchWarning{padding:8px 12px;font-size:.875rem;color:var(--muted);background:var(--surface)}
:root[data-look="coquette"] .pitchResult{border-radius:6px}
:root[data-look="coquette"] .liveMark,:root[data-look="coquette"] .isLive .pointsRow span{color:#116152}
:root[data-look="coquette"] .pitchResult.isLive{box-shadow:inset 0 -2px #348374}
@media(max-width:880px){
 .matchPitch{min-height:clamp(510px,78vw,592px)}
}
@media(max-width:610px){
 .matchPitch{min-height:clamp(444px,113vw,525px);gap:8px;padding-block:11px}
 .player .tag>.matchUpcoming,.player .tag>.pitchResult,.player .tag>.noMatch{font-size:.8125rem;min-height:2.375rem}
 .matchPitch .jersey .kit{height:clamp(42px,11.6vw,54px)}
 .boardSource button:has(.liveMark){gap:5px}
}
@container (max-width:85px){
 .scoreRow{gap:4px}
 .scoreRow img{width:15px;height:15px}
 .pointsRow,.matchUpcoming .kickoffTimer{gap:4px;font-size:.75rem}
}
@container (max-width:70px){
 .player .tag>.matchUpcoming,.player .tag>.pitchResult,.player .tag>.noMatch{font-size:.75rem}
 .scoreRow{gap:3px}
 .scoreRow img{width:13px;height:13px}
 .pointsRow,.matchUpcoming .kickoffTimer{gap:3px;letter-spacing:-.3px}
 .matchUpcoming .kickoffTimer svg{width:11px}
}
@container (max-width:62px){
 .matchUpcoming .kickoffTimer svg{display:none}
 .pointsRow{letter-spacing:-.65px}
 .pointsRow.addedTime{font-size:.6875rem;gap:2px}
 .scoreRow{gap:2px}
 .scoreRow img{width:12px;height:12px}
}
@media(max-width:365px){
 .boardSource button:has(.liveMark) svg{display:none}
}

/* Matchday information stays readable over all pitch palettes, including Coquette.
   Keep FP and the clock together, wrapping only when narrow tiles require it. */
.player .tag>.matchUpcoming,.player .tag>.noMatch{
 background:var(--surface);color:var(--theme-text);padding:3px 2px;
}
.player .tag>.matchUpcoming{gap:3px}
.kickoffForecast{
 display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:2px 4px;
 width:100%;min-width:0;font-variant-numeric:tabular-nums;
}
.player .tag .kickoffTimer{color:var(--theme-text);font-weight:680;font-size:.75rem}
.pitchForecast{font-size:.75rem;line-height:1.2;color:var(--accent);white-space:nowrap;font-weight:850}
.kickoffForecast .kickoffTimer svg{display:none}
@container (max-width:88px){
 .kickoffForecast{gap:2px;flex-direction:column}
 .player .tag>.matchUpcoming,.player .tag>.pitchResult,.player .tag>.noMatch{min-height:3.1rem}
}
@container (max-width:62px){
 .player .tag .kickoffTimer,.pitchForecast{font-size:.75rem;letter-spacing:-.3px}
}
:root[data-look="coquette"] .matchUpcoming,:root[data-look="coquette"] .noMatch{border-radius:6px}
:root[data-look="coquette"] .player .tag .kickoffTimer{color:var(--theme-text)}
/* Keep long names and club labels in their own column, clear of the photo. */
.profile .portrait{min-height:183px;height:auto;display:grid;grid-template-columns:minmax(0,58%) minmax(0,42%);align-items:stretch}
.profile .profileText{width:100%;min-width:0;padding:17px 9px 17px 15px;gap:11px}
.profile .club{flex-wrap:wrap;line-height:1.25;white-space:normal}
.profile .titleName{min-width:0;width:100%}
.profile .titleName h2{max-width:100%;font-size:clamp(1.4rem,5.7vw,2.18rem);overflow-wrap:anywhere}
.profile .titleName.long h2{font-size:clamp(1.2rem,4.8vw,1.52rem)}
.profile .face,.profile .bigshirt{position:relative;right:auto;bottom:auto;width:100%;height:100%;max-height:220px;align-self:end;object-fit:contain;object-position:center bottom}
.profile .bigshirt{height:154px;max-height:100%;transform:rotate(6deg)}
.profile .fitness{max-width:100%;line-height:1.2;white-space:normal}
/* The league shortcut and number badge must remain visible on light themes. */
.miniLeague strong{color:var(--theme-text)}
.miniLeague>span{color:var(--muted)}
.health .number{background:var(--panel2);color:var(--theme-text);border:1px solid var(--line)}

/* Market states use the selected palette, rather than the original dark-only
   fills. Keep the selected state unmistakable on mobile and desktop. */
:root[data-look="coquette"] .segments button[aria-pressed=true]{color:var(--accent);border-color:var(--accent)}
@media(max-width:610px){
 :root[data-look="coquette"] .marketTabs button[aria-pressed=true]{
  background:var(--silk);color:var(--ink);border-color:var(--accent);
  box-shadow:inset 0 -2px var(--accent)
 }
 :root[data-look]:not([data-look="coquette"]) .marketTabs button[aria-pressed=true]{color:var(--ink)}
}

/* All boards, including locked lineups, share the round picker. */
.roundPicker{position:relative;display:flex;align-items:center;gap:4px;min-height:42px}
.roundPicker>svg{color:var(--accent);margin-top:3px}
.roundPicker select{position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:pointer;font-size:16px}
.roundPicker:focus-within{outline:2px solid var(--accent);outline-offset:2px}
.round .arrows button{min-width:38px;min-height:38px}
.dates.roundStatus{font-size:.9rem;font-weight:600;color:var(--muted);font-variant-numeric:tabular-nums;gap:12px}
.roundStatus .nextPlan{min-height:36px;gap:1px;color:var(--accent);font-weight:750;white-space:nowrap}
.boardContext.planContext{width:100%;border:none;justify-content:space-between;min-height:45px;font-size:.9rem}
.planContext strong{color:var(--theme-text)}
.selectedMatches{grid-template-columns:minmax(0,1fr)}
.fixtureCell time{order:1;margin-left:8px;font-size:.8125rem;font-weight:600}
.roundArchive.layout{max-width:none;gap:20px}
.boardHeader.archiveScore{display:flex;justify-content:space-between;align-items:center;padding:11px 8px 11px 15px;gap:8px}
.archiveScore h2{display:flex;gap:6px;align-items:center;font-size:1.125rem;letter-spacing:-.025em}
.archiveScore h2 svg{color:var(--accent)}
.archiveScore small{display:block;margin-top:3px;font-weight:540}
.roundTotal{display:flex;align-items:center;gap:2px}
.roundTotal>strong{font-size:1.68rem;letter-spacing:-.04em;font-weight:820;font-variant-numeric:tabular-nums;color:var(--accent);white-space:nowrap}
.roundTotal .infoNote summary{min-height:40px;min-width:36px}
.roundTotal .infoNoteBody{z-index:10;font-size:.9rem}
.roundTotal .infoNoteBody p+p{margin-top:8px}
.roundArchive .boardViews{flex:1}
.roundArchive .boardViews button{flex:1}
.roundAside h2{padding:16px;font-size:1.1rem;border-bottom:1px solid var(--line)}
.roundGames{padding:0 16px}
.roundGame{display:grid;grid-template-columns:1fr 86px 1fr;align-items:center;min-height:60px;font-variant-numeric:tabular-nums}
.roundGame+.roundGame,.roundList button+button{border-top:1px solid var(--line)}
.roundGame>span{display:flex;align-items:center;gap:9px;font-size:.95rem;font-weight:650}
.roundGame>span:first-child{justify-content:flex-end}
.roundGame>div{text-align:center}
.roundGame strong,.roundGame small{display:block}
.roundGame strong{font-size:1.06rem}
.roundGame small{font-size:.78rem;margin-top:2px}
.roundList{padding:4px 16px 10px}
.roundList h3,.roundList button{display:grid;grid-template-columns:minmax(0,1fr) 54px 63px 18px;text-align:right;align-items:center;width:100%;font-size:.95rem;min-height:44px;font-variant-numeric:tabular-nums}
.roundList h3{color:var(--muted);border-bottom:1px solid var(--line)}
.roundList button span:first-child,.roundList h3 span{text-align:left}
.roundList b{color:var(--accent)}
.roundList button svg{color:var(--muted);margin-left:5px}
.roundList button:hover{background:var(--panel2)}
.roundArchive .archiveLink{display:inline-block;padding:12px 1px;font-size:.875rem}
@media(max-width:880px){
 .roundAside{display:none}
 .roundArchive.layout{gap:0;grid-template-columns:minmax(0,1fr)}
 .dates.roundStatus{justify-content:space-between;gap:4px}
 .roundArchive .boardViews.seg button span{display:inline}
 .roundStatus .nextPlan{min-height:32px}
}
@media(max-width:510px){
 .dates.roundStatus{font-size:.83rem}
 .boardHeader.archiveScore{padding:9px 4px 9px 11px}
 .archiveScore h2{font-size:1rem}
 .archiveScore small{font-size:.78rem}
 .roundTotal>strong{font-size:1.45rem}
 .roundStatus .nextPlan{font-size:.83rem}
 .boardContext.planContext{font-size:.84rem}
}
@media(max-width:365px){
 .roundPicker h1{font-size:1.47rem}
 .roundPicker{gap:0}
 .round .arrows button{min-width:34px}
 .dates.roundStatus,.roundStatus .nextPlan{font-size:.76rem}
 .archiveScore small{font-size:.73rem}
 .roundTotal>strong{font-size:1.28rem}
 .fixtureCell time{grid-column:1/-1;margin-left:0}
}
:root[data-look="coquette"] .arrows button:not(:disabled):hover,
:root[data-look="coquette"] .boardViews button:hover,
:root[data-look="coquette"] .tools button:hover{background:var(--panel2);color:var(--accent)}

/* Locked rounds reuse the player card, but never show editable forecast controls. */
.roundArchive .sideProfile{margin-bottom:16px}
.roundPlayerNote{font-size:.875rem;color:var(--muted);line-height:1.45;margin:8px 0 0}

/* Show the locked projection next to the actual result, without squeezing mobile tiles. */
.pointsRow.withForecast{display:grid;grid-template-columns:max-content max-content;justify-content:center;align-items:baseline;gap:2px 4px;width:100%;min-width:0}
.pointsRow.withForecast .lockedForecast{grid-column:1/-1;display:flex;justify-content:center;align-items:baseline;flex-wrap:wrap;gap:2px 5px;min-width:0;max-width:100%;font-size:.725rem;line-height:1.25;color:var(--muted);font-weight:650}
.lockedForecast .forecastValue,.lockedForecast .forecastDelta{display:inline;white-space:nowrap;margin:0;padding:0;border:0;border-radius:0;background:none;box-shadow:none;line-height:inherit}
.lockedForecast .forecastDelta{font-weight:820}
.lockedForecast .forecastDelta.above{color:var(--positive)}
.lockedForecast .forecastDelta.below{color:var(--red)}
@container(max-width:88px){.pointsRow.withForecast{gap:2px 3px}.pointsRow.withForecast .lockedForecast{gap:2px 3px;font-size:.69rem;letter-spacing:-.15px}}

/* Read the locked round estimate and official points at a glance. */
.roundTotal{gap:9px;flex-shrink:0}
.roundMetric{display:flex;flex-direction:column;align-items:flex-end;gap:3px;line-height:1;font-variant-numeric:tabular-nums}
.roundMetric small{margin:0;font-size:.75rem;line-height:1.15;font-weight:650;color:var(--muted);white-space:nowrap}
.roundMetric strong{font-size:1.48rem;letter-spacing:-.035em;font-weight:820;color:var(--theme-text);white-space:nowrap}
.roundMetric.roundActual{border-left:1px solid var(--line);padding-left:12px;min-width:48px}
.roundMetric.roundActual strong{color:var(--accent)}
@media(max-width:510px){
 .roundTotal{gap:6px}
 .roundMetric{gap:2px}
 .roundMetric small{font-size:.68rem}
 .roundMetric strong{font-size:1.2rem}
 .roundMetric.roundActual{padding-left:7px;min-width:37px}
 .roundTotal .infoNote summary{min-width:28px}
}
`,u={19:{round:19,deadline:`2027-01-01T18:30:00Z`,captured:`2027-01-01T17:55:04.449Z`,ratings:{1:3.5,2:0,3:0,4:4.7,5:1.3,6:2.3,7:.1,8:1.8,9:2.8,10:3.3,11:.1,12:0,13:4,14:.9,15:5.7,16:3.3,17:.7,18:0,19:0,20:.2,21:0,22:0,23:0,24:0,25:.2,26:5.5,27:0,28:3.1,29:0,30:0,31:1.6,32:2.6,33:0,34:2.6,35:0,36:3.6,37:.3,38:0,39:0,40:5.9,41:1.8,42:.1,43:3.1,44:0,45:4.5,46:.5,47:2.8,48:0,49:0,50:0,51:.1,52:2.8,53:6,54:1.3,55:0,56:0,57:3.3,58:0,59:0,60:3,61:1.6,62:.2,63:0,64:2,65:0,66:1,67:2.1,68:2.7,69:2.3,70:4.3,71:.7,72:0,73:3.8,74:.4,75:0,76:0,77:.4,78:1.2,79:2.6,80:0,81:.1,82:2.9,83:0,84:0,85:4.9,86:4.1,87:3.6,88:3.6,89:0,90:0,91:1.7,92:0,93:0,94:2.4,95:3.9,96:2.8,97:0,98:3.7,99:0,100:.1,101:1,102:1.6,103:0,104:0,105:4.8,106:5.6,107:0,108:0,109:6.7,110:1.8,111:0,112:2.7,113:5.6,114:3.5,115:7.1,116:0,117:0,118:0,119:1,120:0,121:0,122:.3,123:4.9,124:6.3,125:.4,126:0,127:6.2,128:0,129:1.8,130:.4,131:0,132:0,133:0,134:0,135:0,136:.5,137:0,138:5.5,139:0,140:0,141:0,142:0,143:0,144:3,145:.2,146:0,147:0,148:0,149:3.1,150:0,151:2.8,152:0,153:2.9,154:3.7,155:3.7,156:4.4,157:1,158:0,159:5.8,160:0,161:2.8,162:0,163:0,164:.1,165:2.6,166:5.8,167:4.9,168:0,169:0,170:0,171:0,172:0,173:2.3,174:0,175:1.9,176:.5,177:0,178:0,179:0,180:0,181:0,182:.4,183:3.3,184:.7,185:2.7,186:.4,187:0,188:2.3,189:0,190:0,191:0,192:0,193:0,194:2.3,195:.1,196:0,197:0,198:2.2,199:.1,200:2,201:1.7,202:2.1,203:1.7,204:.8,205:0,206:0,207:.8,208:0,209:.4,210:2.2,211:3.9,212:.1,213:.9,214:0,215:0,216:0,217:0,218:0,219:0,220:0,221:0,222:.8,223:0,224:.4,225:0,226:2.3,227:0,228:0,229:2.8,230:3.6,231:.1,232:2,233:2.2,234:0,235:0,236:3.3,237:2.2,238:1,239:2.6,240:0,241:.8,242:1.6,243:.4,244:2,245:1.1,246:1.3,247:1.1,248:0,249:2.7,250:2.7,251:0,252:0,253:.1,254:1.6,255:.1,256:2.3,257:2.2,258:2.2,259:1.6,260:2.1,261:2.4,262:0,263:.4,264:0,265:2.4,266:.8,267:.7,268:0,269:0,270:.1,271:3.1,272:0,273:0,274:0,275:0,276:0,277:4,278:0,279:4.2,280:1.1,281:0,282:2.3,283:0,284:0,285:.3,286:3.2,287:0,288:0,289:2.4,290:2.5,291:0,292:0,293:0,294:0,295:0,296:0,297:0,298:0,299:0,300:1.7,301:0,302:0,303:0,304:1.7,305:1.4,306:.4,307:0,308:0,309:.1,310:1.3,311:0,312:0,313:1.4,314:0,315:1.3,316:.6,317:0,318:.1,319:0,320:.3,321:0,322:0,323:0,324:0,325:0,326:0,327:.2,328:4.6,329:.8,330:4.6,331:2.4,332:4.2,333:0,334:4.7,335:1.3,336:1.2,337:0,338:2.5,339:3.5,340:.5,341:0,342:0,343:.5,344:.1,345:2.5,346:5.4,347:.4,348:0,349:0,350:4,351:0,352:0,353:0,354:0,355:0,356:.2,357:.5,358:1.5,359:1.3,360:0,361:0,362:4.1,363:0,364:.4,365:0,366:6.3,367:2,368:5.6,369:1.4,370:.3,371:0,372:4.2,373:0,374:0,375:3.6,376:0,377:1.4,378:0,379:3.6,380:0,381:.2,382:0,383:0,384:2.2,385:4.9,386:0,387:2.1,388:4.1,389:1.8,390:3,391:3.5,392:0,393:2.4,394:0,395:0,396:0,397:2.5,398:.2,399:1.8,400:4.1,401:0,402:0,403:0,404:0,405:2.4,406:0,407:0,408:0,409:0,410:0,411:7.5,412:2.6,413:0,414:0,415:1.7,416:0,417:1.2,418:2.7,419:.1,420:0,421:.2,422:2.1,423:3,424:0,425:0,426:6.2,427:3.2,428:.4,429:4.4,430:0,431:.2,432:2.8,433:0,434:0,435:.1,436:0,437:0,438:0,439:0,440:.2,441:0,442:0,443:0,444:0,445:3.1,446:.1,447:.3,448:0,449:3.8,450:0,451:0,452:3.8,453:6.8,454:.9,455:.9,456:2.5,457:3.5,458:1.5,459:2.2,460:1.2,461:0,462:.1,463:0,464:.2,465:.4,466:0,467:2.7,468:0,469:2.3,470:0,471:1.3,472:3,473:.1,474:2.9,475:0,476:0,477:0,478:.9,479:0,480:5.1,481:3.8,482:.1,483:.9,484:0,485:0,486:1.1,487:0,488:2.4,489:.8,490:.1,491:1.2,492:0,493:0,494:0,495:0,496:2.8,497:0,498:.2,499:1.6,500:0,501:3.6,502:1.9,503:2.2,504:6.7,505:0,506:.8,507:0,508:0,509:0,510:0,511:0,512:1.8,513:0,514:1.1,515:2.6,516:.6,517:0,518:0,519:.2,520:.6,521:0,522:1.2,523:0,524:0,525:1.8,526:1.4,527:0,528:0,529:4.1,530:0,531:0,532:.3,533:4.5,534:5.1,535:0,536:3.1,537:0,538:0,539:4.8,540:0,541:.2,542:.6,543:.4,544:0,545:2.9,546:0,547:0,548:.4,549:0,550:.2,551:2.3,552:0,553:2.2,554:4.9,555:5.1,556:2,557:.1,558:0,559:0,560:0,561:0,562:0,563:.7,564:0,565:.2,566:2.6,567:2.9,568:.1,569:.7,570:.5,571:4.8,572:2.2,573:0,574:.2,575:0,576:.2,577:.1,578:0,579:2.3,580:3.5,581:2.1,582:.3,583:2.3,584:1.5,585:.4,586:0,587:2.2,588:1.2,589:2.5,590:0,591:1.4,592:2,593:0,594:0,595:.3,596:.1,597:4,598:.5,599:5.5,600:0,601:0,602:0,603:0,604:1,605:0,606:0,607:0,608:0,609:0,610:0,611:.2,612:0,613:1,614:3.4,615:0,616:2,617:0,618:.6,619:0,620:.3,621:0,622:0,623:0,624:0,625:.3,626:0,627:0,628:1.6,629:0,630:3.1,631:1.6,632:3.2,633:0,634:0,635:.1,636:4.1,637:.2,638:.2,639:.2,640:2.6,641:1.4,642:0,643:1,644:2.5,645:0,646:.6,647:.3,648:0,649:3.2,650:.1,651:0,652:0,653:0,654:0,655:1.1,656:1.7,657:0,658:0,659:0,660:0,661:1.2,662:0,663:0,664:0,665:0,666:0,667:0,668:1.7,669:0,670:0,671:0,672:0,673:0,674:0,675:0,676:0,677:0,678:0,679:0,680:0,681:0,682:0,683:0,684:0,685:0,686:0,687:0,688:0,689:0,690:0,691:0,692:0,693:2,694:0,695:0}},20:{round:20,deadline:`2027-01-05T18:00:00Z`,captured:`2027-01-02T11:52:21.931Z`,ratings:{1:2.9,2:0,3:0,4:4,5:1.1,6:1.8,7:.1,8:1.6,9:2.3,10:2.4,11:.1,12:.2,13:3.4,14:.6,15:4.8,16:2.7,17:.5,18:0,19:0,20:.2,21:0,22:0,23:0,24:0,25:.2,26:4.7,27:0,28:3.3,29:0,30:0,31:1.4,32:2.1,33:0,34:2.5,35:0,36:3.4,37:.2,38:0,39:0,40:6.5,41:1.6,42:.1,43:3.3,44:0,45:4.4,46:.5,47:2.7,48:0,49:0,50:0,51:.1,52:2.8,53:5.8,54:.9,55:0,56:0,57:2.3,58:0,59:0,60:2.2,61:1.1,62:.1,63:0,64:1.4,65:0,66:.9,67:1.6,68:2.3,69:1.8,70:3.8,71:.6,72:0,73:2.9,74:.3,75:0,76:0,77:.3,78:.9,79:2.1,80:0,81:.1,82:1.7,83:0,84:0,85:3.1,86:2.6,87:2.2,88:2.2,89:0,90:0,91:2.1,92:0,93:0,94:1.4,95:2,96:1.7,97:0,98:2.2,99:0,100:.1,101:1.1,102:1,103:0,104:0,105:3,106:3.6,107:0,108:0,109:5.1,110:2.2,111:0,112:3.9,113:4,114:3.1,115:5.8,116:0,117:0,118:0,119:.7,120:0,121:0,122:.2,123:4,124:5.3,125:.3,126:0,127:5.2,128:0,129:1.5,130:.3,131:0,132:0,133:0,134:0,135:0,136:.5,137:0,138:4.7,139:0,140:0,141:0,142:0,143:0,144:3.1,145:.3,146:0,147:0,148:0,149:2.8,150:0,151:2.7,152:0,153:3.3,154:4,155:2.4,156:4.5,157:.8,158:0,159:6.3,160:0,161:3,162:0,163:0,164:.1,165:3,166:5.6,167:4.3,168:0,169:0,170:0,171:0,172:0,173:2.8,174:0,175:2.3,176:.7,177:0,178:0,179:0,180:0,181:0,182:.5,183:3.9,184:.9,185:3.2,186:.4,187:0,188:2.7,189:0,190:0,191:0,192:0,193:0,194:2.7,195:.2,196:0,197:0,198:2.2,199:.1,200:2.3,201:1.3,202:2.2,203:1.9,204:.8,205:0,206:0,207:.9,208:0,209:.6,210:2.5,211:4.2,212:.1,213:.8,214:0,215:0,216:0,217:0,218:0,219:0,220:0,221:0,222:.9,223:0,224:.5,225:0,226:2.8,227:0,228:0,229:3.3,230:2.8,231:.1,232:1.6,233:0,234:0,235:0,236:3.8,237:1.6,238:1,239:2.9,240:0,241:.8,242:1.8,243:1,244:0,245:1.3,246:1.4,247:.8,248:0,249:2.8,250:2.5,251:0,252:0,253:.1,254:1.6,255:.1,256:2.1,257:2.1,258:2.1,259:2.2,260:1.8,261:2.3,262:0,263:.4,264:0,265:2.2,266:.7,267:1,268:0,269:0,270:.1,271:2.9,272:0,273:0,274:0,275:0,276:0,277:4,278:0,279:3.8,280:1,281:0,282:2.3,283:0,284:0,285:.3,286:3,287:0,288:0,289:2.3,290:2.3,291:0,292:0,293:0,294:0,295:0,296:0,297:0,298:0,299:0,300:2.3,301:0,302:0,303:0,304:2.4,305:1.9,306:.6,307:0,308:0,309:.1,310:1.8,311:0,312:0,313:1.9,314:0,315:1.8,316:1,317:0,318:.2,319:0,320:.4,321:0,322:0,323:0,324:0,325:0,326:0,327:.2,328:3.5,329:.7,330:4.3,331:2.2,332:3.8,333:0,334:4.1,335:1,336:1.4,337:0,338:2,339:3.9,340:.5,341:0,342:0,343:.4,344:.1,345:2.5,346:5.6,347:.3,348:0,349:0,350:3.3,351:0,352:0,353:0,354:0,355:0,356:.2,357:.4,358:1.3,359:1.1,360:0,361:0,362:3.2,363:0,364:.2,365:0,366:4.8,367:1.7,368:4.8,369:1.1,370:.2,371:0,372:3.3,373:0,374:0,375:3,376:0,377:1,378:0,379:3.1,380:0,381:.2,382:0,383:0,384:1.6,385:4.2,386:0,387:1.8,388:2.9,389:1.1,390:2.6,391:2.4,392:0,393:1.5,394:0,395:0,396:0,397:2.1,398:.2,399:1.6,400:3.1,401:0,402:0,403:0,404:0,405:2.7,406:0,407:0,408:0,409:0,410:0,411:5.9,412:2.9,413:0,414:0,415:1.8,416:0,417:1.2,418:3.1,419:.1,420:0,421:.2,422:2.4,423:2.8,424:0,425:0,426:7.1,427:3.3,428:.5,429:5,430:0,431:.2,432:2.8,433:0,434:0,435:.1,436:0,437:0,438:0,439:0,440:.2,441:0,442:0,443:0,444:0,445:3.1,446:.1,447:.4,448:0,449:4.1,450:0,451:0,452:3.1,453:6.5,454:.7,455:1.3,456:2.7,457:4,458:1.7,459:2.3,460:1.2,461:0,462:.1,463:0,464:.2,465:.5,466:0,467:2.1,468:0,469:1.9,470:0,471:1.1,472:2.3,473:.1,474:2.2,475:0,476:0,477:0,478:.8,479:0,480:3.8,481:3.1,482:.1,483:.8,484:0,485:0,486:1,487:0,488:2,489:.4,490:.1,491:1,492:0,493:0,494:0,495:0,496:3.9,497:0,498:.3,499:2.3,500:0,501:2.9,502:2.7,503:3.1,504:5.5,505:0,506:1.2,507:0,508:0,509:0,510:0,511:0,512:2.5,513:0,514:1.6,515:3.7,516:.9,517:0,518:0,519:.3,520:.9,521:.1,522:1.6,523:0,524:0,525:2.6,526:2,527:0,528:0,529:3.3,530:0,531:0,532:.2,533:3.7,534:4.1,535:0,536:2.5,537:0,538:0,539:3.9,540:0,541:.2,542:.5,543:0,544:0,545:2.3,546:0,547:0,548:.3,549:0,550:.2,551:2,552:0,553:1.5,554:4.3,555:3.8,556:1.2,557:.1,558:0,559:0,560:0,561:0,562:0,563:.9,564:.1,565:.2,566:2.9,567:2.2,568:.1,569:.6,570:.4,571:4.5,572:3,573:0,574:.3,575:0,576:.2,577:.1,578:0,579:2.1,580:2.9,581:1.6,582:.2,583:2.4,584:1.7,585:.3,586:0,587:1.9,588:1.4,589:2.4,590:0,591:2,592:2.8,593:0,594:0,595:.3,596:.1,597:3.8,598:.6,599:4.8,600:0,601:0,602:0,603:0,604:1.4,605:0,606:0,607:0,608:0,609:0,610:0,611:.2,612:0,613:.8,614:2.6,615:0,616:1.5,617:0,618:.5,619:0,620:.2,621:0,622:0,623:0,624:0,625:.2,626:0,627:0,628:1.1,629:0,630:3,631:1.5,632:2.4,633:0,634:0,635:.1,636:4.7,637:.2,638:.2,639:.1,640:2.4,641:1.4,642:0,643:.9,644:2.4,645:0,646:.8,647:.2,648:0,649:3.7,650:.1,651:0,652:0,653:0,654:0,655:1.4,656:2,657:0,658:0,659:0,660:0,661:.8,662:0,663:0,664:0,665:0,666:0,667:0,668:1.5,669:0,670:0,671:0,672:0,673:0,674:0,675:0,676:0,677:0,678:0,679:0,680:0,681:0,682:0,683:0,684:0,685:0,686:0,687:0,688:0,689:0,690:0,691:0,692:0,693:1.6,694:0,695:0}}};function d(e,t,n){if(!n||n.replayed||n.round!==e.id||n.deadline!==e.deadline||!Number.isFinite(Date.parse(n.captured))||Date.parse(n.captured)>=Date.parse(e.deadline)||!n.ratings)return null;let r={};for(let{id:e}of t){let t=n.ratings[e];typeof t==`number`&&Number.isFinite(t)&&t>=0&&(r[e]=t)}return Object.keys(r).length?{captured:n.captured,ratings:r}:null}function f(e,t,n){if(!e||e.round!==t.id||e.report?.round!==t.id||e.day?.round!==t.id||e.deadline!==t.deadline||!Number.isFinite(e.day.fetched)||e.day.fetched<Date.parse(t.deadline)||!Array.isArray(e.day.matches)||!e.day.matches.length||!Array.isArray(e.lineup)||!e.lineup.every((t,n)=>t?.position===n+1&&Number.isInteger(t.points)&&e.day.totals?.[t.id]===t.points))return!1;let r=new Set(n.teams.map(e=>e.id));return e.lineup.some(t=>!r.has(e.clubs?.[t.id]))||e.day.matches.some(t=>!t?.players||!r.has(t.home)||!r.has(t.away)||t.home===t.away||e.report.final&&t.phase!==`done`&&t.phase!==`postponed`)?!1:Number.isInteger(e.report.actual)&&i(e.lineup.map(e=>e.id),Object.fromEntries(n.players.map(e=>[e.id,e])))}function p(e,t,n){if(t?.entryID!==e.entryID||t.season!==e.season||!t.rounds)return e;let r={...e.rounds};for(let e of n.weeks){let i=t.rounds[e.id],a=r[e.id];f(i,e,n)&&(a?.deadline===e.deadline&&(a.day.fetched>i.day.fetched||a.report.final&&!i.report.final)||(r[e.id]=i))}return{...e,rounds:r}}var m=`draftroom-pages:private-import`;function h(){try{return g(JSON.parse(localStorage.getItem(m)||`null`))}catch{return null}}function g(e){let t=e;if(!t||!Array.isArray(t.players)||t.players.length<450||!Array.isArray(t.weeks)||t.weeks.length!==38||!Array.isArray(t.teams)||t.teams.length!==20||!Array.isArray(t.fixtures)||!Number.isFinite(Date.parse(t.date)))return null;let n=t.league;if(!n||!Number.isSafeInteger(n.id)||n.id<=0||!Array.isArray(n.squad)||n.squad.length!==15||!Array.isArray(n.sides)||!Array.isArray(n.free)||!Array.isArray(n.locked)||!Number.isFinite(Date.parse(n.asOf)))return null;let r=new Set(t.players.map(e=>e.id));return n.sides.some(e=>!Array.isArray(e.ids)||e.ids.length!==15||e.ids.some(e=>!r.has(e)))||n.squad.some(e=>!r.has(e))||!_(t)?null:t}function _(e){let t=e.league,n=t.sides.filter(e=>t.squad.every(t=>e.ids.includes(t)));return n.length!==1||!Number.isSafeInteger(n[0].id)||n[0].id<=0?null:{entryID:n[0].id,leagueID:t.id}}function v(e){localStorage.setItem(m,JSON.stringify(e))}function y(){localStorage.removeItem(m)}var b=(e,t=200)=>new Response(JSON.stringify(e),{status:t,headers:{"content-type":`application/json`}});function x(e,t,n){let i=h(),o=n,s=o?{entryID:208937,leagueID:o.id}:i&&_(i),c=`draftroom-pages:plan:`+String(s?.entryID??`demo`),l=()=>{try{return JSON.parse(localStorage.getItem(c)||`null`)??{revision:0,plan:null}}catch{return{revision:0,plan:null}}},m=e,g=Date.now(),v=r,y=`draftroom-pages:archive:`+v.entryID+`:`+v.season;try{v=p(v,JSON.parse(localStorage.getItem(y)??`null`),m)}catch{}let x,T=0;async function E(){return Date.now()-T<12e3?!0:(x||=(async()=>{try{let e=await S(`rounds.json`,t,AbortSignal.timeout(1e4));if(!e.ok)return!1;let n=await e.json();if(n?.entryID!==s?.entryID||n.season!==v.season||!n.rounds)return!1;v=p(v,n,m);try{localStorage.setItem(y,JSON.stringify(v))}catch{}return T=Date.now(),!0}catch{return!1}finally{x=void 0}})(),x)}let D=()=>o?{...m,league:o}:i&&Date.parse(i.date)>=Date.parse(m.date)?i:i?{...m,league:i.league,roundReview:i.roundReview}:m;return async(e,n)=>{try{let r=new URL(e,location.origin);if(r.pathname===`/api/data`){if(Date.now()-g>=6e4){g=Date.now();let[e,n]=await Promise.all([C(t),w(t)]);Date.parse(e.date)>=Date.parse(m.date)&&(m=e),n&&(!o||Date.parse(n.asOf)>=Date.parse(o.asOf))&&(o=n)}return b(D())}if(r.pathname===`/api/plan`){if(n?.method===`PUT`){let e=JSON.parse(String(n.body??`{}`)),t=l();if(e.revision!==t.revision)return b({conflict:!0},409);if(!Array.isArray(e.plan?.base)||e.plan.base.length!==15)return b({},400);let r=t.revision+1;return localStorage.setItem(c,JSON.stringify({revision:r,plan:e.plan})),b({revision:r})}return b(l())}if([`/api/round-archive`,`/api/matchday`,`/api/calibration`].includes(r.pathname)){if(!o||s?.entryID!==v.entryID||v.season!==m.weeks[0].deadline.slice(0,4))return b({},404);if(r.pathname===`/api/calibration`)return await E(),b({...a(m.weeks.flatMap(e=>{let t=v.rounds[e.id];return f(t,e,m)&&t.report.final&&t.report.forecast!==null?[t.report]:[]}).reverse().slice(0,8)),missing:0});let e=Number(r.searchParams.get(`r`)),t=m.weeks.find(t=>t.id===e);if(!t)return b({},400);if(Date.parse(t.deadline)>Date.now())return b({},404);let n=v.rounds[e],i=n?.report.final&&f(n,t,m)||await E(),c=v.rounds[e];if(!f(c,t,m))return b({},404);if(r.pathname===`/api/matchday`)return b(c.day);let l=u[e],p=c.playerForecast??(l?.captured===c.report.captured?d(t,c.lineup,l):null);return b({...c,playerForecast:p,stale:!c.report.final&&(!i||Date.now()-c.day.fetched>45*6e4)})}return b({},404)}catch{return b({error:`Data er ikke tilgjengelig`},503)}}}async function S(e,t,n){if(location.hostname===`olivertrx.github.io`)try{let t=await fetch(`https://raw.githubusercontent.com/olivertrx/Draftroom/main/pages-feed/`+e,{cache:`no-store`,credentials:`omit`,signal:n?AbortSignal.any([n,AbortSignal.timeout(5e3)]):AbortSignal.timeout(8e3)});if(t.ok)return t}catch{}return fetch(new URL(`pages-feed/`+e,t),{cache:`no-store`,signal:n??AbortSignal.timeout(8e3)})}async function C(e){try{let t=await S(`data.json`,e);if(t.ok){let e=await t.json();if(e?.players?.length>=450&&e?.weeks?.length===38&&!e.league&&Date.parse(e.date)>=Date.parse(o.date))return e}}catch{}return o}async function w(e){let t=e=>e?.entryID===208937&&e?.league?.id===40270&&e.league.squad?.length===15&&e.league.sides?.some(e=>e.id===208937&&e.name===`Selvmaal`)&&Number.isFinite(Date.parse(e.league.asOf));try{let n=await S(`default-lag.json`,e);if(n.ok){let e=await n.json();if(t(e)&&Date.parse(e.league.asOf)>=Date.parse(s.league.asOf))return e.league}}catch{}return s.league}var T=n(),E=`modulepreload`,D=function(e,t){return new URL(e,t).href},O={},k=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}r=o(t.map(t=>{if(t=D(t,n),t in O)return;O[t]=!0;let r=t.endsWith(`.css`),i=r?`[rel="stylesheet"]`:``;if(n)for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}else if(document.querySelector(`link[href="${t}"]${i}`))return;let o=document.createElement(`link`);if(o.rel=r?`stylesheet`:E,r||(o.as=`script`),o.crossOrigin=``,o.href=t,a&&o.setAttribute(`nonce`,a),document.head.appendChild(o),r)return new Promise((e,n)=>{o.addEventListener(`load`,e),o.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},A=new URL(`./`,location.href).href.split(`?`)[0].split(`#`)[0],j=document.getElementById(`root`),M=document.getElementById(`pages-status`),N=h();M.textContent=`Henter Selvmaal …`;var P=document.getElementById(`pages-import`);P.addEventListener(`change`,async()=>{let e=P.files?.[0];if(e)try{if(e.size>4e6)throw Error(`For stor fil`);let t=g(JSON.parse(await e.text()));if(!t)throw Error(`Ugyldig fil`);v(t),location.reload()}catch{M.textContent=`Kan ikke lese filen. Velg en gyldig Draftrommet JSON-eksport.`}}),document.getElementById(`pages-clear`).addEventListener(`click`,()=>{confirm(`Fjern importerte private lagdata fra denne enheten?`)&&(y(),location.reload())});var F=localStorage.getItem(`draftroom-pages:source`),I=new URLSearchParams(location.hash.slice(1)),L=I.get(`source`)||F;if(L)try{let e=new URL(L);if(e.protocol===`https:`){localStorage.setItem(`draftroom-pages:source`,e.origin);let t=document.getElementById(`pages-live`);t.href=e.origin,t.hidden=!1}}catch{}try{let[e,t,...n]=await Promise.all([C(A),w(A),...Array.from({length:7},(e,t)=>fetch(new URL(`assets/bundled-assets.`+String(t).padStart(2,`0`)+`.txt`,A)).then(e=>{if(!e.ok)throw Error();return e.text()}))]),r=I.get(`league`);if(r)try{if(r.length>3e4)throw Error(`For stor import`);let t=r.replace(/-/g,`+`).replace(/_/g,`/`),n=Uint8Array.from(atob(t),e=>e.charCodeAt(0)),i=await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream(`gzip`))).text(),a=JSON.parse(i),o=g({...e,league:a});if(!o)throw Error(`Ugyldig import`);v(o),N=o,M.textContent=`Privat lag importert · lagres kun på denne enheten. Oppdateres ved ny import.`}catch{M.textContent=`Kunne ikke importere laget. Bruk JSON-filen i stedet.`}(I.has(`source`)||I.has(`league`))&&history.replaceState(null,``,location.pathname+location.search);let i=JSON.parse(n.join(``)),a=Object.fromEntries(Object.entries(i).map(([e,t])=>{let n=e.endsWith(`.png`)?`image/png`:e.endsWith(`.webp`)?`image/webp`:`font/ttf`;return[e.slice(6),`data:`+n+`;base64,`+t]})),o=e=>a[e]??new URL(e.replace(/^\//,``),A).href,s=document.createElement(`style`);s.textContent=l.replace(/url\((['"]?)(\/[^)'"]+)\1\)/g,(e,t,n)=>`url("`+o(n)+`")`),document.head.appendChild(s);let u=t??N?.league,d=t?{entryID:208937,leagueID:40270}:N&&_(N);globalThis.__DRAFTROOM_PAGES__={fetch:x(e,A,t),asset:o,identity:d,bootstrap:{data:e,league:u,defaultTeam:!!t}},t&&document.querySelector(`.pages-strip`)?.setAttribute(`hidden`,``);let{default:f}=await k(async()=>{let{default:e}=await import(`./planner-C1OYvYcb.js`);return{default:e}},__vite__mapDeps([0,1,2,3,4,5]),import.meta.url);(0,c.createRoot)(j).render((0,T.jsx)(f,{}))}catch{j.textContent=`Kunne ikke starte appen. Prøv å laste siden på nytt.`}