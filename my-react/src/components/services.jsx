const services = [
  {
    number: "01",
    title: "Short-form Video Editing",
    description:
      "Engaging Reels, TikToks, and YouTube Shorts designed to keep viewers watching.",
    tag: "REELS / SHORTS",
  },
  {
    number: "02",
    title: "YouTube Video Editing",
    description:
      "Well-paced long-form videos with clean cuts, B-roll, sound design, and storytelling.",
    tag: "LONG-FORM",
  },
  {
    number: "03",
    title: "Motion Graphics",
    description:
      "Dynamic text, smooth animations, and visual elements that bring ideas to life.",
    tag: "ANIMATION",
  },
  {
    number: "04",
    title: "Thumbnails & Creative",
    description:
      "Eye-catching thumbnails and supporting visuals that give your content a strong identity.",
    tag: "DESIGN",
  },
];

function Services() {
  return (
    <section id="services" className="px-6 py-24 md:px-16">
      <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            What I Do
          </p>
          <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
            Services built for <br className="hidden md:block" />
            your next big idea.
          </h2>
        </div>

        <p className="max-w-md leading-7 text-gray-400">
          From the first cut to the final export, I help transform raw footage
          into content that looks polished and feels intentional.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {services.map((service) => (
          <article
            key={service.number}
            className="group rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:bg-blue-500/[0.05] md:p-9"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-blue-400">
                {service.number}
              </span>
              <span className="rounded-full border border-white/10 px-3 py-1 text-xs tracking-wider text-gray-400">
                {service.tag}
              </span>
            </div>

            <h3 className="mt-8 text-2xl font-bold text-white">
              {service.title}
            </h3>

            <p className="mt-4 leading-7 text-gray-400">
              {service.description}
            </p>

            <a
              href="mailto:hello@example.com"
              className="mt-7 inline-flex items-center gap-2 font-medium text-white transition group-hover:text-blue-400"
            >
              Discuss a project <span>↗</span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Services;
