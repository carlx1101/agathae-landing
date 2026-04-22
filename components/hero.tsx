import { Button } from './ui/button';

export function Hero() {
  return (
    <section
      className="relative w-full h-screen bg-cover bg-center"
      style={{
        backgroundImage:
          'url(https://images.pexels.com/photos/36765734/pexels-photo-36765734.jpeg)',
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-start justify-center max-w-5xl mx-auto px-6 md:px-12 animate-fade-in">
        <div className="space-y-8">
          {/* Heading */}
          <h1 className="animate-fade-up text-5xl md:text-6xl font-bold text-white leading-tight text-balance">
            No. 1 HRMS in Malaysia
          </h1>

          {/* Description */}
          <p className="animate-fade-up [animation-delay:120ms] text-lg md:text-xl text-white/90 max-w-4xl leading-relaxed">
            AgathaeHR is an enterprise-grade human resource development and management software (HRMS). It offers a combination of the more traditional HRIS functions like employee database, payroll, leave and claims, as well as the human capital functions related to performance, learning and development, talent management, succession planning and career development.
          </p>

          {/* CTA Buttons */}
          <div className="animate-fade-up [animation-delay:220ms] flex flex-wrap gap-4 pt-4">
            <Button
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 hover:-translate-y-0.5 transition-all duration-300 text-white rounded-full font-semibold"
              size="lg"
            >
              Explore Features
            </Button>
            <Button
              variant="outline"
              className="px-8 py-3 bg-transparent border-2 border-white text-white hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-300 rounded-full font-semibold"
              size="lg"
            >
              Success Stories
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
