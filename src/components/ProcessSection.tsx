import { SectionHeading } from "@/components/SectionHeading";
import { processSteps } from "@/data/siteData";

export function ProcessSection() {
  return (
    <section id="process" className="bg-slate-50">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
        <SectionHeading
          eyebrow="Process"
          title="A simple framework to drive measurable outcomes"
          description="Our enterprise rollout model keeps teams aligned from planning to post-program impact review."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {processSteps.map((step, index) => (
            <article
              key={step.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <p className="text-sm font-semibold text-blue-700">
                Step {index + 1}
              </p>
              <h3 className="mt-2 text-xl font-semibold text-slate-900">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
