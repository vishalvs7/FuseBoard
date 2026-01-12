'use client';

import { Check, X } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

export default function PricingCards() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  
  const plans = [
    {
      name: "Starter",
      description: "Perfect for small teams getting started",
      monthlyPrice: 0,
      yearlyPrice: 0,
      features: [
        "Up to 1,000 contacts",
        "Basic website tracking",
        "Brevo integration",
        "Email campaign analytics",
        "30-day data retention",
        "Basic support",
      ],
      limitations: [
        "No sales pipeline",
        "No custom domains",
        "Limited integrations",
      ],
      accent: false,
    },
    {
      name: "Pro",
      description: "For growing businesses with sales teams",
      monthlyPrice: 29,
      yearlyPrice: 290, // $29 * 10 months
      features: [
        "Up to 10,000 contacts",
        "Advanced website tracking",
        "Brevo + CRM integrations",
        "Sales pipeline management",
        "1-year data retention",
        "Priority support",
        "Custom lead scoring",
        "Team collaboration",
      ],
      limitations: [
        "No API access",
        "Limited custom reports",
      ],
      accent: true,
      popular: true,
    },
    {
      name: "Business",
      description: "For agencies and scaling companies",
      monthlyPrice: 99,
      yearlyPrice: 990, // $99 * 10 months
      features: [
        "Unlimited contacts",
        "Full website analytics",
        "All integrations",
        "Advanced sales pipeline",
        "Unlimited data retention",
        "24/7 phone support",
        "Custom integrations",
        "White-label reports",
        "API access",
        "Dedicated account manager",
      ],
      limitations: [],
      accent: false,
    },
  ];

  const price = (plan: typeof plans[0]) => 
    billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Simple, <span className="text-accent">Transparent</span> Pricing
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Start free. No credit card required. Upgrade anytime.
          </p>
          
          {/* Billing Toggle */}
          <div className="inline-flex items-center bg-primary-light rounded-lg p-1 mb-12">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded-md transition-colors ${
                billingCycle === 'monthly'
                  ? 'bg-accent text-primary-dark font-semibold'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-6 py-2 rounded-md transition-colors ${
                billingCycle === 'yearly'
                  ? 'bg-accent text-primary-dark font-semibold'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              Yearly <span className="text-accent text-sm ml-1">(Save 16%)</span>
            </button>
          </div>
        </div>
        
        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-2xl p-8 relative ${
                plan.accent
                  ? 'bg-accent/10 border-2 border-accent transform scale-105'
                  : 'glass-effect border border-primary-light'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-accent text-primary-dark px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-gray-400 mb-4">{plan.description}</p>
                <div className="flex items-baseline mb-4">
                  <span className="text-5xl font-bold">${price(plan)}</span>
                  <span className="text-gray-400 ml-2">
                    /{billingCycle === 'monthly' ? 'month' : 'year'}
                  </span>
                </div>
                {plan.monthlyPrice === 0 ? (
                  <Link
                    href="/auth/register"
                    className={`w-full py-3 px-6 rounded-lg font-semibold text-center block ${
                      plan.accent
                        ? 'bg-accent text-primary-dark hover:bg-accent-light'
                        : 'bg-white text-primary-dark hover:bg-gray-100'
                    } transition-colors`}
                  >
                    Get Started Free
                  </Link>
                ) : (
                  <Link
                    href="/auth/register"
                    className={`w-full py-3 px-6 rounded-lg font-semibold text-center block ${
                      plan.accent
                        ? 'bg-accent text-primary-dark hover:bg-accent-light'
                        : 'bg-white text-primary-dark hover:bg-gray-100'
                    } transition-colors`}
                  >
                    Start Free Trial
                  </Link>
                )}
              </div>
              
              {/* Features */}
              <div className="space-y-4">
                <h4 className="font-semibold text-lg">What's included:</h4>
                <ul className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <Check className="h-5 w-5 text-green-400 mr-3 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                {plan.limitations.length > 0 && (
                  <>
                    <h4 className="font-semibold text-lg mt-6">Limitations:</h4>
                    <ul className="space-y-3">
                      {plan.limitations.map((limitation, idx) => (
                        <li key={idx} className="flex items-start">
                          <X className="h-5 w-5 text-gray-500 mr-3 flex-shrink-0 mt-0.5" />
                          <span className="text-gray-500">{limitation}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
        
        {/* FAQ/Note */}
        <div className="mt-16 text-center">
          <p className="text-gray-400">
            All plans include our 14-day free trial. No credit card required to start.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Need custom pricing for enterprise? <a href="/marketing/contact" className="text-accent hover:underline">Contact sales</a>
          </p>
        </div>
      </div>
    </section>
  );
}