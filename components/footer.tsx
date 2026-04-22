import Image from "next/image";

const footerLinks = {
  features: [
    "Payroll",
    "Performance",
    "Reporting",
    "Onboarding",
    "Leave",
    "Timesheets",
    "Shifts",
    "Attendance",
    "Profiles",
    "Feed",
    "Surveys",
    "Claims",
    "Job Board",
    "Recruitment",
    "Training",
    "Services",
  ],
  company: ["About", "Pricing", "Customer Stories", "Blogs", "Career", "Contact"],
  social: ["Twitter", "Instagram", "LinkedIn"],
};

export function Footer() {
  const featureColOne = footerLinks.features.slice(0, 8);
  const featureColTwo = footerLinks.features.slice(8);

  return (
    <footer className="bg-sky-50 reveal-on-scroll">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <a href="#" aria-label="Agathae home" className="inline-flex items-center">
              <Image
                src="/images/logo.jpg"
                alt="Agathae logo"
                width={184}
                height={68}
                className="h-8 w-auto"
              />
            </a>
            <p className="mt-4 text-sm font-medium text-slate-800">Enterprise HRMS made easy.</p>
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-slate-900">Features</h3>
            <ul className="mt-4 space-y-3 text-base text-slate-600">
              {featureColOne.map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-slate-900 transition-colors hover:translate-x-0.5 inline-block">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <ul className="mt-4 space-y-3 text-base text-slate-600 lg:mt-14">
              {featureColTwo.map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-slate-900 transition-colors hover:translate-x-0.5 inline-block">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-slate-900">Company</h3>
            <ul className="mt-4 space-y-3 text-base text-slate-600">
              {footerLinks.company.map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-slate-900 transition-colors hover:translate-x-0.5 inline-block">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-slate-900">Social</h3>
            <ul className="mt-4 space-y-3 text-base text-slate-600">
              {footerLinks.social.map((item) => (
                <li key={item}>
                  <a href="#" className="hover:text-slate-900 transition-colors hover:translate-x-0.5 inline-block">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-sky-100 pt-6">
          <div className="flex flex-col gap-3 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
            <p>© 2026 AgathaeHR.com. All rights reserved.</p>
            <div className="flex items-center gap-6">
                  <a href="#" className="hover:text-slate-900 transition-colors hover:translate-x-0.5 inline-block">
                Terms and Conditions
              </a>
              <a href="#" className="hover:text-slate-900 transition-colors">
                Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
