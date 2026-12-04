import HubPage from "../../components/HubPage";
import {pageMetadata} from "../../lib/site";
import {hasContent,topics} from "../../lib/content";
export function generateMetadata(){return pageMetadata("/pet-care","Pet Care Library","Practical guidance for everyday pet care, sitting, records, adoption and emergency planning.",hasContent("articles"));}
export default function Page(){return <HubPage collection="articles" title="Pet Care Library" eyebrow="HELPFUL THINGS FOR PET PEOPLE" intro="A home for clear, practical guidance for life with pets. Useful ideas, thoughtful organization, and a little less guesswork." empty="Our first guides are being prepared. We’re starting with pet sitter handoffs, emergency planning, and keeping pet medical records together. There are no published guides here yet."><section className="topic-section"><h2>Topics we’re building</h2><ul className="topic-list">{topics.map(t=><li key={t}>{t}</li>)}</ul></section></HubPage>;}
