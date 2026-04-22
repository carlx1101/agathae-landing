import Image from "next/image";
import { Button } from "@/components/ui/button";

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 bg-white py-24 reveal-on-scroll">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] transition-transform duration-500 hover:-translate-y-1">
            <Image
              src="/images/about.jpg"
              alt="AgathaeHR team collaborating in a modern office"
              fill
              className="object-cover"
            />
          </div>

          {/* Right — Content */}
          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight text-balance">
              Built for the Modern Malaysian Enterprise
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Enterprise-grade HRMS built for larger organizations with complex requirements — covering employee database, payroll, leave, benefits, performance, learning and development, and talent management.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              A team of HR and IT professionals committed to delivering software that works, on time and within budget. Our motto: "… we deliver on our promises".
            </p>

            <Button
              className="bg-blue-600 hover:bg-blue-700 hover:-translate-y-0.5 transition-all duration-300 text-white rounded-full px-8 py-3 font-semibold"
              size="lg"
            >
              Learn More About Us
            </Button>
          </div>

        </div>
      </div>
    </section>
  );
}
