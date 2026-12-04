import Link from "next/link";
import type { Metadata } from "next";
import EtsyLink from "../components/EtsyLink";
import { binders } from "../lib/products";
import { pageMetadata } from "../lib/site";

export const metadata: Metadata = { ...pageMetadata("/", "Big love. Little paws. Occasional chaos.", "Thoughtful finds for pets and the people who love them. Explore pet care printables, mugs, gifts, and apparel."), title: "Beans & Bedlam Pet Co. | Big Love. Little Paws. Occasional Chaos." };

const categories = [
  { name: "Pet care printables", image: "/images/vintage-cover.webp", alt: "Actual Vintage Pet Emergency & Care Binder cover", href: "#binders", cover: true },
  { name: "Mugs & gifts", image: "/images/haunt-mess-express-mug.jpg", alt: "Beans & Bedlam Haunt Mess Express dog and cat mug", href: "https://www.etsy.com/listing/4595630880/halloween-dog-and-cat-coffee-mug-funny", cover: false },
  { name: "Apparel", image: "/images/three-cats-chaos-hoodie.jpg", alt: "White Beans & Bedlam Three Cats & Chaos cat hoodie", href: "https://www.etsy.com/listing/4595646754/halloween-cat-hoodie-black-cat-lover", cover: false },
];

function Paw() {
  return <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true"><ellipse cx="13" cy="25" rx="6" ry="9" transform="rotate(-25 13 25)"/><ellipse cx="26" cy="14" rx="6" ry="9" transform="rotate(-10 26 14)"/><ellipse cx="42" cy="14" rx="6" ry="9" transform="rotate(10 42 14)"/><ellipse cx="54" cy="27" rx="6" ry="9" transform="rotate(25 54 27)"/><path d="M21 39c6-13 15-13 22 0 5 6 8 16 0 18-5 1-8-4-12-3-6 1-9 5-14 2-6-4-1-12 4-17Z"/></svg>;
}
export default function Home() {
  return <>
      <section className="hero" aria-labelledby="hero-title"><div className="container hero-inner">
        <div className="hero-copy"><h1 id="hero-title">Big love.<br/>Little paws.<br/>Occasional chaos.</h1><p>Thoughtful finds for pets and<br className="desktop-break"/> the people who love them.</p><a className="button" href="/shop">Explore the shop</a><a className="text-link hero-story-link" href="/about">Meet Beans &amp; Bedlam</a></div>
        <div className="hero-photo"><img src="/images/scruffy-dog-cat-hero.webp" alt="A happy scruffy mixed-breed dog and gray tabby cat relaxing together in a sunny home" width="1536" height="1024" fetchPriority="high" /></div>
      </div></section>
      <section id="shop" className="shop-section container" aria-labelledby="shop-title"><h2 id="shop-title">A little something for your kind of bedlam.</h2><div className="category-grid">
        {categories.map(item => <article className="category" key={item.name}><a className={`category-photo${item.cover ? " cover-photo" : ""}`} href={item.href} {...(item.href.startsWith("https:") ? { target: "_blank", rel: "noopener noreferrer" } : {})} aria-label={`Explore ${item.name.toLowerCase()}`}><img src={item.image} alt={item.alt} width={item.cover ? 773 : 1100} height={item.cover ? 1000 : 1375} loading="lazy" /></a><h3>{item.name}</h3><a className="text-link" href={item.href} {...(item.href.startsWith("https:") ? { target: "_blank", rel: "noopener noreferrer" } : {})} aria-label={`Explore ${item.name.toLowerCase()}`}>Explore</a></article>)}
      </div></section>
      <section className="story container" id="why" aria-labelledby="story-title"><div className="story-photo"><img src="/images/pets-at-home.webp" alt="A mixed-breed dog resting beside a relaxed tabby cat at home" width="1536" height="1024" loading="lazy" /></div><div className="story-copy"><h2 id="story-title">For pets. For their<br className="desktop-break"/> people. For real life.</h2><p>Practical help, playful finds, and a whole lot of love for the animals who make a house a home.</p><Link className="text-link" href="/about">Our story</Link></div></section>
      <section className="binder-section container" id="binders" aria-labelledby="binder-title"><div className="binder-feature"><div className="feature-cover"><img src="/images/clean-minimal-cover.webp" alt="Actual Clean & Minimal Pet Emergency & Care Binder cover" width="773" height="1000" loading="lazy" /></div><div className="binder-copy"><p className="eyebrow">A LITTLE PEACE OF MIND</p><h2 id="binder-title">Their care, all together.</h2><p>Explore our four Pet Emergency &amp; Care Binder editions. Printable and fillable PDFs, plus a quick-start guide.</p><details className="binder-details"><summary className="button">Browse the binders</summary><div className="binder-options"><p className="binder-intro">Each edition includes the same 41 pages in printable and fillable PDF formats, plus a quick-start guide. US Letter · Digital download · Personal use</p><div className="binder-grid">{binders.map(b => <article className="binder-card" key={b.name}><EtsyLink href={b.url} className="binder-cover" label={`View ${b.name} Edition on Etsy`}><img src={b.image} alt={`Actual ${b.name} binder cover`} width="773" height="1000" loading="lazy" /></EtsyLink><h3>{b.name}</h3><p className="price">{b.price}</p><EtsyLink href={b.url} className="text-link" label={`Shop ${b.name} Edition on Etsy`}>Shop on Etsy</EtsyLink></article>)}</div></div></details></div></div></section>
      <section className="resources container" id="resources" aria-labelledby="resources-title"><details><summary id="resources-title">Pet care resources <span className="resource-note">Guides in the works</span></summary><div className="resource-content"><p>Simple guides and thoughtful checklists for everyday life with pets. More resources are on the way.</p><Link className="text-link" href="/pet-care">Explore the Pet Care Library</Link> <Link className="text-link" href="/resources">Free Resources</Link><div className="resource-grid"><div><h3>Pet sitter prep</h3><p>What to leave behind before you head out.</p></div><div><h3>Emergency-ready pets</h3><p>Little steps that make a big difference.</p></div><div><h3>Keeping it organized</h3><p>Simple systems for records and routines.</p></div></div></div></details></section>
      <section className="contact container" id="contact" aria-labelledby="contact-title"><div className="contact-paw"><Paw/></div><div><h2 id="contact-title">All paws welcome.</h2><p>Questions or just want to say hello?</p><a className="text-link" href="mailto:beansandbedlam@gmail.com">Say hello</a></div></section>
  </>;
}
