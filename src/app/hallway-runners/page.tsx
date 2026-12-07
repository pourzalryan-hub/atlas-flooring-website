import type { Metadata } from "next";
import Link from "next/link";
import ServiceLandingPage, { inlineLink } from "@/components/ServiceLandingPage";

export const metadata: Metadata = {
  title: "Hallway Runners Toronto | Custom Carpet Runners",
  description:
    "Custom carpet runners for hallways, cut to any length and finished with bound edges. Measured and installed across Toronto by Atlas Rug & Design Centre, since 1959.",
  alternates: { canonical: "/hallway-runners" },
  openGraph: {
    title: "Hallway Runners Toronto | Atlas Rug & Design Centre",
    description: "Custom carpet runners for hallways, cut to any length and bound to order in Toronto.",
    url: "https://www.atlasrugflooring.com/hallway-runners",
    siteName: "Atlas Rug & Design Centre",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hallway Runners Toronto | Atlas Rug & Design Centre",
    description: "Custom carpet runners for hallways, cut to any length in Toronto.",
  },
};

const faqItems = [
  {
    q: "How long and wide should a hallway runner be?",
    a: "A good rule is to leave about 4 to 6 inches of floor showing on each side and 6 to 12 inches at each end, so the runner frames the hallway instead of filling it. Because we cut every runner to order, the length is whatever your hallway needs — 8 feet, 12 feet, 20 feet or more — not the nearest stock size.",
  },
  {
    q: "Can you make a carpet runner to match my stair runner?",
    a: "Yes, and it's one of the most popular requests we get. We cut the hallway runner from the same carpet as your stairs and finish it with the same binding, so the upstairs hall, landing and staircase read as one continuous design.",
  },
  {
    q: "What's the difference between a hallway runner and an area rug?",
    a: "A runner is long and narrow, made for walkways like halls, entries and landings. Ours are cut from broadloom carpet, so you get the exact length and width you need in hundreds of colours and patterns, rather than choosing from a few pre-made sizes.",
  },
  {
    q: "How do you stop a hallway runner from slipping?",
    a: "Every runner we make can go down over a non-slip rug pad cut to the same size, which keeps it flat and in place on hardwood, vinyl or tile. For long or busy hallways we can also install the runner so it's fixed to the floor.",
  },
  {
    q: "Which carpet is best for a hallway runner?",
    a: "Hallways get more foot traffic than almost any room, so we usually recommend nylon for families and pets (it's tough and easy to clean) or wool for a premium, natural look that wears beautifully. A low, dense pile is easiest to walk on and vacuum. Bring your hallway measurements to the showroom and we'll show you the best options.",
  },
  {
    q: "How long does it take to get a custom hallway runner?",
    a: "It depends on the carpet and edge finish you choose. We'll give you a firm date when you order.",
  },
];

export default function HallwayRunnersPage() {
  return (
    <ServiceLandingPage
      hero={{
        title: "Custom Hallway Runners Toronto",
        subtitle: "Carpet runners for halls, entries and landings, cut to any length and finished with bound edges, made to order in Toronto.",
        breadcrumb: "Hallway Runners",
        image: "/images/project-carpet-midtown-condo-hall.jpeg",
      }}
      intro={{
        eyebrow: "Made to Measure",
        heading: "A Carpet Runner Cut to Fit Your Hallway",
        body: (
          <>
            <p>
              Store-bought runners come in a handful of lengths, and hallways never match them. At Atlas Rug &amp;
              Design Centre we cut each hallway runner from a full roll of carpet, so it fits your hall exactly —
              whether that&apos;s a short entry, a 12-foot upstairs hall or a long condo corridor.
            </p>
            <p>
              Choose from hundreds of carpets in our showroom at 978 Bathurst Street: patterned, striped, solid,
              wool, nylon and natural-look weaves. Every runner gets bound or serged edges in the colour you
              pick, and we can match the runner to your{" "}
              <Link href="/stair-runners" className={inlineLink}>stair runner</Link> so the hall and staircase flow
              together.
            </p>
          </>
        ),
      }}
      cards={{
        eyebrow: "Explore the Options",
        heading: "Hallway Runner Styles",
        items: [
          {
            label: "Patterned & Striped",
            tag: "Most Popular",
            image: "/images/runner-patterned.jpg",
            description:
              "A pattern or stripe adds life to a long, plain hall and hides everyday wear. Ideal for front entries and busy family hallways.",
          },
          {
            label: "Solid & Textured",
            image: "/images/runner-solid.jpg",
            description:
              "A solid colour or subtle texture gives a calm, tailored look that suits modern homes and condos and lets your floors and art stand out.",
          },
          {
            label: "Matched to Your Stairs",
            image: "/images/project-carpet-forest-hill-stairs-hall.jpeg",
            description:
              "Cut from the same carpet and binding as your stair runner, so the landing, staircase and upstairs hall look like one design.",
          },
        ],
      }}
      steps={{
        eyebrow: "How It Works",
        heading: "From Measure to Finished Runner",
        items: [
          { name: "Measure", description: "We measure your hallway in person (or you bring us the length and width) and suggest the best size." },
          { name: "Choose", description: "Pick your carpet, colour and edge finish in our Bathurst Street showroom, with samples to take home." },
          { name: "Cut & bind", description: "We cut the runner to your exact length and have the edges bound or serged in the colour you chose." },
          { name: "Deliver & fit", description: "We bring it to your home with a matching non-slip pad, or install it so it stays put." },
        ],
      }}
      faq={{ heading: "Hallway Runner FAQs", items: faqItems }}
      related={[
        { label: "Stair Runners", description: "Custom stair runners designed and installed to match your hallway.", href: "/stair-runners", image: "/images/stair-runners-hero.jpg" },
        { label: "Area Rugs", description: "Custom area rugs cut and bound to any size for living rooms and bedrooms.", href: "/area-rugs", image: "/images/area-rugs-hero.jpg" },
        { label: "Carpet & Broadloom", description: "Wall-to-wall carpet for bedrooms, basements and whole homes.", href: "/carpet", image: "/images/carpet-hero.jpg" },
      ]}
      reviews="area-rugs"
      cta={{
        title: "Let's Make a Runner for Your Hallway",
        subtitle: "Send us your hallway measurements or book a free in-home measure. We'll help you pick the carpet and make it to fit.",
      }}
    />
  );
}
