import { HeroSection, Features, PricingCards } from '@/components/marketing';

export default function MarketingPage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <Features />
      <PricingCards />
      
      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary-dark to-black">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Unify Your Data?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join hundreds of marketing and sales teams who use FuseBoard to close more deals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/auth/register"
              className="inline-flex items-center justify-center px-8 py-4 bg-accent text-primary-dark font-semibold rounded-lg hover:bg-accent-light transition-colors"
            >
              Start Free Trial
            </a>
            <a
              href="/marketing/contact"
              className="inline-flex items-center justify-center px-8 py-4 border border-accent text-accent font-semibold rounded-lg hover:bg-accent/10 transition-colors"
            >
              Schedule a Demo
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}