import { SectionHeading } from "@/components/SectionHeading";
import { testimonials } from "@/data/siteData";

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24"
    >
      <SectionHeading
        eyebrow="Testimonials"
        title="What enterprise teams say about Accredian"
        description="Feedback from people leaders and managers who have rolled out programs with us."
      />

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <article
            key={testimonial.name}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <p className="text-sm leading-7 text-slate-700">{testimonial.quote}</p>
            <div className="mt-5 border-t border-slate-100 pt-4">
              <p className="text-sm font-semibold text-slate-900">
                {testimonial.name}
              </p>
              <p className="text-xs text-slate-500">{testimonial.role}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
