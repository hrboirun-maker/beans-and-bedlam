"use client";
import Link from "next/link";
import {useState} from "react";
type Card={slug:string;title:string;summary:string;topic?:string};
export default function ContentIndex({entries,base,topics}:{entries:Card[];base:string;topics?:readonly string[]}){
  const [query,setQuery]=useState("");const [topic,setTopic]=useState("");
  const matches=entries.filter(e=>(!topic||e.topic===topic)&&`${e.title} ${e.summary}`.toLowerCase().includes(query.toLowerCase().trim()));
  return <><div className="index-controls"><label>Search this collection<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search titles and summaries"/></label>{topics&&<label>Topic<select value={topic} onChange={e=>setTopic(e.target.value)}><option value="">All topics</option>{topics.map(t=><option key={t}>{t}</option>)}</select></label>}</div><p role="status" className="index-count">{matches.length} {matches.length===1?"story or guide":"stories and guides"}</p><div className="content-card-grid">{matches.map(e=><article key={e.slug} className="content-card">{e.topic&&<p className="eyebrow">{e.topic}</p>}<h2><Link href={`${base}/${e.slug}`}>{e.title}</Link></h2><p>{e.summary}</p><Link className="text-link" href={`${base}/${e.slug}`}>Read {e.title}</Link></article>)}</div>{!matches.length&&<p>No matches yet. Try another topic or search.</p>}</>;
}
