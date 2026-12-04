import HubPage from "../../components/HubPage";
import {pageMetadata} from "../../lib/site";
import {hasContent} from "../../lib/content";
export function generateMetadata(){return pageMetadata("/rescue","Rescue Corner","Rescue stories, practical lessons and thoughtful ways to help animals and the people caring for them.",hasContent("rescue"));}
export default function Page(){return <HubPage collection="rescue" title="Rescue Corner" eyebrow="A LITTLE COMPASSION GOES A LONG WAY" intro="A place for rescue experiences, lessons learned, and practical ways to help animals and the people caring for them." empty="Our Lessons From the Rescue series is being prepared. We’ll share verified experiences and useful resources here, with care for the privacy of the people and animals involved."/>;}
