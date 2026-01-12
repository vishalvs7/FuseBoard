import Link from 'next/link';
import { Sparkles } from 'lucide-react';

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-primary flex flex-col">
      {/* Header */}
      <header className="py-6 px-8">
        <Link href="/marketing" className="flex items-center space-x-2">
          <Sparkles className="h-8 w-8 text-accent" />
          <span className="text-2xl font-bold heading-font">
            Fuse<span className="text-accent">Board</span>
          </span>
        </Link>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-gray-500 text-sm body-font">
        <p>© {new Date().getFullYear()} FuseBoard. All rights reserved.</p>
        <p className="mt-1">
          <Link href="/marketing" className="hover:text-accent transition-colors">
            Back to Home
          </Link>
        </p>
      </footer>
    </div>
  );
}