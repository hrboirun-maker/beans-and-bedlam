import fs from "node:fs";
import path from "node:path";
import {getProduct} from "./products";
export const collections = ["articles","pets","rescue","resources"] as const;
export type Collection = typeof collections[number];
export const collectionPaths:Record<Collection,string>={articles:"/pet-care",pets:"/our-bedlam",rescue:"/rescue",resources:"/resources"};
export const topics=["Everyday Care","Emergency Planning","Pet Sitting","Adoption & Settling In","Enrichment","Senior Pets","Records & Organization"] as const;
export type ContentImage={src:string;alt:string;caption?:string};
export type ContentSection={heading?:string;paragraphs?:string[];bullets?:string[]};
export type ContentEntry={slug:string;title:string;summary:string;status:"draft"|"published";approved:boolean;author:string;publishedAt:string;updatedAt?:string;topic?:string;image?:ContentImage;sections:ContentSection[];gallery?:ContentImage[];related?:{collection:Collection;slug:string}[];productIds?:string[];sources?:{title:string;url:string}[];download?:{href:string;fileType:string;sizeLabel:string}};
const slugPattern=/^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const datePattern=/^\d{4}-\d{2}-\d{2}$/;
function dateValid(value:unknown):value is string{return typeof value==="string"&&datePattern.test(value)&&!Number.isNaN(Date.parse(value))&&new Date(value).toISOString().slice(0,10)===value;}
function text(value:unknown){return typeof value==="string"&&value.trim().length>0;}
function imageValid(image:ContentImage){return text(image.src)&&image.src.startsWith("/images/")&&!image.src.includes("..")&&text(image.alt);}
export function validatePublishedEntry(value:ContentEntry,collection:Collection):void{
  if(!value||!slugPattern.test(value.slug)||!text(value.title)||!text(value.summary)||!text(value.author)||!dateValid(value.publishedAt))throw new Error(`Invalid metadata in ${collection} content`);
  if(value.updatedAt&&(!dateValid(value.updatedAt)||value.updatedAt<value.publishedAt))throw new Error(`Invalid updated date: ${value.slug}`);
  if(!Array.isArray(value.sections)||!value.sections.length||value.sections.some(s=>(!s.paragraphs?.length&&!s.bullets?.length)||(s.paragraphs&&(!Array.isArray(s.paragraphs)||!s.paragraphs.every(text)))||(s.bullets&&(!Array.isArray(s.bullets)||!s.bullets.every(text)))))throw new Error(`Missing or invalid body: ${value.slug}`);
  if(collection==="articles"&&!topics.includes(value.topic as typeof topics[number]))throw new Error(`Choose a valid topic: ${value.slug}`);
  if(value.image&&!imageValid(value.image))throw new Error(`Invalid image/alt text: ${value.slug}`);
  if(value.gallery&&(!Array.isArray(value.gallery)||!value.gallery.every(imageValid)))throw new Error(`Invalid gallery: ${value.slug}`);
  if(value.productIds&&(!Array.isArray(value.productIds)||value.productIds.some(id=>!getProduct(id))))throw new Error(`Unknown related product: ${value.slug}`);
  if(value.related&&(!Array.isArray(value.related)||value.related.some(r=>!collections.includes(r.collection)||!slugPattern.test(r.slug))))throw new Error(`Invalid related content: ${value.slug}`);
  if(value.sources&&(!Array.isArray(value.sources)||value.sources.some(s=>!text(s.title)||!/^https:\/\//.test(s.url))))throw new Error(`Invalid source link: ${value.slug}`);
  if(collection==="resources"&&(!value.download||!value.download.href.startsWith("/downloads/")||value.download.href.includes("..")||!text(value.download.fileType)||!text(value.download.sizeLabel)))throw new Error(`A resource needs an actual downloadable file: ${value.slug}`);
}
function verifyAssets(entry:ContentEntry,root:string){
  const publicDir=path.join(root,"..","public");
  for(const image of [entry.image,...(entry.gallery??[])].filter(Boolean) as ContentImage[]){if(!fs.existsSync(path.join(publicDir,image.src)))throw new Error(`Missing image: ${image.src}`);}
  if(entry.download&&!fs.existsSync(path.join(publicDir,entry.download.href)))throw new Error(`Missing resource file: ${entry.download.href}`);
}
export function getPublished(collection:Collection,root=path.join(process.cwd(),"content")):ContentEntry[]{
  const dir=path.join(root,collection);if(!fs.existsSync(dir))return [];
  return fs.readdirSync(dir).filter(name=>name.endsWith(".json")).flatMap(name=>{
    const entry=JSON.parse(fs.readFileSync(path.join(dir,name),"utf8")) as ContentEntry;
    // Draft records never reach a route, index, relationship, metadata or sitemap.
    if(entry.status!=="published"||entry.approved!==true)return [];
    validatePublishedEntry(entry,collection);
    if(name!==`${entry.slug}.json`)throw new Error(`Filename must match slug: ${name}`);
    if(entry.publishedAt>new Date().toLocaleDateString("en-CA",{timeZone:"America/Chicago"}))return [];
    verifyAssets(entry,root);return [entry];
  }).sort((a,b)=>b.publishedAt.localeCompare(a.publishedAt));
}
export function getEntry(collection:Collection,slug:string){if(!slugPattern.test(slug))return undefined;return getPublished(collection).find(entry=>entry.slug===slug);}
export function hasContent(collection:Collection){return getPublished(collection).length>0;}
