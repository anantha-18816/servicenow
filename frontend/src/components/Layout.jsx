import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout({ children, hideFooter = false }) {
  return (
    <div className="min-h-screen flex flex-col bg-hero-mesh text-ink-900 overflow-x-hidden">
      <Navbar />
      <main className="flex-1 pt-24">{children}</main>
      {!hideFooter && <Footer />}
    </div>
  );
}
