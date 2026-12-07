import type { Metadata } from "next";
import Link from "next/link";
import ServiceLandingPage, { inlineLink } from "@/components/ServiceLandingPage";

export const metadata: Metadata = {
  title: "Stair Carpet Installation Toronto",
  description:
    "Wall-to-wall stair carpet supplied and installed in Toronto. New carpet for stairs and landings, old carpet removed, measured in person. Atlas Rug & Design Centre, since 1959.",
  alternates: { canonical: "/stair-carpet" },
  openGraph: {
    title: "Stair Carpet Installation Toronto | Atlas Rug & Design Centre",
    description: "Wall-to-wall carpet for stairs and landings, supplied and installed in Toronto.",
    url: "https://www.atlasrugflooring.com/stair-carpet",
    siteName: "Atlas Rug & Design Centre",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Stair Carpet Installation Toronto | Atlas Rug & Design Centre",
    description: "Wall-to-wall carpet for stairs and landings, installed in Toronto.",
  },
};

const faqItems = [
  {
    q: "What's the difference between stair carpet and a stair runner?",
    a: "Stair carpet covers each step wall to wall, so no wood shows. A stair runner is a narrower strip down the middle that leaves wood showing on both sides. Full stair carpet is softer, quieter and grippier, and it's the usual choice when the stairs underneath aren't finished hardwood. A runner shows off nice wood. Not sure which suits your home? Read our guide to stair runners vs carpeted stairs, or ask us at your free measure.",
  },
  {
    q: "What is the best carpet for stairs?",
    a: "Stairs take more wear than any floor in the house, so choose a dense carpet with a low to medium pile. Nylon is our top pick for most families and homes with pets because it springs back and cleans easily. Wool is the premium option. Berber and loop carpets are durable but can snag with pets. A firm underpad matters too — a thick, soft pad makes stair carpet wear out faster.",
  },
  {
    q: "Can you replace the old carpet on my stairs?",
    a: "Yes. We remove and dispose of your old carpet and underpad, check the stairs, replace worn tack strips, and install the new carpet and pad in the same visit for most staircases.",
  },
  {
    q: "Do you carpet the landing and upstairs hall too?",
    a: "Yes. Most stair jobs include the landing, and many include the upstairs hallway or bedrooms. Doing them together means one carpet, one install day and no awkward joins between areas.",
  },
  {
    q: "How long does it take to carpet a staircase?",
    a: "A standard straight staircase of 12 to 16 steps usually takes a few hours, including removing the old carpet. Stairs with a landing, winders or a curve take longer. We'll tell you how long your job will take when we quote it.",
  },
  {
    q: "How much does it cost to carpet stairs in Toronto?",
    a: "It depends on the number of steps, the carpet you choose, and whether there's a landing or old carpet to remove. We give exact, written quotes after a free in-home measure. See our stair carpet and runner cost guide for typical Toronto prices.",
  },
];

export default function StairCarpetPage() {
  return (
    <ServiceLandingPage
      hero={{
        title: "Stair Carpet Installation Toronto",
        subtitle: "New wall-to-wall carpet for your stairs and landing, measured in person and installed by experienced stair installers.",
        breadcrumb: "Stair Carpet",
        image: "/images/runner-fully-carpeted.jpg",
      }}
      intro={{
        eyebrow: "Safer, Quieter, Warmer Stairs",
        heading: "Carpet for Stairs, Done Properly",
        body: (
          <>
            <p>
              Stairs are the hardest part of any carpet job. Every step has to be cut, stretched and secured by hand
              so the carpet stays tight and safe for years. It&apos;s work we&apos;ve been doing on Toronto staircases
              since 1959 — from narrow semi-detached stairs to open staircases with landings.
            </p>
            <p>
              We supply the carpet and underpad, remove your old stair carpet, and install everything wall to wall.
              Want wood showing at the sides instead? See our{" "}
              <Link href="/stair-runners" className={inlineLink}>custom stair runners</Link>, or read{" "}
              <Link href="/blog/stair-runner-vs-carpeted-stairs" className={inlineLink}>stair runner vs. carpeted stairs</Link>{" "}
              to decide.
            </p>
          </>
        ),
      }}
      cards={{
        eyebrow: "Carpet for Stairs",
        heading: "Choosing Your Stair Carpet",
        items: [
          {
            label: "Nylon",
            tag: "Best for Families & Pets",
            image: "/images/carpet-cut-pile.jpg",
            description:
              "Tough, springy and easy to clean. Nylon holds up to daily traffic, kids and pets better than any other synthetic — our most recommended carpet for stairs.",
          },
          {
            label: "Wool",
            tag: "Premium",
            image: "/images/carpet-wool.jpg",
            description:
              "Natural, soft underfoot and naturally resilient. Wool stair carpet looks rich for years and suits heritage homes and formal staircases.",
          },
          {
            label: "Berber & Loop",
            image: "/images/carpet-berber.jpg",
            description:
              "A hard-wearing, textured look that hides footprints well. Best in homes without cats or dogs, since loops can snag on claws.",
          },
        ],
      }}
      steps={{
        eyebrow: "How It Works",
        heading: "Your Stair Carpet Installation",
        items: [
          { name: "Free measure", description: "We measure every step, riser and landing in your home and bring samples so you can see them in your light." },
          { name: "Written quote", description: "You get an exact price for carpet, underpad, removal and installation. No surprises on install day." },
          { name: "Old carpet out", description: "We remove and dispose of the old carpet, pad and staples, and replace any worn tack strips." },
          { name: "Install", description: "Each step is cut, wrapped and stretched by hand, then we clean up and walk you through the finished stairs." },
        ],
      }}
      faq={{ heading: "Stair Carpet FAQs", items: faqItems }}
      related={[
        { label: "Stair Runners", description: "Prefer wood showing at the sides? Custom runners in hundreds of styles.", href: "/stair-runners", image: "/images/stair-runners-hero.jpg" },
        { label: "Hallway Runners", description: "A matching carpet runner for your upstairs hall or landing.", href: "/hallway-runners", image: "/images/project-carpet-midtown-condo-hall.jpeg" },
        { label: "Carpet Installation", description: "Bedrooms, basements and whole homes, installed by our own crew.", href: "/carpet-installation", image: "/images/carpet-after.jpg" },
      ]}
      reviews="carpet"
      cta={{
        title: "Ready for New Carpet on Your Stairs?",
        subtitle: "Book a free in-home measure. We'll bring samples, measure every step and give you an exact written quote.",
      }}
    />
  );
}
