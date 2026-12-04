import HubPage from "../../components/HubPage";
import {pageMetadata} from "../../lib/site";
import {hasContent} from "../../lib/content";
export function generateMetadata(){return pageMetadata("/resources","Free Resources","A growing home for practical free pet-care printables and checklists from Beans & Bedlam.",hasContent("resources"));}
export default function Page(){return <HubPage collection="resources" title="Free Resources" eyebrow="A LITTLE HELP, ON US" intro="Simple tools for everyday pet care. This will be the home of our free printables, with clear descriptions and easy downloads." empty="Our first free resources—a Pet Sitter Quick-Reference Sheet and an Emergency Pet Contact Card—are in preparation. Downloads are not available yet. These will be separate from the complete paid binders in our shop."/>;}
