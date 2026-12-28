export const accents=['yellow','pink','blue'] as const
export const styles=['minimal','coquette','stadium'] as const
export type Appearance={accent:typeof accents[number],style:typeof styles[number]}
export const appearanceKey='draftrommet:appearance:v1'
export const defaultAppearance:Appearance={accent:'yellow',style:'minimal'}
export function readAppearance(raw:string|null):Appearance{
 try{
  const value=raw?JSON.parse(raw):null
  return {
   accent:accents.includes(value?.accent)?value.accent:defaultAppearance.accent,
   style:styles.includes(value?.style)?value.style:defaultAppearance.style
  }
 }catch{return defaultAppearance}
}
