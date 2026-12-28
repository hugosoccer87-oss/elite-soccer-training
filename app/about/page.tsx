import { CoachGallery } from "./CoachGallery";
import Image from "next/image";
import Link from "next/link";
import { ParentReviewsSection } from "@/components/ParentReviewsSection";

export const metadata = {
  title: "Coach Hugo Chaparro | College, High School & Club Soccer",
  description: "Meet Hugo Chaparro, Associate Head Coach for College of the Desert Women’s Soccer and founder of Elite Soccer Training CV in Bermuda Dunes."
};

const roles = [
  ["College of the Desert","Associate Head Coach · Women’s Soccer"],
  ["Desert Christian Academy","Head Coach · Girls Varsity and Coed Middle School Soccer"],
  ["Desert Empire Surf","Head Coach · Girls 2010 DPLO"]
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-navy text-white">
        <div className="section-shell grid items-center gap-9 py-14 sm:py-20 lg:grid-cols-2">
          <Image src="/images/coach-hugo.jpg" alt="Coach Hugo Chaparro" width={920} height={680} priority className="aspect-[4/3] w-full rounded-xl object-cover object-[50%_24%] lg:order-last" />
          <div>
            <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-200">15 years of coaching experience</p>
            <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">Coach Hugo Chaparro</h1>
            <p className="mt-5 text-lg leading-8 text-slate-100">I coach women’s soccer at College of the Desert and work with high school and club players here in the Coachella Valley. At EST, I get to spend more time with each player and understand how they learn.</p>
            <Link className="mt-7 inline-block rounded-md bg-white px-6 py-3 font-bold text-navy hover:bg-blue-100" href="/services">Explore training options</Link>
          </div>
        </div>
      </section>
      <section className="section-shell grid gap-10 py-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-3xl font-black text-navy">Where I coach</h2>
          <dl className="mt-5 divide-y divide-slate-200">
            {roles.map(([team,role])=><div key={team} className="py-4"><dt className="text-lg font-bold text-navy">{team}</dt><dd className="mt-1 text-slate-700">{role}</dd></div>)}
          </dl>
          <div className="mt-5 rounded-lg bg-mist p-6">
            <h3 className="font-black text-navy">Coaching education</h3>
            <ul className="mt-3 grid gap-2 text-slate-700"><li>U.S. Soccer D License</li><li>Enrolled in the U.S. Soccer C License course</li><li>Coaching education with Club América</li></ul>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-600">Elite Soccer Training CV is an independent training program. Participation does not affect college recruiting or team selection.</p>
        </div>
        <div className="space-y-5 leading-7 text-slate-700">
          <h2 className="text-3xl font-black text-navy">What matters to me as a coach</h2>
          <p>Every player takes feedback differently. Some need to see the movement first. Others need a question and a chance to try again. Getting to know the person helps me figure out when to challenge them and when to give them room to work it out.</p>
          <p>If a player loses the ball, I want to see what they do next. Can they win it back? If they can’t, can they take away the next pass and help a teammate recover? Those few seconds tell me a lot about how a player reads the game.</p>
          <h3 className="pt-3 text-2xl font-black text-navy">From South Gate to the Coachella Valley</h3>
          <p>I grew up playing pickup soccer in South Gate, played for Pachuca USA and was part of South Gate High School’s 2005 CIF championship team. My family moved to the Coachella Valley in 2019. Soccer introduced us to so many families here, and I started EST to give back to this community.</p>
          <p>In 2026, I took Desert Empire Surf’s Girls 2010 team to Northern Ireland for SuperCupNI. Our players got to see how teams from other countries prepared and competed.</p>
          <a className="inline-block font-bold text-blue-700 hover:underline" href="https://www.nbcpalmsprings.com/sports/2026/07/28/desert-empire-surf-representing-the-coachella-valley-on-the-international-stage-in-northern-ireland">Read the NBC Palm Springs story →</a>
        </div>
      </section>
      <CoachGallery />
      <ParentReviewsSection background="white" showBookButton={false} />
      <section className="bg-navy py-14 text-white">
        <div className="section-shell flex flex-wrap items-center justify-between gap-5">
          <h2 className="text-2xl font-black">What would you like to work on?</h2>
          <Link href="/services#private-session-request" className="rounded-md bg-white px-6 py-3 font-bold text-navy">Request private training</Link>
        </div>
      </section>
    </>
  );
}
