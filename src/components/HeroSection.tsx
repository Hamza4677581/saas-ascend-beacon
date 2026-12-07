import { Button } from "@/components/ui/button";
import { ArrowDown, ArrowRight } from "lucide-react";
import dashboardImage from "@/assets/dashboard-hero.jpg";

const HeroSection = () => {
  return (
    <section className="overflow-hidden bg-background pb-14 pt-28 md:pb-20 md:pt-36">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <span className="h-2 w-2 rounded-full bg-primary" />
            GTM for SaaS, AI, B2B &amp; tech
          </div>

          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
            Build a GTM engine
            <span className="block text-primary">that scales.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
            We connect outbound, revenue operations, and automation into a focused system for predictable growth.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button variant="hero" size="lg" asChild>
              <a href="https://calendly.com/hamzamaqsood334/30min" target="_blank" rel="noopener noreferrer">
                Book a strategy call
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="/case-studies">Explore case studies</a>
            </Button>
          </div>
        </div>

        <figure className="mx-auto mt-12 max-w-6xl md:mt-16">
          <div className="overflow-hidden rounded-lg border border-primary/20 bg-card p-2 shadow-card md:p-3">
            <img
              src={dashboardImage}
              alt="Illustrative GTM dashboard showing revenue, calls booked, and pipeline activity"
              className="aspect-video w-full rounded-md object-cover"
            />
          </div>
          <figcaption className="mt-5 grid grid-cols-1 gap-4 text-center sm:grid-cols-3 sm:divide-x sm:divide-border">
            <div className="px-3">
              <span className="block font-semibold text-foreground">Pipeline generation</span>
              <span className="mt-1 block text-sm text-muted-foreground">Qualified conversations</span>
            </div>
            <div className="px-3">
              <span className="block font-semibold text-foreground">GTM systems</span>
              <span className="mt-1 block text-sm text-muted-foreground">Connected tools &amp; workflows</span>
            </div>
            <div className="px-3">
              <span className="block font-semibold text-foreground">Revenue operations</span>
              <span className="mt-1 block text-sm text-muted-foreground">Clearer growth visibility</span>
            </div>
          </figcaption>
        </figure>

        <a
          href="#trusted-by"
          className="mx-auto mt-10 flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          See who we work with
          <ArrowDown className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
};

export default HeroSection;