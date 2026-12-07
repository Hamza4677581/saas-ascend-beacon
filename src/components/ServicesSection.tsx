import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Rocket, 
  Target, 
  BarChart3, 
  Users, 
  Zap, 
  TrendingUp,
  ChartLine,
  Lightbulb 
} from "lucide-react";

const services = [
  {
    icon: Rocket,
    title: "Done-for-You Multi-Channel Outbound",
    description: "Triple your qualified demos in 45 days without hiring new SDRs. We reach your best buyers by email, LinkedIn, and cold calls.",
    features: ["Personalized Outreach", "Multi-Channel Campaigns", "Lead Qualification", "Demo Booking"],
    path: "/services/done-for-you-outbound"
  },
  {
    icon: Target,
    title: "End-to-End Clay Playbooks",
    description: "Automated workflows that find, enrich, and score your best opportunities while you sleep. No more manual prospecting.",
    features: ["Automated Prospecting", "Data Enrichment", "Lead Scoring", "Workflow Automation"],
    path: "/services/clay-playbooks"
  },
  {
    icon: BarChart3,
    title: "GTM & RevOps Engineering",
    description: "Clean, enrich, and sync data between Clay and your CRM. Keep your revenue engine running smoothly with automated systems.",
    features: ["CRM Integration", "Data Standardization", "Pipeline Optimization", "System Automation"],
    path: "/services/gtm-revops-engineering"
  },
  {
    icon: Users,
    title: "C-Level Network Activation",
    description: "Leverage our extensive C-level connections across Fortune 500 companies for warm introductions and strategic partnerships.",
    features: ["Executive Introductions", "Strategic Partnerships", "Board Connections", "Investment Networks"],
    path: "/services/c-level-network-activation"
  },
  {
    icon: Zap,
    title: "AI-Powered Sales Acceleration",
    description: "Use advanced AI to write personalized outreach at scale and identify the highest-value prospects automatically.",
    features: ["AI Messaging", "Prospect Intelligence", "Predictive Analytics", "Automated Follow-ups"],
    path: "/services/ai-powered-sales-acceleration"
  },
  {
    icon: TrendingUp,
    title: "Revenue Growth Consulting",
    description: "Strategic consulting to build scalable revenue systems that outperform traditional SDR teams by 300%+.",
    features: ["Growth Strategy", "Team Optimization", "Process Design", "Performance Tracking"],
    path: "/services/revenue-growth-consulting"
  }
];

const ServicesSection = () => {
  return (
    <section id="services" className="bg-background py-20 md:py-24">
      <div className="container mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <ChartLine className="w-4 h-4" />
            Our Expertise
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            GTM systems for
            <span className="block bg-gradient-primary bg-clip-text text-transparent">
              modern revenue teams
            </span>
          </h2>
          <p className="text-xl text-muted-foreground">
            From outbound and Clay workflows to RevOps and AI acceleration, we build the systems behind sustainable growth.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            return (
              <Card 
                key={service.title}
                className="relative group cursor-pointer border-border bg-card transition-all duration-300 hover:border-primary/30 hover:shadow-card"
                onClick={() => window.location.href = service.path}
              >
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {String(index + 1).padStart(2, '0')}
                  </Badge>
                </div>
                <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                <CardDescription className="text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-2">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-lg pointer-events-none" />
            </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-2 text-primary mb-4">
            <Lightbulb className="w-5 h-5" />
            <span className="font-medium">Need a custom solution?</span>
          </div>
          <p className="text-muted-foreground mb-6">
            Every growth challenge is different. Let’s shape the right mix of strategy, systems, and execution for your team.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;