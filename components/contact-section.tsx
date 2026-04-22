import { Mail, MapPin, Phone, Clock3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-24 bg-slate-900 py-24 text-white reveal-on-scroll">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="space-y-7">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-300">
              Contact Us
            </p>
            <h2 className="text-4xl font-bold leading-tight text-balance md:text-5xl">
              Let&apos;s Talk About Your HRMS Needs
            </h2>
            <p className="max-w-xl text-slate-300">
              Reach out to our team for product demos, implementation details, and
              pricing guidance tailored to your organization.
            </p>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-blue-300" />
                <p className="text-slate-200">
                  AgathaeHR HQ, Level 12, Kuala Lumpur Sentral, Malaysia
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-blue-300" />
                <p className="text-slate-200">hello@agathaehr.com</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-blue-300" />
                <p className="text-slate-200">+60 3-8000 1234</p>
              </div>
              <div className="flex items-center gap-3">
                <Clock3 className="h-5 w-5 text-blue-300" />
                <p className="text-slate-200">Mon - Fri, 9:00 AM - 6:00 PM (MYT)</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white p-6 shadow-2xl">
            <form className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    First Name
                  </label>
                  <Input placeholder="John" className="border-slate-300 text-slate-900" />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Last Name
                  </label>
                  <Input placeholder="Tan" className="border-slate-300 text-slate-900" />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Work Email</label>
                <Input type="email" placeholder="you@company.com" className="border-slate-300 text-slate-900" />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Company Name
                </label>
                <Input placeholder="Your company" className="border-slate-300 text-slate-900" />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">Message</label>
                <Textarea
                  placeholder="Tell us what you need help with..."
                  className="min-h-28 border-slate-300 text-slate-900"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-blue-600 text-white hover:bg-blue-700 hover:-translate-y-0.5 transition-all duration-300"
                size="lg"
              >
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
