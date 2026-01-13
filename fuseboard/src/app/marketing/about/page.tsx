import  Button  from '@/components/ui/Button';
import { Users, Target, Zap, Shield } from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
  const team = [
    { name: 'Alex Johnson', role: 'CEO & Founder', image: '/team/alex.jpg' },
    { name: 'Sam Chen', role: 'CTO', image: '/team/sam.jpg' },
    { name: 'Maria Rodriguez', role: 'Head of Product', image: '/team/maria.jpg' },
    { name: 'David Kim', role: 'Lead Developer', image: '/team/david.jpg' }
  ];

  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: 'Customer Success First',
      description: 'We measure our success by how well we help you grow your business.'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Speed & Simplicity',
      description: 'Complex tools waste time. We build software that just works.'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Team Collaboration',
      description: 'Great things happen when marketing and sales work together.'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Data Privacy',
      description: 'Your data is yours. We protect it with enterprise-grade security.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-950">
      {/* Hero Section */}
      <div className="pt-24 pb-16 px-4 text-center">
        <h1 className="text-5xl font-bold text-white mb-6">
          Where <span className="text-orange-500">Marketing</span> Meets <span className="text-orange-500">Sales</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-12">
          FuseBoard was born from a simple idea: marketing and sales teams should work together, not in silos. 
          We're building the unified platform that connects your entire revenue team.
        </p>
        <Button size="lg" variant="primary" asChild>
          <Link href="/register">Start Free Trial</Link>
        </Button>
      </div>

      {/* Mission Section */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-white mb-6">Our Mission</h2>
            <div className="space-y-4 text-gray-300">
              <p>
                We believe that when marketing and sales teams have access to the same data and work from 
                the same dashboard, magic happens. Deals close faster, campaigns perform better, and 
                businesses grow revenue predictably.
              </p>
              <p>
                Our mission is to eliminate the tool-switching, data-siloing, and finger-pointing that 
                plagues most companies. We're creating a single source of truth for your entire 
                customer journey.
              </p>
              <p>
                Founded in 2024, FuseBoard is built by revenue professionals for revenue professionals. 
                We've lived through the pain of disconnected tools and we're here to fix it.
              </p>
            </div>
          </div>
          <div className="bg-gradient-to-br from-orange-500/20 to-purple-500/20 rounded-2xl p-8 backdrop-blur-lg border border-gray-700/50">
            <div className="text-center">
              <div className="text-6xl font-bold text-white mb-2">500+</div>
              <div className="text-xl text-gray-300">Businesses Trust FuseBoard</div>
            </div>
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-white">94%</div>
                <div className="text-gray-400">Faster Lead Response</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">37%</div>
                <div className="text-gray-400">Increase in Conversion</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-white text-center mb-12">Our Values</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div key={index} className="bg-gray-800/30 backdrop-blur-lg rounded-xl p-6 border border-gray-700/50">
              <div className="text-orange-500 mb-4">{value.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-3">{value.title}</h3>
              <p className="text-gray-400">{value.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Team Section */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-white text-center mb-12">Meet Our Team</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div key={index} className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-orange-500/30 to-purple-500/30 rounded-full mx-auto mb-4 flex items-center justify-center">
                <div className="text-4xl font-bold text-white">
                  {member.name.charAt(0)}
                </div>
              </div>
              <h3 className="text-xl font-semibold text-white">{member.name}</h3>
              <p className="text-orange-500">{member.role}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h2 className="text-4xl font-bold text-white mb-6">
          Ready to unify your revenue team?
        </h2>
        <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
          Join thousands of businesses that use FuseBoard to connect marketing and sales.
        </p>
        <Button size="lg" variant="primary" asChild>
          <Link href="/register">Get Started Free</Link>
        </Button>
      </div>
    </div>
  );
}