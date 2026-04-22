'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import {
  BadgeDollarSign,
  BarChart3,
  BriefcaseBusiness,
  CalendarCheck2,
  CalendarClock,
  ChevronDown,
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
} from 'lucide-react';

const featureGroups = [
  {
    category: 'Core HR',
    items: [
      { icon: BadgeDollarSign, label: 'Payroll', description: 'Automate salary calculations, deductions, and payslips.' },
      { icon: UserPlus, label: 'Onboarding', description: 'Digitize onboarding tasks, forms, and approvals.' },
      { icon: Users, label: 'Profiles', description: 'Maintain complete and secure employee records.' },
      { icon: CalendarCheck2, label: 'Leave', description: 'Handle leave requests, balances, and policies.' },
    ],
  },
  {
    category: 'Workforce Ops',
    items: [
      { icon: Clock3, label: 'Attendance', description: 'Track attendance, lateness, and overtime in real time.' },
      { icon: ClipboardList, label: 'Timesheets', description: 'Capture and approve working hours accurately.' },
      { icon: Shuffle, label: 'Shifts', description: 'Plan and assign shift schedules with ease.' },
      { icon: ReceiptText, label: 'Claims', description: 'Submit and approve claims with clear audit trails.' },
    ],
  },
  {
    category: 'Talent & Hiring',
    items: [
      { icon: BriefcaseBusiness, label: 'Job Board', description: 'Publish vacancies and attract quality candidates.' },
      { icon: ShieldCheck, label: 'Recruitment', description: 'Manage your hiring pipeline from start to offer.' },
      { icon: GraduationCap, label: 'Training', description: 'Build employee skills with structured learning.' },
      { icon: CalendarClock, label: 'Services', description: 'Support HR service requests with faster response times.' },
    ],
  },
  {
    category: 'Insights & Engagement',
    items: [
      { icon: BarChart3, label: 'Performance', description: 'Set goals, run reviews, and track growth.' },
      { icon: FileText, label: 'Reporting', description: 'Generate actionable HR and payroll reports.' },
      { icon: MessageSquareText, label: 'Feed', description: 'Share updates and announcements company-wide.' },
      { icon: NotebookPen, label: 'Surveys', description: 'Collect employee feedback and engagement insights.' },
    ],
  },
];

export function Navigation() {
  const [featuresOpen, setFeaturesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`sticky top-0 z-50 border-b transition-colors duration-300 ${scrolled ? 'bg-white border-gray-200 shadow-sm' : 'bg-transparent border-gray-200/30'}`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo - Animated */}
        <div className="flex items-center animate-marquee-slow">
          <a href="#home" aria-label="Agathae home" className="inline-flex items-center">
            <Image
              src="/images/logo.jpg"
              alt="Agathae logo"
              width={184}
              height={68}
              className="h-8 w-auto"
              priority
            />
          </a>
        </div>

        {/* Menu Items - Right Aligned */}
        <div className="flex items-center gap-8">
          <a href="#about" className="text-gray-700 hover:text-gray-900 text-sm font-medium transition-colors">
            About
          </a>

          {/* Features Mega Menu */}
          <div
            className="relative"
            onMouseEnter={() => setFeaturesOpen(true)}
            onMouseLeave={() => setFeaturesOpen(false)}
          >
            <a href="#features" className="flex items-center gap-1 text-gray-700 hover:text-gray-900 text-sm font-medium transition-colors py-6">
              <span>Features</span>
              <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${featuresOpen ? 'rotate-180' : ''}`} />
            </a>

            {featuresOpen && (
              <div className="absolute top-full left-1/2 z-50 -translate-x-1/2 mt-2 w-[980px] bg-white/95 backdrop-blur-sm border border-gray-200 rounded-3xl shadow-[0_24px_60px_rgba(15,23,42,0.16)] p-7 animate-fade-up">
                <div className="grid grid-cols-4 gap-7">
                  {featureGroups.map((group) => (
                    <div key={group.category}>
                      <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-3">
                        {group.category}
                      </p>
                      <ul className="flex flex-col gap-3">
                        {group.items.map((item) => (
                          <li key={item.label}>
                            <a
                              href="#features"
                              className="flex items-start gap-3 group rounded-xl p-2.5 -mx-2 hover:bg-slate-50 transition-colors"
                            >
                              <div className="mt-0.5 w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0 group-hover:bg-blue-100 transition-colors">
                                <item.icon className="w-4 h-4 text-blue-500" />
                              </div>
                              <div>
                                <p className="text-sm font-medium text-gray-900 leading-snug">{item.label}</p>
                                <p className="text-xs text-gray-500 leading-snug mt-0.5">{item.description}</p>
                              </div>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a href="#features" className="text-gray-700 hover:text-gray-900 text-sm font-medium transition-colors">
            Pricing
          </a>

          <a href="#testimonials" className="text-gray-700 hover:text-gray-900 text-sm font-medium transition-colors">
            Customer Stories
          </a>

          <a href="#blogs" className="text-gray-700 hover:text-gray-900 text-sm font-medium transition-colors">
            Blogs
          </a>

          <a href="#contact" className="text-gray-700 hover:text-gray-900 text-sm font-medium transition-colors">
            Career
          </a>

          <a href="#contact" className="text-gray-700 hover:text-gray-900 text-sm font-medium transition-colors">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}
