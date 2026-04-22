const testimonials = [
  {
    name: "Sarah Chen",
    designation: "CEO & Founder",
    quote:
      "AgathaeHR helped us streamline onboarding and payroll across teams. Our HR operations are now faster and much more consistent.",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
  },
  {
    name: "Marcus Rodriguez",
    designation: "CTO",
    quote:
      "The platform is stable, intuitive, and easy for every department to adopt. Reporting visibility has improved significantly.",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
  },
  {
    name: "Emily Wong",
    designation: "Head of HR",
    quote:
      "Leave, claims, and performance workflows are now centralized. We reduced manual follow-ups and improved turnaround time.",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=120&q=80",
  },
  {
    name: "Alex Thompson",
    designation: "Engineering Manager",
    quote:
      "The UI is clean and practical. Our managers can quickly approve requests without digging through multiple spreadsheets.",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&q=80",
  },
  {
    name: "Nina Patel",
    designation: "UX Engineer",
    quote:
      "The experience feels modern and simple. Teams can complete key HR tasks in just a few clicks with minimal training.",
    avatar:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=120&q=80",
  },
  {
    name: "Lisa Wang",
    designation: "DevOps Engineer",
    quote:
      "From a systems perspective, the rollout was smooth and adoption was immediate. It has become a core part of our HR stack.",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80",
  },
];

function TestimonialCard({
  item,
  wide = false,
}: {
  item: (typeof testimonials)[number];
  wide?: boolean;
}) {
  return (
    <article
      className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-transform duration-300 hover:-translate-y-1 ${wide ? "w-[440px]" : "w-[360px]"}`}
    >
      <div className="flex items-center gap-3">
        <img
          src={item.avatar}
          alt={`${item.name} profile`}
          className="h-11 w-11 rounded-full object-cover"
          loading="lazy"
        />
        <div>
          <p className="text-sm font-semibold text-slate-900">{item.name}</p>
          <p className="text-xs text-slate-500">{item.designation}</p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-slate-600">"{item.quote}"</p>
    </article>
  );
}

export function TestimonialsSection() {
  const rowOne = testimonials.slice(0, 3);
  const rowTwo = testimonials.slice(3);

  return (
    <section id="testimonials" className="scroll-mt-24 bg-white py-24 reveal-on-scroll">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <p className="text-sm font-semibold tracking-[0.16em] text-blue-600 uppercase">
            Testimonials
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight text-balance">
            Meet Our Happy Clients
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Hear from teams who improved their HR workflow with AgathaeHR.
          </p>
        </div>

        <div className="mt-12 space-y-5 overflow-hidden">
          <div
            className="flex w-max gap-5 will-change-transform"
            style={{ animation: "marquee-loop 18s linear infinite" }}
          >
            {[...rowOne, ...rowOne, ...rowOne, ...rowOne].map((item, idx) => (
              <TestimonialCard key={`row1-${item.name}-${idx}`} item={item} wide={idx % 2 === 0} />
            ))}
          </div>

          <div
            className="flex w-max gap-5 will-change-transform"
            style={{ animation: "marquee-loop 22s linear infinite reverse" }}
          >
            {[...rowTwo, ...rowTwo, ...rowTwo, ...rowTwo].map((item, idx) => (
              <TestimonialCard key={`row2-${item.name}-${idx}`} item={item} wide={idx % 2 !== 0} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
