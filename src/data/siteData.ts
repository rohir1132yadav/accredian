export type Stat = {
  label: string;
  value: string;
};

export type ServiceCard = {
  title: string;
  description: string;
};

export type Step = {
  title: string;
  description: string;
};

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
};

export type NavLink = {
  id: string;
  label: string;
};

export const navLinks: NavLink[] = [
  { id: "solutions", label: "Solutions" },
  { id: "services", label: "Services" },
  { id: "process", label: "Process" },
  { id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact" },
];

export const stats: Stat[] = [
  { label: "Employees Upskilled", value: "50,000+" },
  { label: "Enterprise Partners", value: "120+" },
  { label: "Programs Delivered", value: "250+" },
  { label: "Average Completion", value: "92%" },
];

export const services: ServiceCard[] = [
  {
    title: "Role-Based Learning Paths",
    description:
      "Structured journeys for product, engineering, analytics, leadership, and business teams.",
  },
  {
    title: "Mentor-Led Cohorts",
    description:
      "Live sessions with domain experts and practical projects aligned with business outcomes.",
  },
  {
    title: "Enterprise Analytics",
    description:
      "Track participation, progress, and impact metrics through simple reporting dashboards.",
  },
  {
    title: "Custom Program Design",
    description:
      "Curriculum tailored to your goals, timelines, and team maturity across functions.",
  },
  {
    title: "Certification & Assessments",
    description:
      "Skill assessments and industry-recognized certificates to validate learning outcomes.",
  },
  {
    title: "Dedicated Success Manager",
    description:
      "A single point of contact for rollout planning, adoption support, and quarterly reviews.",
  },
];

export const processSteps: Step[] = [
  {
    title: "Discover",
    description:
      "We align with your leadership on capability gaps, goals, and expected impact.",
  },
  {
    title: "Design",
    description:
      "Our team proposes a learning blueprint with cohorts, tracks, and timelines.",
  },
  {
    title: "Deliver",
    description:
      "Teams learn through mentor-led sessions, projects, and guided practice workflows.",
  },
  {
    title: "Drive Outcomes",
    description:
      "We monitor adoption and outcomes, then continuously optimize the program.",
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "Aditi Sharma",
    role: "L&D Lead, Fintech Enterprise",
    quote:
      "Accredian helped us launch a cross-functional upskilling initiative in under three weeks with excellent learner feedback.",
  },
  {
    name: "Rahul Menon",
    role: "VP Engineering, SaaS Company",
    quote:
      "The mentor-led format improved practical application. Our teams started using concepts immediately.",
  },
  {
    name: "Neha Bansal",
    role: "HRBP, Retail Group",
    quote:
      "What stood out was the structured reporting and the support from a dedicated success manager.",
  },
];
