import { stats } from "@/data/siteData";

export function HeroSection() {
  return (
    <section id="home" className="bg-gradient-to-b from-blue-50 to-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:py-24">
        <div className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-700">
            Workforce Transformation
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Build future-ready teams with Accredian Enterprise programs
          </h1>
          <p className="text-lg text-slate-600">
            Upskill your workforce through guided, mentor-led learning journeys
            tailored for business impact.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Book a Demo
            </a>
            <a
              href="#services"
              className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700"
            >
              Explore Services
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {stats.map((item) => (
            <article
              key={item.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <p className="text-2xl font-bold text-slate-900 sm:text-3xl">
                {item.value}
              </p>
              <p className="mt-2 text-sm text-slate-600">{item.label}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
