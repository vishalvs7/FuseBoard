import { Zap, Link2, BarChart3, Users, Shield, GitBranch } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: <Zap className="h-8 w-8 text-accent" />,
      title: "Real-time Sync",
      description: "Brevo data updates in real-time. See email opens, clicks, and engagement as they happen.",
    },
    {
      icon: <Link2 className="h-8 w-8 text-accent" />,
      title: "Unified Contact Timeline",
      description: "See website visits, email engagement, and sales activities in one chronological view.",
    },
    {
      icon: <BarChart3 className="h-8 w-8 text-accent" />,
      title: "Smart Lead Scoring",
      description: "Automatically score leads based on behavior across email, website, and engagement.",
    },
    {
      icon: <Users className="h-8 w-8 text-accent" />,
      title: "Sales Handoff Automation",
      description: "Automatically route hot leads to sales with complete context and suggested talking points.",
    },
    {
      icon: <Shield className="h-8 w-8 text-accent" />,
      title: "Privacy First",
      description: "GDPR compliant. We never sell your data. End-to-end encryption for all customer data.",
    },
    {
      icon: <GitBranch className="h-8 w-8 text-accent" />,
      title: "No-Code Integration",
      description: "Connect Brevo and your website with a simple script. No developer required.",
    },
  ];

  return (
    <section className="py-20 bg-primary-dark">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Everything You Need in <span className="text-accent">One Place</span>
          </h2>
          <p className="text-xl text-gray-300">
            Stop switching between tools. FuseBoard brings your entire customer journey together.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="glass-effect p-8 rounded-2xl hover:border-accent/30 border border-transparent transition-all hover:scale-[1.02]"
            >
              <div className="flex items-center justify-center h-16 w-16 rounded-xl bg-accent/10 mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
        
        {/* Stats Section */}
        <div className="mt-20 pt-12 border-t border-primary-light">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-accent mb-2">5min</div>
              <div className="text-gray-400 text-sm">Setup Time</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">99.9%</div>
              <div className="text-gray-400 text-sm">Uptime</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">24/7</div>
              <div className="text-gray-400 text-sm">Support</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">Free</div>
              <div className="text-gray-400 text-sm">Forever Tier</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}