import Link from 'next/link';
import  {Button}  from '@/components/ui/Button';
import { CheckCircle } from 'lucide-react';

export default function PricingPage() {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      description: 'Perfect for startups getting started',
      features: [
        'Up to 500 contacts',
        '3 active campaigns',
        'Basic analytics',
        'Email support',
        '1 team member'
      ],
      cta: 'Get Started Free',
      highlighted: false
    },
    {
      name: 'Starter',
      price: '$29',
      period: 'per month',
      description: 'For growing businesses',
      features: [
        'Up to 5,000 contacts',
        'Unlimited campaigns',
        'Advanced analytics',
        'Priority support',
        '5 team members',
        'Brevo integration',
        'Website tracking'
      ],
      cta: 'Start Free Trial',
      highlighted: true
    },
    {
      name: 'Professional',
      price: '$79',
      period: 'per month',
      description: 'For scaling teams',
      features: [
        'Up to 25,000 contacts',
        'Everything in Starter',
        'Custom reporting',
        'Phone support',
        'Unlimited team members',
        'API access',
        'Custom integrations'
      ],
      cta: 'Contact Sales',
      highlighted: false
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950">
      {/* Header */}
      <div className="pt-24 pb-16 px-4 text-center">
        <h1 className="text-5xl font-bold text-white mb-6">
          Simple, transparent <span className="text-orange-500">pricing</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Choose the perfect plan for your business. All plans include our core features with no hidden fees.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="max-w-7xl mx-auto px-4 pb-24">
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-gray-800/30 backdrop-blur-lg rounded-2xl p-8 border-2 ${
                plan.highlighted
                  ? 'border-orange-500 shadow-2xl shadow-orange-500/20'
                  : 'border-gray-700/50'
              }`}
            >
              {plan.highlighted && (
                <div className="inline-block px-4 py-1 bg-orange-500/20 text-orange-400 rounded-full text-sm font-medium mb-6">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
              <div className="mb-4">
                <span className="text-5xl font-bold text-white">{plan.price}</span>
                <span className="text-gray-400 ml-2">/{plan.period}</span>
              </div>
              <p className="text-gray-400 mb-8">{plan.description}</p>
              
              <div className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>
              
              <Button
                variant={plan.highlighted ? 'primary' : 'secondary'}
                size="lg"
                className="w-full"
                asChild
              >
                <Link href="/register">{plan.cta}</Link>
              </Button>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="mt-24 max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            Frequently asked questions
          </h2>
          
          <div className="space-y-6">
            {[
              {
                q: 'Can I change plans anytime?',
                a: 'Yes, you can upgrade, downgrade, or cancel your plan at any time. Changes take effect immediately.'
              },
              {
                q: 'Is there a free trial?',
                a: 'All paid plans come with a 14-day free trial. No credit card required to start.'
              },
              {
                q: 'Do you offer discounts for nonprofits?',
                a: 'Yes, we offer a 50% discount for registered nonprofit organizations.'
              },
              {
                q: 'What payment methods do you accept?',
                a: 'We accept all major credit cards, PayPal, and bank transfers for annual plans.'
              }
            ].map((faq, idx) => (
              <div key={idx} className="bg-gray-800/20 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-white mb-2">{faq.q}</h3>
                <p className="text-gray-400">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}