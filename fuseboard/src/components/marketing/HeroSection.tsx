'use client';

import Link from 'next/link';
import { ArrowRight, BarChart3, Mail, Users } from 'lucide-react';

export default function HeroSection() {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-dark to-black opacity-50" />
      
      <div className="relative container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
            <span className="text-accent text-sm font-medium">
              Where Marketing Meets Sales
            </span>
          </div>
          
          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Unify Your{' '}
            <span className="text-accent">Marketing</span>{' '}
            &{' '}
            <span className="text-accent">Sales</span>{' '}
            Data
          </h1>
          
          {/* Subheading */}
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            Connect Brevo email campaigns, website analytics, and sales pipeline 
            in one dashboard. Get complete visibility from lead to revenue.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link
              href="/auth/register"
              className="inline-flex items-center justify-center px-8 py-4 bg-accent text-primary-dark font-semibold rounded-lg hover:bg-accent-light transition-colors"
            >
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              href="/marketing/pricing"
              className="inline-flex items-center justify-center px-8 py-4 border border-gray-600 text-white font-semibold rounded-lg hover:bg-white/5 transition-colors"
            >
              View Pricing
            </Link>
          </div>
          
          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="glass-effect p-6 rounded-xl">
              <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/20 mb-4">
                <Mail className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-semibold mb-2">Brevo Integration</h3>
              <p className="text-gray-400 text-sm">
                Sync email campaigns, opens, clicks, and performance metrics
              </p>
            </div>
            
            <div className="glass-effect p-6 rounded-xl">
              <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/20 mb-4">
                <BarChart3 className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-semibold mb-2">Website Analytics</h3>
              <p className="text-gray-400 text-sm">
                Track visitor behavior, page views, and conversion paths
              </p>
            </div>
            
            <div className="glass-effect p-6 rounded-xl">
              <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-accent/20 mb-4">
                <Users className="h-6 w-6 text-accent" />
              </div>
              <h3 className="font-semibold mb-2">Sales Pipeline</h3>
              <p className="text-gray-400 text-sm">
                Manage deals, track activities, and forecast revenue
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}