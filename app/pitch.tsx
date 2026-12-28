import {FieldFlowers} from './coquette-decoration'
export function Turf(){
 return <><svg className="field" viewBox="0 0 720 540" preserveAspectRatio="none" aria-hidden="true">
  <rect width="720" height="540" fill="var(--field-base, #174b3e)"/>
  <path d="M24 84h672v64H24zm0 128h672v128H24zm0 192h672v64H24z" fill="var(--field-stripe, #1a5042)"/>
  <g stroke="var(--field-mark, #a1ccb5)" strokeOpacity=".47" strokeWidth="1.5" fill="none">
   <rect x="24" y="20" width="672" height="500"/>
   <path d="M24 270h672M181 20v88h358V20m-358 500v-88h358v88M280 20v33h160V20m-160 500v-33h160v33"/>
   <path d="M296 108a74 39 0 0 0 128 0m-128 324a74 39 0 0 1 128 0"/>
   <circle cx="360" cy="270" r="61"/>
  </g>
  <g fill="var(--field-mark, #a1ccb5)" opacity=".55"><circle cx="360" cy="270" r="2.5"/><circle cx="360" cy="84" r="2.5"/><circle cx="360" cy="456" r="2.5"/></g>
 </svg><FieldFlowers/></>
}
