import Image from "next/image";
import { business } from "@/lib/site-data";

// Website-approved posts only. Each cover matches its Instagram shortcode.
const approved = [
  ["p", "Da8bCFtT4_H", "Coach Hugo — Legacy"],
  ["reel", "Da6Xy6qzExK", "Goalkeeper training"],
  ["reel", "DcwxX3gTo2V", "Cone drill"],
  ["p", "DcP97lKmzGC", "Player photo carousel"],
  ["reel", "DcP6Wq1TdRS", "Mila’s training session"],
  ["reel", "Db_ivUwS-tG", "Field drill"]
] as const;

export function InstagramSection() {
  return (
    <section id="instagram" aria-labelledby="instagram-title" className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-[920px] px-4 text-center sm:px-6">
        <h2 id="instagram-title" className="text-3xl font-black tracking-tight text-navy sm:text-4xl">EST on Instagram</h2>
        <a className="mt-1 inline-block font-bold text-blue-700 hover:underline" href={business.instagramUrl} target="_blank" rel="noopener noreferrer">{business.instagramHandle}</a>
        <div className="my-6 grid grid-cols-3 gap-1 overflow-hidden rounded-xl sm:my-8 sm:gap-2">
          {approved.map(([kind, code, title]) => (
            <a key={code} href={business.instagramUrl + kind + "/" + code + "/"}
              target="_blank" rel="noopener noreferrer" aria-label={title + " on Instagram (opens in a new tab)"}
              className="group relative aspect-[3/4] overflow-hidden bg-navy focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-electric">
              <Image src={"/images/ig-" + code + ".jpg"} alt="" fill unoptimized
                className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-105" />
              {kind === "reel" && (
                <svg aria-hidden="true" viewBox="0 0 24 24" className="absolute right-2 top-2 h-5 w-5 drop-shadow-md sm:right-3 sm:top-3 sm:h-7 sm:w-7">
                  <circle cx="12" cy="12" r="11" fill="#06152b" fillOpacity=".68" />
                  <path d="M9 6.8v10.4l8-5.2z" fill="white" />
                </svg>
              )}
            </a>
          ))}
        </div>
        <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 rounded-md bg-navy px-6 py-3 text-sm font-bold text-white hover:bg-blue-800">
          <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.6" className="h-5 w-5">
            <rect x="3" y="3" width="26" height="26" rx="8" />
            <circle cx="16" cy="16" r="6.3" /><circle cx="23.6" cy="8.6" r="1.7" fill="currentColor" stroke="none" />
          </svg>
          Follow on Instagram
        </a>
      </div>
    </section>
  );
}
