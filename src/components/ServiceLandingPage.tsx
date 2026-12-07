import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import PageHero from "@/components/PageHero";
import CTABanner from "@/components/CTABanner";
import FAQAccordion from "@/components/FAQAccordion";
import ReviewsSection from "@/components/ReviewsSection";
import FaqSchema from "@/components/FaqSchema";
import WhyAtlas from "@/components/WhyAtlas";

// Shared layout for the service landing pages built from the keyword map
// (docs/keyword-map.md): hero -> intro -> option cards -> how-it-works steps
// -> FAQ (with FAQ schema) -> related pages -> reviews -> call to action.

export type LandingCard = { label: string; tag?: string; image?: string; description: string };
export type LandingStep = { name: string; description: string };
export type LandingLink = { label: string; description: string; href: string; image: string };

export default function ServiceLandingPage(props: {
  hero: { title: string; subtitle: string; breadcrumb: string; image: string };
  intro: { eyebrow: string; heading: string; body: ReactNode };
  cards: { eyebrow: string; heading: string; items: LandingCard[] };
  steps: { eyebrow: string; heading: string; items: LandingStep[] };
  extra?: ReactNode;
  faq: { heading: string; items: { q: string; a: string }[] };
  related: LandingLink[];
  reviews: string;
  cta: { title: string; subtitle: string };
}) {
  const { hero, intro, cards, steps, extra, faq, related, reviews, cta } = props;
  return (
    <main className="font-lato">
      <FaqSchema items={faq.items} />
      <PageHero title={hero.title} subtitle={hero.subtitle} breadcrumb={hero.breadcrumb} imageSrc={hero.image} />

      <section id="content" className="bg-off-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gold mb-3">{intro.eyebrow}</p>
          <h2 className="font-playfair text-4xl md:text-5xl text-charcoal mb-6">{intro.heading}</h2>
          <div className="text-warm-grey text-lg leading-relaxed space-y-5">{intro.body}</div>
        </div>
      </section>

      <section className="bg-white py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gold mb-3">{cards.eyebrow}</p>
            <h2 className="font-playfair text-4xl text-charcoal">{cards.heading}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {cards.items.map((c) => (
              <div key={c.label} className="rounded-2xl shadow-sm overflow-hidden border border-stone-100 flex flex-col">
                {c.image && (
                  <div className="bg-stone-200 aspect-[4/3] w-full relative">
                    <Image src={c.image} alt={c.label} fill className="object-cover" unoptimized />
                  </div>
                )}
                <div className="p-6 flex flex-col flex-1">
                  {c.tag && (
                    <span className="inline-block self-start text-xs font-semibold tracking-wide uppercase px-3 py-1 rounded-full mb-3 bg-gold text-white">
                      {c.tag}
                    </span>
                  )}
                  <h3 className="font-playfair text-xl text-charcoal mb-2">{c.label}</h3>
                  <p className="text-warm-grey text-sm leading-relaxed flex-1">{c.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-charcoal py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gold mb-3">{steps.eyebrow}</p>
            <h2 className="font-playfair text-4xl text-white">{steps.heading}</h2>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.items.map((s, i) => (
              <li key={s.name} className="rounded-2xl bg-white/5 border border-white/10 p-6">
                <span className="font-playfair text-4xl text-gold">{i + 1}</span>
                <h3 className="font-playfair text-xl text-white mt-2 mb-2">{s.name}</h3>
                <p className="text-stone-300 text-sm leading-relaxed">{s.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {extra}

      <section className="bg-off-white py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gold mb-3">Common Questions</p>
            <h2 className="font-playfair text-4xl text-charcoal">{faq.heading}</h2>
          </div>
          <FAQAccordion items={faq.items} />
        </div>
      </section>

      <section className="bg-white py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gold mb-3">Related Services</p>
            <h2 className="font-playfair text-4xl text-charcoal">You Might Also Need</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {related.map((item) => (
              <Link key={item.href} href={item.href}
                className="group rounded-2xl shadow-sm overflow-hidden border border-stone-100 flex flex-col hover:shadow-md transition-shadow">
                <div className="bg-stone-200 aspect-video w-full relative">
                  <Image src={item.image} alt={item.label} fill className="object-cover group-hover:scale-105 transition-transform duration-500" unoptimized />
                </div>
                <div className="p-6">
                  <h3 className="font-playfair text-xl text-charcoal mb-2 group-hover:text-gold transition-colors">{item.label}</h3>
                  <p className="text-warm-grey text-sm leading-relaxed">{item.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <WhyAtlas />
      <ReviewsSection service={reviews} />
      <CTABanner
        title={cta.title}
        subtitle={cta.subtitle}
        primaryCta={{ label: "Book a Free Measure", href: "/carpet-estimate" }}
        secondaryCta={{ label: "Call (416) 533-3366", href: "tel:4165333366" }}
      />
    </main>
  );
}

export const inlineLink = "text-gold font-semibold hover:underline";
