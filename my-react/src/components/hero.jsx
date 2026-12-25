export default function Hero() {
  return (
    <section
      id="home"
      className="grid min-h-[80vh] items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-16"
    >
      <div>
        <p className="mb-6 flex items-center gap-3 text-sm font-medium uppercase tracking-[0.25em] text-red-300">
          <span className="h-2 w-2 rounded-full bg-white" />
          Video Editor & Creative
        </p>

        <h1 className="max-w-2xl text-5xl font-black leading-tight tracking-tight text-red-300 md:text-7xl">
          I turn your ideas into{" "}
          <span className="text-green-500">visual stories.</span>
        </h1>

        <p className="mt-6 max-w-lg text-lg leading-8 text-gray-400">
          I help creators and brands capture attention through engaging videos,
          thoughtful storytelling, and creative editing.
        </p>

        <div className="mt-9 flex flex-wrap gap-4">
          <a
            href="#services"
            className="rounded-full bg-blue-600 px-7 py-4 font-semibold text-white transition hover:bg-red-200"
          >
            Explore My Services ↗
          </a>

          <a
            href="mailto:hello@example.com"
            className="rounded-full border border-white/20 px-7 py-4 font-semibold text-white transition hover:border-blue-400"
          >
            Contact Me
          </a>
        </div>

        <div className="mt-12 flex gap-10 border-t border-white/10 pt-6">
          <div>
            <p className="text-2xl font-bold text-white">Creative</p>
            <p className="mt-1 text-sm text-gray-500">By design</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">Story-first</p>
            <p className="mt-1 text-sm text-gray-500">Always</p>
          </div>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-md">
        <div className="absolute -inset-4 rounded-3xl bg-blue-600/20 blur-3xl" />

        <div className="relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950 p-8">
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase tracking-[0.25em] text-gray-400">
              Creative Portfolio
            </span>
            <span className="text-2xl text-blue-400">✳</span>
          </div>

          <div>
            <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-2xl border border-blue-400/30 bg-blue-500/10 text-5xl text-blue-400">
              ▶
            </div>
            <p className="text-sm uppercase tracking-widest text-blue-400">
              Zion Creative
            </p>
            <h2 className="mt-3 text-4xl font-bold leading-tight text-white">
              Make every frame count.
            </h2>
            <p className="mt-4 text-gray-400">
              Editing • Storytelling • Motion
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-5 text-sm text-gray-400">
            <span>Selected creative work</span>
            <span>01 / 04</span>
          </div>
        </div>
      </div>
    </section>
  );
}
