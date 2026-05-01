'use client';

export function TrustedBySection() {
  const companies = ['Google', 'Stripe', 'Airbnb', 'Notion', 'Figma'];

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 border-t border-muted">
      <div className="max-w-7xl mx-auto">
        <p className="text-center text-muted-foreground text-sm font-medium mb-8">
          Trusted by innovative teams at
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {companies.map((company) => (
            <div
              key={company}
              className="text-muted-foreground font-semibold text-lg opacity-60 hover:opacity-100 transition-smooth"
            >
              {company}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
