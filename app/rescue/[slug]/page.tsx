import ContentPage, {contentMetadata} from "../../../components/ContentPage";
import {getPublished} from "../../../lib/content";
export const dynamicParams=true;
export function generateStaticParams(){return getPublished("rescue").map(entry=>({slug:entry.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){return contentMetadata("rescue",(await params).slug);}
export default async function Page({params}:{params:Promise<{slug:string}>}){return <ContentPage collection="rescue" slug={(await params).slug}/>;}
