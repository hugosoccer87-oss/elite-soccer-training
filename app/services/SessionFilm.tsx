"use client";

import { useRef } from "react";

export function SessionFilm() {
  const dialog = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);

  function play() {
    dialog.current?.showModal();
    const video = player.current;
    if (video) void video.play().catch(() => video.focus());
  }

  return (
    <section id="small-group-video" aria-labelledby="session-title" className="section-shell scroll-mt-24 pb-12">
      <div className="relative isolate flex min-h-[540px] items-end overflow-hidden rounded-2xl bg-navy text-white sm:min-h-[400px] sm:items-center lg:min-h-[500px]">
        <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-20 w-full bg-cover bg-[position:center_calc(190px_-_86vw)] sm:w-[65%] sm:bg-[position:center_48%]"
          style={{ backgroundImage: "url(/images/est-small-group.jpg)" }} />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#06152b_4%,rgba(6,21,43,.92)_23%,transparent_58%)] sm:bg-[linear-gradient(90deg,#06152b_34%,rgba(6,21,43,.82)_43%,transparent_70%)]" />
        <div className="w-full p-6 sm:w-[56%] sm:p-9 lg:p-16">
          <h2 id="session-title" className="text-[clamp(2.25rem,5.3vw,4.75rem)] font-black leading-[.98] tracking-[-.05em]">
            Inside an <span className="block"><span className="text-[#48a5ff]">EST</span> Session</span>
          </h2>
          <p className="mt-4 max-w-[21rem] text-base leading-snug text-slate-100 lg:text-xl">A closer look at how we train, compete and develop.</p>
          <button type="button" onClick={play} aria-haspopup="dialog"
            className="mt-6 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 font-bold text-navy transition hover:bg-blue-100 focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-white">
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="#0875ea"><path d="M2 1v14l13-7z" /></svg>
            Play video
          </button>
        </div>
      </div>
      <dialog ref={dialog} aria-label="Inside an EST Session" onClose={() => player.current?.pause()}
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}
        className="fixed inset-0 m-auto max-h-none max-w-none overflow-visible rounded-xl bg-transparent p-0 backdrop:bg-black/90">
        <video ref={player} controls playsInline muted preload="none" poster="/images/est-small-group.jpg"
          src="/images/est-small-group.mp4" width="720" height="1280"
          aria-label="Players practicing ball control, changes of direction and passing. Silent video."
          className="block h-auto w-[min(94vw,49dvh)] rounded-xl bg-black" />
        <button type="button" aria-label="Close video" onClick={() => dialog.current?.close()}
          className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full bg-black/70 text-3xl text-white hover:bg-black">
          <span aria-hidden="true">×</span>
        </button>
      </dialog>
    </section>
  );
}
