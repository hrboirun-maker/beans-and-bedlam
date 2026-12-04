import Link from "next/link";
import StructuredData from "./StructuredData";
import {site} from "../lib/site";
export default function Breadcrumbs({items}:{items:{label:string;href:string}[]}){const all=[{label:"Home",href:"/"},...items];return <><nav className="breadcrumbs" aria-label="Breadcrumb"><ol>{all.map((item,index)=><li key={item.href}>{index===all.length-1?<span aria-current="page">{item.label}</span>:<Link href={item.href}>{item.label}</Link>}</li>)}</ol></nav><StructuredData data={{"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:all.map((item,index)=>({"@type":"ListItem",position:index+1,name:item.label,item:site.url+item.href}))}}/></>;}
