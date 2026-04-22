import { CalendarDays, ChevronRight } from "lucide-react";

const posts = [
  {
    category: "HRMS Strategy",
    title: "How to Choose the Right HRMS for a Growing Company",
    date: "September 23, 2024",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80",
  },
  {
    category: "Payroll & Compliance",
    title: "5 Payroll Mistakes HR Teams Can Avoid with Automation",
    date: "April 07, 2024",
    image:
      "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    category: "People Analytics",
    title: "Using HRMS Dashboards to Improve Retention and Performance",
    date: "August 31, 2024",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
  },
];

export function BlogPostsSection() {
  return (
    <section id="blogs" className="scroll-mt-24 bg-slate-50 py-24 reveal-on-scroll">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-3xl space-y-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-600">
            Articles
          </p>
          <h2 className="text-4xl font-bold leading-tight text-slate-900 md:text-5xl text-balance">
            Discover the Latest HRMS Trends
          </h2>
          <p className="text-lg leading-relaxed text-slate-600">
            Explore practical articles and ideas on payroll, performance, talent
            growth, and modern HR operations.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post.title} className="group">
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-52 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-slate-700">
                  {post.category}
                </span>
              </div>

              <h3 className="mt-4 truncate whitespace-nowrap text-2xl font-bold leading-snug text-slate-900">
                {post.title}
              </h3>

              <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
                <span className="inline-flex items-center gap-2">
                  <CalendarDays className="h-4 w-4" />
                  {post.date}
                </span>
                <a
                  href="#"
                  className="inline-flex items-center gap-1 font-medium text-slate-700 hover:text-blue-600 transition-colors"
                >
                  Read more
                  <ChevronRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="#"
            className="inline-flex items-center gap-1 text-sm font-semibold text-slate-900 hover:text-blue-600 transition-colors"
          >
            View All Blogs
            <ChevronRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
