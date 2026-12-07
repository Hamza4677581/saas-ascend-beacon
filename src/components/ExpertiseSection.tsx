const ExpertiseSection = () => {
  const techStack = [
    "Salesforce",
    "HubSpot",
    "Clay",
    "GoHighLevel",
    "Attio",
    "Marketo",
    "Pardot",
    "Apollo",
    "Outreach",
    "Salesloft",
    "ZoomInfo",
    "6sense",
    "Cognism",
    "Bombora",
    "Clearbit",
    "Wiza",
    "Lemlist",
    "Instantly",
    "Smartlead",
    "Gong",
    "Customer.io",
    "Segment",
    "Make",
    "n8n",
    "Zapier",
    "Airtable",
    "Notion",
    "Common Room",
  ];

  return (
    <section id="expertise" className="border-b border-border bg-background py-14 md:py-16">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold md:text-3xl">
            Your GTM tools, <span className="text-primary">working as one</span>
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
            Strategy, systems, and automation across the platforms modern revenue teams rely on.
          </p>
        </div>
        
        <div className="relative overflow-hidden">
          <div className="flex animate-marquee space-x-8">
            {[...techStack, ...techStack, ...techStack].map((tech, index) => (
              <div 
                key={`${tech}-${index}`}
                className="flex h-16 min-w-[150px] shrink-0 items-center justify-center border-r border-border px-6 md:min-w-[180px]"
              >
                <span className="text-base font-semibold text-foreground/90 transition-colors duration-300 hover:text-primary md:text-lg">
                  {tech}
                </span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground max-w-3xl mx-auto">
            We specialize in building and optimizing GTM operations using best-in-class tools for CRM, outbound automation, data enrichment, and revenue intelligence.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ExpertiseSection;