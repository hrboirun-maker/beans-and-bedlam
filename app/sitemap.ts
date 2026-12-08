import type {MetadataRoute} from "next";
import {site} from "../lib/site";
import {collections,getPublished,collectionPaths} from "../lib/content";
export default function sitemap():MetadataRoute.Sitemap{
 const entries:MetadataRoute.Sitemap=[{url:site.url+"/"},{url:site.url+"/shop"},{url:site.url+"/about"}];
 for(const collection of collections){const records=getPublished(collection);if(records.length)entries.push({url:site.url+collectionPaths[collection]});for(const entry of records)entries.push({url:`${site.url}${collectionPaths[collection]}/${entry.slug}`,lastModified:entry.updatedAt??entry.publishedAt});}
 return entries;
}
