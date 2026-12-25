import type {Metadata} from 'next'; import './globals.css';
export const metadata:Metadata={title:'Sommayadeep Saha | Software Developer & AI/ML Engineer',description:'Sommayadeep Saha builds intelligent software systems and full-stack applications.',metadataBase:new URL('https://sommayadeep.vercel.app'),alternates:{canonical:'/'},openGraph:{title:'Sommayadeep Saha',description:'Software Developer and AI/ML Engineer',type:'website'},robots:{index:true,follow:true}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
