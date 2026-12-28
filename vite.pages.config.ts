import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import {resolve} from 'node:path'
export default defineConfig({
 base:'./',publicDir:false,plugins:[react()],
 define:{'process.env.NEXT_PUBLIC_DRAFT_ENTRY_ID':'undefined','process.env.NEXT_PUBLIC_DRAFT_LEAGUE_ID':'undefined'},
 build:{outDir:'.pages-dist',emptyOutDir:true,assetsDir:'pages-app',target:'esnext',rollupOptions:{input:resolve('static-pages/index.html'),output:{manualChunks(id){
  if(id.includes('snapshot.json'))return 'football-data'
  if(id.includes('node_modules/react-dom')||id.includes('node_modules/react/')||id.includes('node_modules/scheduler'))return 'react'
  if(id.includes('node_modules/lucide-react'))return 'icons'
 }}}}
})
