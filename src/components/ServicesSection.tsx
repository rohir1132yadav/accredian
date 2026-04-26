import { SectionHeading } from "@/components/SectionHeading";
import { services } from "@/data/siteData";

export function ServicesSection() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
      <SectionHeading
        eyebrow="Services"
        title="Programs designed for enterprise outcomes"
        description="From discovery to delivery, we build learning systems that help teams become faster, stronger, and more aligned."
      />

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <article
            key={service.title}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <h3 className="text-lg font-semibold text-slate-900">{service.title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              {service.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
