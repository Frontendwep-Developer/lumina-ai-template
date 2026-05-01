'use client';

import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

export function PricingSection() {
  const plans = [
    {
      name: 'Free',
      price: '0',
      description: 'Perfect for getting started',
      features: ['Up to 3 projects', 'Basic scheduling', '5GB storage', 'Community support'],
      mostPopular: false,
    },
    {
      name: 'Pro',
      price: '29',
      description: 'For growing teams',
      features: [
        'Unlimited projects',
        'Advanced AI scheduling',
        '500GB storage',
        'Priority support',
        'Analytics dashboard',
        'Team collaboration tools',
      ],
      mostPopular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'For large organizations',
      features: [
        'Everything in Pro',
        'Unlimited storage',
        'Dedicated account manager',
        'Custom integrations',
        'Advanced security',
        'SLA guarantee',
      ],
      mostPopular: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-muted">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Transparent Pricing
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Choose the perfect plan for your team. All plans include a 14-day free trial.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative group rounded-xl border transition-smooth ${
                plan.mostPopular
                  ? 'border-primary bg-card/50 md:scale-105 md:z-10'
                  : 'border-muted bg-card hover:border-muted-foreground/50'
              }`}
            >
              {plan.mostPopular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-foreground text-sm font-semibold px-4 py-1 rounded-full">
                    Most Popular
                  </div>
                </div>
              )}

              <div className="p-8">
                <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                <p className="text-muted-foreground mb-6">{plan.description}</p>

                <div className="mb-6">
                  <span className="text-4xl font-bold text-foreground">${plan.price}</span>
                  {plan.price !== 'Custom' && <span className="text-muted-foreground">/month</span>}
                </div>

                <Button
                  className={`w-full mb-8 transition-smooth ${
                    plan.mostPopular
                      ? 'bg-primary hover:bg-primary/90 text-primary-foreground'
                      : 'border border-primary/50 text-foreground hover:bg-primary/10'
                  }`}
                  variant={plan.mostPopular ? 'default' : 'outline'}
                >
                  Get Started
                </Button>

                <div className="space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-3">
                      <Check size={20} className="text-primary flex-shrink-0" />
                      <span className="text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
