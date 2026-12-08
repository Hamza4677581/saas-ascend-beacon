import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const CTASection = () => {
  return (
    <section className="border-t border-border bg-background py-20 md:py-24">
      <div className="container mx-auto px-6 text-center lg:px-8">
        <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-primary">
          GTVA Consulting
        </p>
        <h2 className="mx-auto max-w-3xl text-3xl font-semibold leading-tight md:text-5xl">
          Ready to build a GTM engine that scales?
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
          Let’s connect your outbound, revenue operations, and automation into a system built for growth.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button variant="hero" size="lg" asChild>
            <a href="https://calendly.com/hamzamaqsood334/30min" target="_blank" rel="noopener noreferrer">
              Book a strategy call
              <ArrowRight className="h-5 w-5" />
            </a>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <a href="/case-studies">Explore case studies</a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;