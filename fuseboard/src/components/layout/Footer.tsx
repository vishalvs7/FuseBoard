import Link from 'next/link';
import { Sparkles, Mail, Twitter, Linkedin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="mt-auto border-t border-primary-light">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Sparkles className="h-6 w-6 text-accent" />
              <span className="text-xl font-bold">
                Fuse<span className="text-accent">Board</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm max-w-xs">
              Bridge the gap between marketing efforts and sales results with unified analytics.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-accent transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-accent transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="mailto:hello@fuseboard.com" className="text-gray-400 hover:text-accent transition-colors">
                <Mail size={20} />
              </a>
            </div>
          </div>
          
          {/* Product Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Product</h3>
            <ul className="space-y-3">
              <li><Link href="/marketing" className="text-gray-400 hover:text-accent text-sm transition-colors">Features</Link></li>
              <li><Link href="/marketing/pricing" className="text-gray-400 hover:text-accent text-sm transition-colors">Pricing</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-accent text-sm transition-colors">API</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-accent text-sm transition-colors">Documentation</Link></li>
            </ul>
          </div>
          
          {/* Company Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-3">
              <li><Link href="/marketing/about" className="text-gray-400 hover:text-accent text-sm transition-colors">About</Link></li>
              <li><Link href="/marketing/contact" className="text-gray-400 hover:text-accent text-sm transition-colors">Contact</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-accent text-sm transition-colors">Blog</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-accent text-sm transition-colors">Careers</Link></li>
            </ul>
          </div>
          
          {/* Legal Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Legal</h3>
            <ul className="space-y-3">
              <li><Link href="#" className="text-gray-400 hover:text-accent text-sm transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-accent text-sm transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-accent text-sm transition-colors">Cookie Policy</Link></li>
              <li><Link href="#" className="text-gray-400 hover:text-accent text-sm transition-colors">GDPR</Link></li>
            </ul>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-primary-light text-center">
          <p className="text-gray-500 text-sm">
            © {currentYear} FuseBoard. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs mt-2">
            Made with ❤️ for marketing and sales teams
          </p>
        </div>
      </div>
    </footer>
  );
}