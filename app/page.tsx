import { Navigation } from '@/components/navigation';
import { Hero } from '@/components/hero';
import { ClientsMarquee } from '@/components/clients-marquee';
import { FeaturesSection } from '@/components/features-section';
import { AboutSection } from '@/components/about-section';
import { TestimonialsSection } from '@/components/testimonials-section';
import { BlogPostsSection } from '@/components/blog-posts-section';
import { ContactSection } from '@/components/contact-section';
import { Footer } from '@/components/footer';
import { ScrollReveal } from '@/components/scroll-reveal';

export default function Home() {
  return (
    <div id="home" className="min-h-screen">
      <ScrollReveal />
      <Navigation />
      <Hero />
      <ClientsMarquee />
      <AboutSection />
      <FeaturesSection />
      <TestimonialsSection />
      <BlogPostsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
