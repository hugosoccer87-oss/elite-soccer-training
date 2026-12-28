import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { PrivateSessionRequestForm } from "@/components/PrivateSessionRequestForm";
import { SectionHeader } from "@/components/SectionHeader";
import { SpecialRequestForm } from "@/components/SpecialRequestForm";

import { groupSizeMessage } from "@/lib/site-data";
import { pricingOptions, extendedPrivatePlans } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Programs",
  description: "Compare private and small group soccer training in Bermuda Dunes, including 60- and 90-minute sessions with Coach Hugo Chaparro."
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Programs"
        title="Choose how you train."
        description="Join a small group to practice under pressure or request a private session built around your position and goals."
      />
      <section className="section-shell grid gap-6 py-12 lg:grid-cols-2">
        <article className="panel flex flex-col p-6 sm:p-8">
          <p className="text-xs font-black uppercase tracking-widest text-blue-700">Ages 13–18 · 60 minutes</p>
          <h2 className="mt-3 text-2xl font-black text-navy">Elite Performance small groups</h2>
          <p className="mt-3 leading-7 text-slate-700">{groupSizeMessage} Work on receiving, combining and finishing against live defenders.</p>
          <a href="#small-group-video" className="mt-4 inline-flex items-center gap-2 self-start font-bold text-blue-700 hover:underline">
            <span aria-hidden="true">▶</span> Watch a small group session · 0:27
          </a>
          <dl className="my-6 flex-1 divide-y divide-slate-200">
            {pricingOptions.map(option=><div key={option.title} className="flex justify-between gap-3 py-3"><dt>{option.title}</dt><dd className="font-black text-navy">{option.price}</dd></div>)}
          </dl>
          <Link href="/booking" className="rounded-md bg-blue-700 px-5 py-4 text-center font-bold text-white hover:bg-blue-800">View group openings</Link>
        </article>
        <article className="panel flex flex-col p-6 sm:p-8">
          <p className="text-xs font-black uppercase tracking-widest text-blue-700">All ages · By request</p>
          <h2 className="mt-3 text-2xl font-black text-navy">Private 1-on-1 training</h2>
          <p className="mt-3 leading-7 text-slate-700">Tell Coach Hugo what happens in games and what you want to improve. He’ll confirm your dates before sending a payment link.</p>
          <dl className="my-6 flex-1 divide-y divide-slate-200">
            <div className="flex justify-between gap-3 py-3"><dt>1 private 60-minute session</dt><dd className="font-black text-navy">{pricingOptions[0].price}</dd></div>
            {extendedPrivatePlans.map(plan=><div key={plan.id} className="flex justify-between gap-3 py-3"><dt>{plan.title}</dt><dd className="font-black text-navy">${(plan.amountCents/100).toFixed(2)}</dd></div>)}
          </dl>
          <a href="#private-session-request" className="rounded-md bg-navy px-5 py-4 text-center font-bold text-white hover:bg-blue-900">Request private training</a>
        </article>
      </section>

      <section id="small-group-video" aria-labelledby="session-title" className="scroll-mt-24 bg-navy py-10 text-white">
        <div className="section-shell flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-16">
          <div className="max-w-sm">
            <p className="text-xs font-black uppercase tracking-widest text-blue-200">Small group training · 0:27</p>
            <h2 id="session-title" className="mt-3 text-3xl font-black">On the field at DCA</h2>
            <p className="mt-3 leading-7 text-slate-200">Watch how players use their first touch to set up the next pass.</p>
          </div>
          <video controls playsInline muted preload="none" poster="/images/est-small-group.jpg"
            src="/images/est-small-group.mp4" width="720" height="1280"
            aria-label="Players practicing ball control, changes of direction and passing. Silent video."
            className="aspect-[9/16] w-full max-w-[300px] rounded-xl bg-black shadow-xl">
            <a href="/images/est-small-group.mp4">Watch the training video</a>
          </video>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="section-shell">
          <SectionHeader
            eyebrow="Training focus"
            title="What do you want to improve?"
            description="Choose a focus for your private session and include it in the training goals below."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-4">
            {[["First touch", "Receive across your body and take your first touch away from pressure."], ["Position-specific work", "Practice a winger’s first move, a striker’s run or a defender’s angle of approach."], ["Reading the game", "Scan before receiving and recognize when to turn, combine or play forward."], ["College preparation", "Work on playing faster, communicating early and reacting immediately after losing the ball."]].map(([item, copy], index) => (
              <article key={item} className="rounded-lg border border-slate-200 bg-white p-5">
                <p className="text-sm font-black text-electric">{String(index + 1).padStart(2, "0")}</p>
                <h2 className="mt-3 text-lg font-black text-navy">{item}</h2><p className="mt-2 text-sm leading-6 text-slate-700">{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="private-training" className="bg-white py-16 sm:py-20">
        <div className="section-shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="text-sm font-black uppercase text-electric">Private 1-on-1</p>
            <h2 className="mt-3 text-3xl font-black leading-tight text-navy">
              Private Session Request
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              For players who need individual attention, custom attacking work, confidence building, position-specific
              training, or a schedule outside the regular group sessions.
            </p>
          </div>
          <PrivateSessionRequestForm />
        </div>
      </section>

      <section id="special-request" className="bg-mist py-16 sm:py-20">
        <div className="section-shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div>
            <p className="text-sm font-black uppercase text-electric">Special Training Request</p>
            <h2 className="mt-3 text-3xl font-black leading-tight text-navy">
              Special Training Request
            </h2>
            <p className="mt-4 leading-7 text-slate-600">
              Need a different time, private training option, sibling group, team session, or custom training need?
              Submit a special request and Coach Hugo will review the details.
            </p>
            <a
              href="#special-request-form"
              className="mt-6 inline-flex rounded-md bg-electric px-6 py-3 text-sm font-black uppercase text-white shadow-lg shadow-electric/25 transition hover:bg-blue-500"
            >
              Submit Special Request
            </a>
          </div>
          <SpecialRequestForm />
        </div>
      </section>

      <section className="bg-navy py-16 text-white sm:py-20">
        <div className="section-shell flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="max-w-2xl text-3xl font-black leading-tight text-balance">
            Ready to train with a group?
          </h2>
          <Link
            href="/booking"
            className="inline-flex justify-center rounded-md bg-electric px-7 py-4 text-sm font-black uppercase text-white transition hover:bg-blue-500"
          >
            Book Training
          </Link>
        </div>
      </section>
    </>
  );
}
