import Header from '@/components/layout/Header';  // Changed from { Header }
import Footer from '@/components/layout/Footer';  // Changed from { Footer }

export default function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen flex flex-col bg-primary">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}