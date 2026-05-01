'use client';

import { Star } from 'lucide-react';

export function TestimonialsSection() {
  const testimonials = [
    {
      name: 'Sarah Anderson',
      role: 'Product Manager',
      company: 'TechStartup Inc',
      avatar: '🎯',
      content: 'Lumina AI transformed how our team manages projects. The AI scheduling is a game changer.',
      rating: 5,
    },
    {
      name: 'Marcus Chen',
      role: 'CEO',
      company: 'Innovation Labs',
      avatar: '💼',
      content: 'The insights provided by Lumina AI have helped us improve team productivity by 40% in just three months.',
      rating: 5,
    },
    {
      name: 'Elena Rodriguez',
      role: 'Engineering Lead',
      company: 'Digital Solutions',
      avatar: '⚙️',
      content: 'Finally, a project management tool that understands our needs. Implementation was seamless.',
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-muted">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Loved by Teams Worldwide
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Join thousands of teams transforming their project management
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card border border-muted rounded-xl p-8 hover:border-primary/50 transition-smooth group"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-primary text-primary" />
                ))}
              </div>

              <p className="text-foreground mb-6 leading-relaxed">{testimonial.content}</p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-xl">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role} at {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
