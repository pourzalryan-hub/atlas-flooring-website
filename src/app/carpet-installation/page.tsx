import type { Metadata } from "next";
import Link from "next/link";
import ServiceLandingPage, { inlineLink } from "@/components/ServiceLandingPage";

export const metadata: Metadata = {
  title: "Carpet Installation Toronto",
  description:
    "Professional carpet installation in Toronto: free in-home measure, old carpet removed, new carpet and underpad installed by experienced carpet layers. Atlas Rug & Design Centre, since 1959.",
  alternates: { canonical: "/carpet-installation" },
  openGraph: {
    title: "Carpet Installation Toronto | Atlas Rug & Design Centre",
    description: "Professional carpet installation in Toronto, from free measure to final clean-up.",
    url: "https://www.atlasrugflooring.com/carpet-installation",
    siteName: "Atlas Rug & Design Centre",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Carpet Installation Toronto | Atlas Rug & Design Centre",
    description: "Professional carpet installation in Toronto.",
  },
};

const faqItems = [
  {
    q: "How much does carpet installation cost in Toronto?",
    a: "The total depends on the carpet you choose, the size of the area, the underpad, and extras like stairs or removing old carpet. We give an exact written quote after a free in-home measure. For typical Toronto prices per square foot, see our carpet installation cost guide.",
  },
  {
    q: "Do you remove and dispose of the old carpet?",
    a: "Yes. We pull up the old carpet, underpad and staples, take everything away, and prepare the floor before the new carpet goes down.",
  },
  {
    q: "Will you move my furniture?",
    a: "Ask us when you book. Either way, please empty drawers and closets and put away breakables and electronics before installation day, and tell us about pianos or very heavy pieces in advance.",
  },
  {
    q: "How long does carpet installation take?",
    a: "Most bedrooms take a few hours, and a typical home or basement is done in one day. Stairs add a few hours. Read our guide on how long carpet installation takes for a full timeline.",
  },
  {
    q: "Which areas do you install carpet in?",
    a: "We install carpet across Toronto and the GTA, including North York, Etobicoke, Scarborough, East York, Vaughan, Richmond Hill, Markham and Mississauga.",
  },
];

export default function CarpetInstallationPage() {
  return (
    <ServiceLandingPage
      hero={{
        title: "Carpet Installation Toronto",
        subtitle: "Carpet supplied, measured and installed by experienced carpet layers, from one bedroom to a whole home.",
        breadcrumb: "Carpet Installation",
        image: "/images/carpet-hero.jpg",
      }}
      intro={{
        eyebrow: "Toronto Carpet Installers Since 1959",
        heading: "New Carpet, Installed Right the First Time",
        body: (
          <>
            <p>
              Even the best carpet looks bad if it&apos;s laid badly: ripples, visible seams and loose edges usually
              come from rushed installation. Our carpet layers stretch every room properly with professional tools, place seams
              where they won&apos;t show, and finish every doorway and edge neatly.
            </p>
            <p>
              Atlas Rug &amp; Design Centre has been installing carpet in Toronto homes for over 65 years. Pick your
              carpet in our{" "}
              <Link href="/carpet" className={inlineLink}>Bathurst Street showroom</Link> or from samples at home, and
              we handle the rest: measuring, removing the old carpet, new underpad, installation and clean-up.
            </p>
          </>
        ),
      }}
      cards={{
        eyebrow: "What We Install",
        heading: "Carpet Installation for Every Room",
        items: [
          {
            label: "Bedrooms & Living Rooms",
            image: "/images/project-carpet-beaches-bedroom.jpeg",
            description:
              "Soft, quiet wall-to-wall carpet with a quality underpad, stretched tight so it stays smooth for years.",
          },
          {
            label: "Basements",
            image: "/images/project-carpet-etobicoke-basement.jpeg",
            description:
              "Warmer, cozier basements with moisture-aware underpad choices suited to Toronto basements.",
          },
          {
            label: "Stairs & Hallways",
            image: "/images/project-carpet-forest-hill-stairs-hall.jpeg",
            description:
              "The trickiest part of any carpet job, cut and secured by hand on every step. See our stair carpet page for details.",
          },
        ],
      }}
      steps={{
        eyebrow: "How It Works",
        heading: "Our Carpet Installation Process",
        items: [
          { name: "Free in-home measure", description: "We measure every room and bring samples so you can choose in your own light." },
          { name: "Exact written quote", description: "One clear price for carpet, underpad, removal and installation." },
          { name: "Installation day", description: "We remove the old carpet, lay new underpad and stretch the carpet with professional tools." },
          { name: "Final walkthrough", description: "We vacuum, take away the waste and walk the rooms with you before we leave." },
        ],
      }}
      faq={{ heading: "Carpet Installation FAQs", items: faqItems }}
      related={[
        { label: "Stair Carpet", description: "Wall-to-wall carpet for stairs and landings.", href: "/stair-carpet", image: "/images/runner-fully-carpeted.jpg" },
        { label: "Carpet & Broadloom", description: "Browse carpet styles, fibres and colours.", href: "/carpet", image: "/images/carpet-wool.jpg" },
        { label: "Carpet Samples", description: "See our carpet samples online before you visit.", href: "/carpet/samples", image: "/images/carpet-cut-pile.jpg" },
      ]}
      reviews="carpet"
      cta={{
        title: "Book Your Carpet Installation",
        subtitle: "Start with a free in-home measure. We'll bring samples, measure every room and give you an exact written quote.",
      }}
    />
  );
}
