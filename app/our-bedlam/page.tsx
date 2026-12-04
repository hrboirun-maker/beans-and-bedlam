import HubPage from "../../components/HubPage";
import {pageMetadata} from "../../lib/site";
import {hasContent} from "../../lib/content";
export function generateMetadata(){return pageMetadata("/our-bedlam","Meet Our Bedlam","Meet the real rescue pets behind Beans & Bedlam, with their stories, personalities and photographs.",hasContent("pets"));}
export default function Page(){return <HubPage collection="pets" title="Meet Our Bedlam" eyebrow="THE PERSONALITIES BEHIND THE NAME" intro="Every pet has a story—and a few habits that make them unforgettable. This will be the home of our real rescue family." empty="We’re gathering the actual stories and photographs before introducing each pet. Profiles will be added here as they’re ready. The lifestyle pet images elsewhere on the site are illustrative, not photographs of our rescue family."/>;}
