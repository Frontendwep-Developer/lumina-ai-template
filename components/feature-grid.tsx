'use client';

import { Brain, Clock, TrendingUp } from 'lucide-react';

export function FeatureGrid() {
  const features = [
    {
      title: 'Smart Scheduling',
      description: 'AI-powered scheduling that adapts to your team dynamics and optimizes productivity',
      icon: Clock,
      size: 'col-span-1 row-span-2',
      highlight: true,
    },
    {
      title: 'Real-time Analytics',
      description: 'Live performance metrics and insights to track team progress',
      icon: TrendingUp,
      size: 'col-span-1 row-span-1',
    },
    {
      title: 'AI Insights',
      description: 'Predictive analytics powered by machine learning to unlock growth opportunities',
      icon: Brain,
      size: 'col-span-1 row-span-1',
    },
  ];

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-muted">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Powerful Features for Powerful Teams
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Everything you need to manage projects with intelligence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className={`${feature.size} group relative bg-card border border-muted rounded-xl p-6 hover:border-primary/50 transition-smooth cursor-pointer overflow-hidden`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-smooth"></div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-smooth">
                    <Icon className="text-primary" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
