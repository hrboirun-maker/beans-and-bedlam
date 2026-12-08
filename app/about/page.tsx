import Link from "next/link";
import Breadcrumbs from "../../components/Breadcrumbs";
import { pageMetadata } from "../../lib/site";

export const metadata = pageMetadata(
  "/about",
  "Our Story — Meet Heather",
  "Meet Heather, the person behind Beans & Bedlam, and discover the rescue work, foster kittens, and beloved family pets that inspired this welcoming place for pet people.",
  true,
);

const story = [
  "I’m Heather, the person behind Beans & Bedlam. This little corner of the pet world comes from a life full of rescue animals: caring for them, learning their personalities, making room for one more, and loving the wonderfully ordinary days we get to share with them.",
  "Long before my work with A New Leash on Life began, LouLou, Addie, and Mouse were already part of our family. They lived with us alongside our older dog, Ozzie, who had originally turned up on our property and stayed. The cats had come to us from friends and neighbors who needed homes for them. Rescue was already part of our family, even before we knew how much bigger that family would become.",
  "My daughter and I started volunteering with A New Leash on Life in June 2019. She was in high school, and we homeschooled. That July, after we had lost Ozzie, we adopted Twix, a Lab–pit bull mix puppy.",
  "In August 2019, I joined A New Leash as the office manager and receptionist at its Cove location. The building was part thrift store and part rescue facility. I started learning how much happens behind the scenes: animal care, shelter intake, foster placements, and the everyday work of helping animals find homes. Cookie, our second A New Leash dog, joined us that December.",
  "When COVID closed the facilities and the animals moved into foster homes, my work changed too. I helped with office work I could do from home and any odds and ends I could lend a hand with. With a new animal facility being built on the property, we gutted the animal side of the existing building so the thrift store could expand into that space. I helped get the expanded thrift store ready to reopen and eventually managed it while construction continued on the new animal center. I later helped train the incoming manager and covered shifts across the organization's three thrift stores. At home, we were fostering mother cats and litters of kittens.",
  "In May 2021, one of those foster kittens, Rueben, became family, joining LouLou, Addie, and Mouse as our fourth cat.",
  "I had expected to join the new center's animal-care team. When the manager position opened, I decided to put my name forward—and was hired. I began helping prepare the center in May and June 2022. That July, we started welcoming a limited number of cats and dogs and opening for adoptions. I continued in operations management and animal care through December 2025.",
  "Meanwhile, the bedlam at home kept growing.",
  "Bean became our third dog in May 2023. Duckie arrived as a tiny bottle-fed kitten in November 2024, and Curbside followed in September 2025 after being brought into the store where my daughter worked. We helped both little boys grow healthy and strong, and neither ended up being a temporary guest.",
  "At our busiest, we had three dogs and six cats at home. We’ve since had to say goodbye to Mouse. Through all the changes, our crew has gotten along remarkably well. They grew up together. A full house, yes—but also a family.",
  "My daughter, Taylor, now has her own place, with Duckie, Curbside, and her cat, Binx. His name is a nod to his broken tail and her love of the Sanderson sisters and all things Halloween. These days, my household is down to three dogs and three cats. I stepped away from my paid rescue role at the end of 2025 and am taking time to enjoy my own animals, with the hope of volunteering again in the future.",
  "Beans & Bedlam brings those experiences into a place for fellow pet people. I want to share practical ways to keep care information organized, stories about the animals who make our lives fuller, helpful resources, and a little humor about the chaos that comes with loving them.",
  "You don't have to buy anything to belong here. Whether you come for a useful printable, a rescue story, or simply the comfort of knowing someone else has a house full of animal personalities, you're welcome."
];

export default function Page() {
  return <div className="content-page container">
    <Breadcrumbs items={[{ label: "About Us", href: "/about" }]} />
    <header className="page-heading">
      <p className="eyebrow">THE STORY BEHIND BEANS &amp; BEDLAM</p>
      <h1>Big love. Little paws. A house full of stories.</h1>
    </header>
    <article className="article-body" aria-label="Heather’s story">
      {story.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      <p><strong>For pets, their people, and all the bedlam in between.</strong></p>
      <p>Learn more about <a href="https://anewleash.org/">A New Leash on Life</a>, the organization where my rescue work began.</p>
    </article>
    <div className="hub-connections">
      <h2>There’s room for you here.</h2>
      <div>
        <Link href="/our-bedlam">Meet Our Bedlam</Link>
        <Link href="/rescue">Rescue Corner</Link>
        <Link href="/shop">Explore the shop</Link>
        <a href="mailto:beansandbedlam@gmail.com">Say hello</a>
      </div>
    </div>
  </div>;
}
