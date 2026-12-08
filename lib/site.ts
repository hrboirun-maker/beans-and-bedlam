import type { Metadata } from "next";
export const site = {name:"Beans & Bedlam Pet Co.",url:"https://beansandbedlam.com",email:"beansandbedlam@gmail.com"};
export const navigation = [
  {href:"/shop",label:"Shop"},
  {href:"/pet-care",label:"Pet Care Library"},
  {href:"/our-bedlam",label:"Meet Our Bedlam"},
  {href:"/rescue",label:"Rescue Corner"},
  {href:"/about",label:"About Us"},
];
export const hubs = [
  {href:"/pet-care",title:"Pet Care Library",description:"Practical guides for everyday care, pet sitting, records and emergency planning.",ready:false},
  {href:"/our-bedlam",title:"Meet Our Bedlam",description:"A place for the real pets and stories behind Beans & Bedlam.",ready:false},
  {href:"/rescue",title:"Rescue Corner",description:"Thoughtful rescue stories, lessons and ways to help.",ready:false},
  {href:"/about",title:"About Us",description:"Meet Heather and the rescue family behind Beans & Bedlam Pet Co.",ready:true},
  {href:"/resources",title:"Free Resources",description:"A home for helpful pet-care printables and practical downloads.",ready:false},
];
export function pageMetadata(path:string,title:string,description:string,ready=true,image="/images/scruffy-dog-cat-hero.webp"):Metadata {
  return {title,description,alternates:{canonical:path},robots:{index:ready,follow:true},openGraph:{title:`${title} | ${site.name}`,description,url:path,type:"website",siteName:site.name,images:[{url:image,alt:site.name}]},twitter:{card:"summary_large_image",title,description,images:[image]}};
}
