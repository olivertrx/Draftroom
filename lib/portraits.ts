// Portraits are addressed by the unique public FPL player code, not team or roster position.
export const localPortraits: readonly number[] = []
const cdn = 'https://resources.premierleague.com/'
export const portraitUrl=(code:number)=>cdn+'premierleague25/photos/players/500x500/'+code+'.png'
export const portraitUrls=(code:number)=>[
 portraitUrl(code),
 cdn+'premierleague25/photos/players/110x140/'+code+'.png',
 cdn+'premierleague/photos/players/250x250/p'+code+'.png',
 cdn+'premierleague/photos/players/110x140/p'+code+'.png',
]
