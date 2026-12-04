import Link from "next/link";
import Breadcrumbs from "./Breadcrumbs";
import ContentIndex from "./ContentIndex";
import {getPublished,collectionPaths,topics,type Collection} from "../lib/content";
export default function HubPage({collection,title,eyebrow,intro,empty,children}:{collection:Collection;title:string;eyebrow:string;intro:string;empty:string;children?:React.ReactNode}){
 const entries=getPublished(collection);return <div className="content-page container"><Breadcrumbs items={[{label:title,href:collectionPaths[collection]}]}/><header className="page-heading"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{intro}</p></header>{entries.length?<ContentIndex base={collectionPaths[collection]} entries={entries.map(({slug,title,summary,topic})=>({slug,title,summary,topic}))} topics={collection==="articles"?topics:undefined}/>:<section className="intro-state"><h2>A little more is on the way.</h2><p>{empty}</p></section>}{children}<aside className="hub-connections" aria-label="More to explore"><h2>Make yourself at home.</h2><div><Link href="/shop">Explore the shop</Link><Link href="/pet-care">Pet Care Library</Link><Link href="/our-bedlam">Meet Our Bedlam</Link><Link href="/rescue">Rescue Corner</Link><Link href="/resources">Free Resources</Link></div></aside></div>;
}
