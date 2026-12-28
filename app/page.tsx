import Image from "next/image";
import Link from "next/link";
import { ParentReviewsSection } from "@/components/ParentReviewsSection";
import { business } from "@/lib/site-data";
import { extendedPrivatePlans, formatCurrencyFromCents, sessionPriceLabel } from "@/lib/pricing";

export const metadata = {
  title: { absolute: "Elite Soccer Training CV | Private & Small Group Soccer in the Coachella Valley" },
  description: "Train with Coach Hugo Chaparro in Bermuda Dunes. Explore private soccer lessons and small groups of up to six players at Desert Christian Academy."
};

const privateUrl = "/services#private-session-request";
const button = "inline-flex items-center justify-center rounded-md bg-blue-700 px-6 py-4 text-sm font-black text-white transition hover:bg-blue-800";
const questions = [
  ["Where do we meet?", business.location + ". Please arrive 15 minutes early."],
  ["What should my player bring?", "Bring plenty of water and come ready to train."],
  ["Which option fits my player?", "Small groups give players teammates and opponents to read. Choose private training for individual feedback on a specific skill or position. If your player is outside the listed group age range, send a private request."],
  ["How do I reserve a 90-minute session?", "Submit a private request with your preferred dates and times. Coach Hugo will confirm availability and send a link for the waiver and payment. For three sessions, include all three dates in your request."]
];

export default function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <Image src="/images/home-hero-athletes.png" alt="" fill priority sizes="100vw" className="object-cover object-[73%_center]" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-navy/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent" />
        <div className="section-shell relative py-16 sm:py-24 lg:py-32">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-200">Bermuda Dunes · Coachella Valley</p>
          <h1 className="mt-5 max-w-3xl text-5xl font-black leading-none tracking-tight sm:text-6xl lg:text-7xl">
            Train with a college<br className="hidden sm:block" /> soccer coach.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-7 text-slate-100">Work on your first touch, read pressure and make quicker decisions with Coach Hugo Chaparro, Associate Head Coach for College of the Desert Women’s Soccer.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/booking" className={button}>Book small group training</Link>
            <Link href={privateUrl} className="inline-flex items-center justify-center rounded-md border border-white/60 bg-navy/40 px-6 py-4 text-sm font-black hover:bg-white/20">Request private training</Link>
          </div>
        </div>
      </section>
      <section className="bg-mist py-14 sm:py-20">
        <div className="section-shell">
          <p className="text-xs font-black uppercase tracking-widest text-blue-700">Training options</p>
          <h2 className="mt-3 text-3xl font-black text-navy sm:text-4xl">How do you want to train?</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {[
              {title:"Small group", detail:"Ages 13–18 · Up to 6 players", price:sessionPriceLabel, time:"60 minutes per player", copy:"Receive with a defender on your back, combine with a teammate and finish under pressure. Small groups give you repeated chances to solve the same game situation in different ways.", href:"/booking", action:"See available sessions"},
              {title:"Private 1-on-1", detail:"Individual coaching · By request", price:formatCurrencyFromCents(extendedPrivatePlans[0].amountCents), time:"90 minutes", copy:"Bring a moment from your last game that you want to improve. We’ll build the session around it. You can also request 60 minutes for $55 or three 90-minute sessions for $247.50.", href:privateUrl, action:"Request a private session"}
            ].map(item => (
              <article key={item.title} className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
                <h3 className="text-2xl font-black text-navy">{item.title}</h3>
                <p className="mt-1 text-sm font-semibold text-slate-600">{item.detail}</p>
                <p className="my-5 flex-1 leading-7 text-slate-700">{item.copy}</p>
                <div className="flex flex-wrap items-center gap-x-3 border-t border-slate-200 pt-5"><strong className="text-3xl font-black text-navy">{item.price}</strong><span className="text-sm text-slate-600">{item.time}</span></div>
                <Link href={item.href} className="mt-5 font-bold text-blue-700 hover:underline">{item.action} →</Link>
              </article>
            ))}
          </div>
          <Link href="/services" className="mt-6 inline-block font-bold text-navy underline underline-offset-4">Compare programs and package prices</Link>
        </div>
      </section>
      <section className="section-shell grid items-center gap-8 py-16 lg:grid-cols-2 lg:gap-14">
        <Image src="/images/coach-hugo.jpg" alt="Coach Hugo Chaparro" width={920} height={680} className="aspect-[4/3] w-full rounded-xl object-cover object-[50%_24%]" />
        <div>
          <p className="text-xs font-black uppercase tracking-widest text-blue-700">Coach Hugo Chaparro</p>
          <h2 className="mt-3 text-3xl font-black leading-tight text-navy sm:text-4xl">What did you see before the ball arrived?</h2>
          <p className="mt-5 leading-7 text-slate-700">A midfielder might need to check a shoulder. A striker might need to spot the goalkeeper a second earlier. Once I know what the player saw, we can work on the next decision together.</p>
          <p className="mt-4 leading-7 text-slate-700">I’ve spent 15 years coaching players, from youth teams in the Coachella Valley to college soccer. My goal is for players to recognize those moments on their own when they’re back with their team.</p>
          <Link href="/about" className="mt-6 inline-block font-black text-blue-700 hover:underline">Meet Coach Hugo →</Link>
        </div>
      </section>
      <ParentReviewsSection />
      <section className="section-shell grid gap-8 py-16 lg:grid-cols-[1fr_2fr]">
        <div><h2 className="text-3xl font-black text-navy">Before your first session</h2><Link href="/contact" className="mt-4 inline-block font-bold text-blue-700 hover:underline">Ask Coach Hugo →</Link></div>
        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {questions.map(([question,answer])=><details key={question} className="py-5"><summary className="cursor-pointer font-bold text-navy">{question}</summary><p className="mt-3 leading-7 text-slate-700">{answer}</p></details>)}
        </div>
      </section>
    </>
  );
}
