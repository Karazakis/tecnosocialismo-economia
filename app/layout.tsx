import type { Metadata,Viewport } from "next";
import { headers } from "next/headers";
import { portalConfig,portalFromHost } from "@/lib/catalog";
import "./globals.css";

export async function generateMetadata():Promise<Metadata>{const portal=portalFromHost((await headers()).get("host")??"");const config=portalConfig[portal];const origin=`https://${config.host}`;return{metadataBase:new URL(origin),title:`${config.name} — Tecnosocialismo`,description:config.title,alternates:{canonical:"/"},openGraph:{title:`${config.name} — Tecnosocialismo`,description:config.title,url:origin,siteName:`Tecnosocialismo ${config.name}`,locale:"it_IT",type:"website",images:[{url:"/og.png",width:1792,height:933,alt:"Economia Tecnosocialista — dal bisogno alla capacità"}]},twitter:{card:"summary_large_image",title:`${config.name} — Tecnosocialismo`,description:config.title,images:["/og.png"]}}}
export const viewport:Viewport={colorScheme:"dark",themeColor:"#090b0a"};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="it"><body>{children}</body></html>}
