// Decorative vectors: no focusable elements, no click targets, and no external assets.
export function SkullMark({className=''}:{className?:string}){
 return <svg className={className} viewBox="0 0 36 32" fill="none" aria-hidden="true" focusable="false">
  <path d="M18 3c-8 0-13 5-13 11 0 5 3 8 7 9v4h3v-3h2v3h2v-3h2v3h3v-4c4-1 7-4 7-9 0-6-5-11-13-11Z" fill="#f4abc9" stroke="#62436e" strokeWidth="1.7" strokeLinejoin="round"/>
  <ellipse cx="13.5" cy="14.5" rx="2.3" ry="2.9" fill="#62436e"/><ellipse cx="22.5" cy="14.5" rx="2.3" ry="2.9" fill="#62436e"/>
 </svg>
}

/** Asymmetric botanical linework, deliberately behind the shirts. */
function FlowerSweep(){
 return <svg className="flowerSweep" viewBox="0 0 190 280" fill="none" focusable="false">
   <g stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 269C98 245 49 187 78 131c25-49 71-56 83-111M22 269c31-25 47-56 46-89-1-31-26-35-47-55M79 131c26-21 58-17 80 9 11 13 10 27 22 34M76 138c18-35 8-88-29-117-6-5-13-9-23-12"/>
    <path d="M45 248c16-12 27-31 30-53 4-26-2-43 16-67m23-44c22-24 38-35 51-48M67 177c-11-20-21-27-31-33m111-13c13 8 23 18 26 34" opacity=".53"/>
    <path d="M70 198q-2-18 9-32 5 18-9 32ZM59 171q-16-5-23-20 17 4 23 20Zm56-58q13-9 28-4-11 9-28 4Z" fill="currentColor" fillOpacity=".055"/>
   </g>
   <g transform="translate(82 128) rotate(-19)">
    <g className="flowerBloom" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" fill="currentColor" fillOpacity=".085">
     <path d="M0 1C-16-2-24-13-24-22c-1-7 5-15 11-15 0 5 4 6 7 11C0-18 0-9 0 1Z"/>
     <path d="M0 1C-4-14 4-22 8-27c5-6 12-6 16-13 9 9 5 26-5 33C12-3 5-2 0 1Z"/>
     <path d="M0 1c14-12 29-17 37-12 4 2 5 6 11 6C43 8 33 12 23 12 15 12 10 5 0 1Z"/>
     <path d="M0 1c9 3 13 9 18 15 8 9 3 18 9 23-14 4-24-2-26-12C-1 18 3 11 0 1Z"/>
     <path d="M0 1c3 13-2 24-15 30-8 3-16 2-26 7 2-10 2-21 11-28C-20 2-9 3 0 1Z"/>
     <path d="M0 1c-13 9-31 5-38-2-4-4-7-9-12-11 7-7 14-7 24-3C-17-11-11-3 0 1Z"/>
     <path d="M-2 1c-9-6-13-12-16-21m20 19C8-11 15-17 21-24M3 2c12-4 24-4 34-5M2 5c6 9 10 16 13 25M-4 5c-8 7-17 11-24 16M-4 2q-18-2-32-9" fill="none" opacity=".55"/>
     <path d="M-4 1q4-5 9 1m-9 0-1 3m5-5v5m4-4 1 3" fill="none"/>
    </g>
   </g>
   <g transform="translate(158 30) rotate(18)">
    <g className="flowerBloom flowerBud" stroke="currentColor" strokeWidth="1.05" strokeLinejoin="round" fill="currentColor" fillOpacity=".075">
     <path d="M0 5c-12-1-16-13-10-21 1-2 5-4 5-8 9 5 11 14 5 29Zm0 0C-3-3 0-14 7-19c6 9 5 18-7 24Z"/>
     <path d="M0 5C-5 0-7-6-8-11m8 16 6-15" fill="none" opacity=".6"/>
    </g>
   </g>
  </svg>
}

function FlowerDrift(){
 return <svg className="flowerDrift" viewBox="0 0 155 237" fill="none" focusable="false">
   <g stroke="currentColor" strokeWidth="1.19" strokeLinecap="round" strokeLinejoin="round">
    <path d="M137 229c-57-13-69-70-42-122 24-45 14-72-13-85M133 223c-43-9-75-40-87-77-9-27 3-50 24-64m26 22c-15 4-33-1-54-16C23 74 10 49 6 25"/>
    <path d="M98 207c-20-18-22-43-15-64m12-36c8-20 11-38 7-53M44 132c-2-11 4-30 11-37" opacity=".48"/>
    <path d="M84 155c12-3 20-14 26-27-12 5-24 11-26 27Zm-37-10c-14-4-20-11-22-22 13 3 19 12 22 22Z" fill="currentColor" fillOpacity=".045"/>
   </g>
   <g transform="translate(96 109) rotate(24)">
    <g className="flowerBloom" stroke="currentColor" strokeWidth="1.13" strokeLinecap="round" strokeLinejoin="round" fill="currentColor" fillOpacity=".08">
     <path d="M0 1C-10-6-20-6-24-15c-4-8 0-16 6-20 5 1 11 8 12 18 4-8 11-9 15-5C16-14 6-3 0 1Z"/>
     <path d="M0 1C8-13 20-16 29-14c2 6-3 9-3 14C25 11 10 11 0 1Z"/>
     <path d="M0 1C10 5 16 13 14 22c-8 3-16-3-17-9-4 6-13 11-18 6C-20 9-8 3 0 1Z"/>
     <path d="M0 1c-11 6-24 5-29-1-3-4-3-8-7-10 8-6 25-4 36 11Z"/>
     <path d="M-3 0q-10-10-15-23M2 1q10-6 16-7M0 3q3 8 8 13m-11-13q-7 4-12 10m11-12q-11-4-19-4" fill="none" opacity=".58"/>
    </g>
   </g>
   <g transform="translate(70 83) rotate(-35)" stroke="currentColor" strokeWidth="1.1" fill="currentColor" fillOpacity=".05">
    <path d="M0 1C-11 0-14-8-12-14c7 0 11 4 12 15Zm0 0C-4-8 0-17 6-20 12-13 9-4 0 1Zm0 0C6-6 12-7 16-5 14 1 6 4 0 1Z"/>
   </g>
  </svg>
}

function GardenStem(){
 return <svg className="flowerGarden" viewBox="0 0 250 210" fill="none" focusable="false">
  <g stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
   <path d="M4 190c24-3 54 5 87-12 30-15 53-43 76-80 15-24 40-63 78-69M72 185c38-21 45-56 24-87-9-13-15-26-12-38m68 60c19-18 42-20 58-13 16 6 26 17 37 15M110 166c42-20 60-19 98 6M47 191c39 3 53 14 78 13"/>
   <path d="M87 178c40-30 51-60 79-86 18-16 36-25 59-31m-126 57c-7-19-22-29-34-36m98 70c23 5 31 17 50 27" opacity=".53"/>
   <path d="M120 158c11-4 17-16 17-27-11 5-16 14-17 27Zm69-84c13-2 24-8 29-18-13 0-25 9-29 18ZM104 135c-13-5-18-14-22-23 12 2 20 10 22 23Zm65 20c12-6 24-3 31 3-13 4-22 2-31-3Z" fill="currentColor" fillOpacity=".05"/>
  </g>
  <g transform="translate(160 108) rotate(28)">
   <g className="flowerBloom" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" fill="currentColor" fillOpacity=".09">
    <path d="M0 1c-15-1-29-14-30-29 5 2 8-6 14-4 7 2 10 12 13 21-5-12 1-23 8-28 5 1 5 8 11 10C23-19 9-6 0 1Z"/>
    <path d="M0 1C11-13 25-16 37-11c-3 5 1 11-6 16C20 12 10 6 0 1Z"/>
    <path d="M0 1c17 4 23 15 20 29-7-3-15 3-21-4-5-5-4-17 1-25Zm0 0c-5 13-13 20-24 20-6 0-6-6-12-7 7-11 20-16 36-13Z"/>
    <path d="M0 1q-17-9-21-22M1-1q6-7 8-21M3 2q12-4 24-5M1 4q8 5 10 17M-4 4q-9 3-17 9m17-12q4-4 9 2" fill="none" opacity=".63"/>
   </g>
  </g>
  <g transform="translate(84 66) rotate(-20)" stroke="currentColor" strokeWidth="1" fill="currentColor" fillOpacity=".07">
   <path d="M0 0c-12-2-18-8-18-16 8-2 16 3 18 16Zm0 0c-6-9-4-20 3-25 7 6 7 17-3 25Zm0 0c8-12 16-16 24-11-4 7-12 11-24 11Z"/>
   <path d="M0 0q-10-5-12-10M0 0q4-8 3-17" fill="none"/>
  </g>
 </svg>
}

export function FieldFlowers(){
 return <div className="coquetteFlowers" aria-hidden="true"><FlowerSweep/><FlowerDrift/></div>
}

export function PageFlowers({design,region}:{design:'sweep'|'drift'|'garden',region:'round'|'section'|'footer'}){
 return <div className="pageFlowers" data-flower-region={region} aria-hidden="true">
  {design==='garden'?<GardenStem/>:design==='drift'?<FlowerDrift/>:<FlowerSweep/>}
 </div>
}

/** Lavender Kuromi sticker for the Coquette header. */
export function KuromiMark({className=''}:{className?:string}){
 return <svg className={className} viewBox="0 0 126 140" fill="none" aria-hidden="true" focusable="false" data-mascot="kuromi">
  <ellipse cx="64" cy="133.5" rx="29" ry="4" fill="#a975b1" opacity=".2"/>
  <g stroke="#3a2d47" strokeWidth="3.1" strokeLinecap="round" strokeLinejoin="round">
   <path d="M80 113c15 8 23-4 25-10" stroke="#674a7b"/>
   <path d="m105 94 6 10-12-1Z" fill="#ac8ccc"/>
   <path d="M49 92c-6 5-10 10-10 16 0 5 4 8 8 7-2 8-2 15 6 16 6 1 10-3 11-12 1 9 6 13 12 12 8-1 8-8 5-16 5 2 9-2 9-7 0-6-5-12-11-16Z" fill="#fffaff"/>
   <path d="M82 97c5-2 9-6 11-11 2-5 7-5 8-2 2 8-5 17-13 20" fill="#fffaff"/>
   <path d="M36 84c1 5 6 9 12 10l-2 9 18-8 18 8-2-9c6-1 11-5 12-10Z" fill="#ad92cc"/>
   <circle cx="46" cy="103" r="4.2" fill="#f2abc9"/><circle cx="82" cy="103" r="4.2" fill="#f2abc9"/>
   <path d="M64 114c-8-4-3-10 0-6 3-4 8 2 0 6Z" fill="#f4abc9" strokeWidth="1.2"/>
   <path d="M32 47 18 43 10 9c-.4-2 1-3 3-2l34 16 2 9m29 0 4-9 32-16c2-1 3 0 3 2l-9 34-14 5" fill="#ad92cc"/>
   <circle cx="11" cy="9" r="6.7" fill="#c5addc"/><circle cx="115" cy="9" r="6.7" fill="#c5addc"/>
   <circle cx="40" cy="95" r="4.6" fill="#f2abc9"/><circle cx="86" cy="95" r="4.6" fill="#f2abc9"/>
   <path d="M64 24c26 0 47 17 47 37 0 20-21 28-47 28S16 82 16 61c0-20 22-37 48-37Z" fill="#ad92cc"/>
   <path d="M64 62c-8-4-15-7-22-8-10.5 2-21 12-19 21 2.2 9 19 13.5 41 13.5S102 84 105 75c2.8-9-8-19-19-21-7 1-14 4-22 8Z" fill="#fffaff"/>
  </g>
  <path d="M64 33c-9 0-15 5-15 11.5 0 5.5 4 9 8 10v3h4v-3h2v3h3v-3h2v3h4v-3c5-2 8-5 8-10C80 38 73 33 64 33Z" fill="#ffd1e2"/>
  <ellipse cx="58" cy="45" rx="2.8" ry="3.7" fill="#6a517e"/><ellipse cx="70" cy="45" rx="2.8" ry="3.7" fill="#6a517e"/>
  <ellipse cx="37" cy="76" rx="8.6" ry="5.2" fill="#ffc7dd"/><ellipse cx="91" cy="76" rx="8.6" ry="5.2" fill="#ffc7dd"/>
  <g fill="#3a2d47"><path d="M39 63c3-1 8.5 1 11 4v4c0 5-3 7-6 7-4 0-6-3-6-8 0-2 0-5 1-7Z"/><path d="M89 63c-3-1-8.5 1-11 4v4c0 5 3 7 6 7 4 0 6-3 6-8 0-2 0-5-1-7Z"/></g>
  <path d="m41 66-4-4m6 2-3-4m47 6 4-4m-6 2 3-4" stroke="#3a2d47" strokeWidth="1.9" strokeLinecap="round"/>
  <path className="kuromiSmile" d="M60 82q4 4 8 0" stroke="#3a2d47" strokeWidth="1.9" strokeLinecap="round"/>
  <ellipse className="kuromiPucker" cx="64" cy="82" rx="2.7" ry="2.1" fill="#d874a4" stroke="#693d60" strokeWidth="1.2"/>
  <circle cx="43" cy="69" r="1.6" fill="#fffaff"/><circle cx="83" cy="69" r="1.6" fill="#fffaff"/>
  <ellipse cx="64" cy="75.5" rx="3.2" ry="2.25" fill="#f4a0c5" stroke="#603e64" strokeWidth="1.2"/>
  <g className="kuromiKiss" pointerEvents="none" data-decoration="kiss">
   <path d="M72 77c-9-6-1-12 3-7 4-5 12 0 4 7l-4 3Z" fill="#ed82b5" stroke="#a8427a" strokeWidth="1.55" strokeLinejoin="round"/>
   <path d="m94 69 2-4m4 13 4-2" stroke="#b65691" strokeWidth="1.85" strokeLinecap="round"/>
  </g>
 </svg>
}
