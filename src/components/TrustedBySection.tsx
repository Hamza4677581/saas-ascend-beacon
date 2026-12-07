const trustedCompanies = [
  "Y Combinator",
  "Thoma Bravo",
  "General Catalyst",
  "Accel",
  "Sequoia Capital",
  "Andreessen Horowitz",
  "Kleiner Perkins",
  "Greylock Partners",
  "Lightspeed Venture Partners",
  "Benchmark",
  "Index Ventures",
  "NEA",
  "Bessemer Venture Partners",
  "IVP",
  "Insight Partners",
  "Tiger Global",
  "First Round Capital",
  "Foundation Capital",
  "Battery Ventures",
  "Emergence Capital",
  "Redpoint Ventures",
  "GGV Capital",
  "Scale Venture Partners",
  "Mayfield",
];

const TrustedBySection = () => {
  const repeatedCompanies = [...trustedCompanies, ...trustedCompanies];

  return (
    <section id="trusted-by" className="overflow-hidden border-y border-border bg-background py-8 md:py-10">
      <div className="container mx-auto px-6 lg:px-8">
        <p className="mb-6 text-center text-sm font-medium text-muted-foreground">
          Trusted by PortCos of leading VC firms and enterprise teams
        </p>
        <div className="relative overflow-hidden" aria-label="Venture firms and enterprise teams">
          <div className="flex w-max animate-marquee-fast motion-reduce:animate-none">
            {repeatedCompanies.map((company, index) => (
              <span
                key={`${company}-${index}`}
                aria-hidden={index >= trustedCompanies.length}
                className="flex h-12 shrink-0 items-center px-6 text-base font-semibold text-foreground/80 transition-colors hover:text-primary md:px-8 md:text-lg"
              >
                {company}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedBySection;