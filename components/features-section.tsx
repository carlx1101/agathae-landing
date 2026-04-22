import { Safari } from "@/components/ui/safari";
import { Iphone } from "@/components/ui/iphone";
import {
  BadgeDollarSign,
  BarChart3,
  BriefcaseBusiness,
  CalendarCheck2,
  CalendarClock,
  ClipboardList,
  Clock3,
  FileText,
  GraduationCap,
  MessageSquareText,
  NotebookPen,
  ReceiptText,
  ShieldCheck,
  Shuffle,
  UserPlus,
  Users,
} from "lucide-react";

const hrmsFeatures = [
  {
    title: "Payroll",
    description: "Automate payroll calculations, statutory deductions, and payslip delivery.",
    icon: BadgeDollarSign,
  },
  {
    title: "Performance",
    description: "Track goals, appraisals, and continuous feedback for every team member.",
    icon: BarChart3,
  },
  {
    title: "Reporting",
    description: "Generate HR, payroll, and workforce reports for better decisions.",
    icon: FileText,
  },
  {
    title: "Onboarding",
    description: "Standardize employee onboarding tasks, documents, and approvals.",
    icon: UserPlus,
  },
  {
    title: "Leave",
    description: "Manage leave policies, balances, requests, and approval workflows.",
    icon: CalendarCheck2,
  },
  {
    title: "Timesheets",
    description: "Log and validate working hours with easy team-level visibility.",
    icon: ClipboardList,
  },
  {
    title: "Shifts",
    description: "Plan shift schedules and assign staff across locations smoothly.",
    icon: Shuffle,
  },
  {
    title: "Attendance",
    description: "Monitor daily attendance, tardiness, and overtime in real time.",
    icon: Clock3,
  },
  {
    title: "Profiles",
    description: "Store complete employee records in a secure and searchable profile.",
    icon: Users,
  },
  {
    title: "Feed",
    description: "Share updates, announcements, and team communication in one place.",
    icon: MessageSquareText,
  },
  {
    title: "Surveys",
    description: "Run employee engagement surveys and analyze sentiment trends.",
    icon: NotebookPen,
  },
  {
    title: "Claims",
    description: "Submit and approve reimbursement claims with audit-ready records.",
    icon: ReceiptText,
  },
  {
    title: "Job Board",
    description: "Publish openings internally and externally to attract the right talent.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Recruitment",
    description: "Manage hiring pipelines from application screening to offer stage.",
    icon: ShieldCheck,
  },
  {
    title: "Training",
    description: "Deliver learning plans and monitor completion across departments.",
    icon: GraduationCap,
  },
  {
    title: "Services",
    description: "Enable employee service requests with status tracking and SLA support.",
    icon: CalendarClock,
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="scroll-mt-24 bg-slate-50 py-24 reveal-on-scroll">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <p className="text-sm font-semibold tracking-[0.16em] text-blue-600 uppercase">
            Feature Showcase
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight text-balance">
            Powerful HRMS Experience on One Screen
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            View employee management, leave approvals, and analytics in one clean
            dashboard designed for enterprise teams.
          </p>
        </div>

        <div className="relative mx-auto mt-12 w-full max-w-6xl">
          <Safari
            url="https://agathaehr.com"
            videoSrc="https://videos.pexels.com/video-files/3209828/3209828-hd_1920_1080_25fps.mp4"
            className="drop-shadow-2xl"
          />

          <div className="pointer-events-none absolute -bottom-2 -right-4 z-20 hidden w-48 drop-shadow-2xl animate-float-y md:block lg:w-56">
            <Iphone videoSrc="https://videos.pexels.com/video-files/3209828/3209828-hd_1920_1080_25fps.mp4" />
          </div>
        </div>

        <div className="mx-auto mt-14 w-full max-w-6xl">
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 text-center">
            HRMS Features
          </h3>
          <p className="mt-3 text-center text-slate-600">
            Everything you need to manage people, payroll, and performance in one platform.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {hrmsFeatures.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:border-blue-300 hover:-translate-y-1"
              >
                <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50">
                  <feature.icon className="h-5 w-5 text-blue-600" />
                </div>
                <p className="text-sm font-semibold text-slate-900">{feature.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
