import type { Metadata } from "next";
import "./globals.css";
const title="Draftrommet | FPL Draft";
const description="Sett opp startelleveren, finn ledige spillere og test bytter før neste Premier League-runde.";
const image={url:"/draftrommet-preview.png",width:1200,height:630,alt:"Draftrommet, en taktisk oversikt for FPL Draft"};
export const metadata: Metadata = {
 metadataBase:new URL(process.env.NEXT_PUBLIC_DRAFT_URL || "https://example.invalid"),
 robots:{index:false,follow:false},
 openGraph:{title,description,type:"website",locale:"nb_NO",images:[image]},
 twitter:{card:"summary_large_image",title,description,images:[image]},
 title,description,
 manifest:"/manifest.webmanifest",
 appleWebApp:{capable:true,title:"Draftrommet",statusBarStyle:"default"},
 icons:{icon:"/favicon.svg",apple:"/apple-touch-icon.png"}
};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="nb"><body>{children}</body></html>
}
