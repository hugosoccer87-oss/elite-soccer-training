import { business } from "@/lib/site-data";

type Feature = { type: "p" | "reel"; code: string; title: string };

// Only add posts approved for display on the EST website.
const approved: Feature[] = [
];

export function InstagramSection() {
  return (
    <section id="instagram" aria-labelledby="instagram-title" className="bg-white py-12 sm:py-16">
      <div className="section-shell">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.6" className="h-11 w-11 text-blue-700">
              <rect x="3" y="3" width="26" height="26" rx="8" />
              <circle cx="16" cy="16" r="6.3" /><circle cx="23.6" cy="8.6" r="1.7" fill="currentColor" stroke="none" />
            </svg>
            <div>
              <h2 id="instagram-title" className="text-2xl font-black tracking-tight text-navy sm:text-4xl">EST on Instagram</h2>
              <a className="font-bold text-blue-700 hover:underline" href={business.instagramUrl} target="_blank" rel="noopener noreferrer">{business.instagramHandle}</a>
            </div>
          </div>
          <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 rounded-md bg-navy px-6 py-3 text-sm font-bold text-white hover:bg-blue-800">
            Follow on Instagram <span aria-hidden="true">↗</span>
          </a>
        </div>
        {approved.length > 0 && (
          <div className="mt-8 flex flex-wrap justify-center gap-6">
            {approved.map(({ type, code, title }) => {
              const url = `https://www.instagram.com/${type}/${code}/`;
              return (
                <article key={code} className="w-full min-w-0 max-w-[540px] overflow-hidden rounded-2xl border border-slate-200 bg-white sm:flex-1">
                  <iframe title={title} src={url + "embed/"} loading="lazy" allowFullScreen
                    className="block h-[min(145vw,790px)] w-full border-0 sm:h-[min(75vw,790px)]" />
                  <a href={url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between border-t border-slate-100 px-5 py-4 font-bold text-blue-700 hover:underline">
                    {title} <span aria-hidden="true">↗</span>
                  </a>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
