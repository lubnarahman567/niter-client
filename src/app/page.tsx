

import Link from 'next/link';
import {
  Leaf,
  Search,
  Users,
  Briefcase,
  Rocket,
  Lock,
  ArrowRight,
  CheckCircle,
  Heart,
} from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-canvas-white">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-4 border-b border-hairline sticky top-0 bg-canvas-white z-50">
        <div className="text-2xl font-bold text-brand-teal-deep flex items-center gap-2">
          <Leaf className="text-brand-green" size={28} />
          NITER Alumni Connect
        </div>
        <div className="flex gap-4 items-center">
          <Link
            href="/login"
            className="text-ink font-medium hover:text-brand-green transition-colors"
          >
            Sign In
          </Link>
          <Link href="/register" className="btn-primary px-6 py-2 flex items-center gap-2">
            Join Now <Rocket size={18} />
          </Link>
        </div>
      </nav>

      {/* Hero Section (MongoDB Style) */}
      <section className="hero-band mx-4 mt-4 text-center flex flex-col items-center justify-center">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
          One Network. <br />
          <span className="text-brand-green">Unlimited Career Potential.</span>
        </h1>
        <p className="text-lg md:text-xl text-on-dark-muted max-w-2xl mb-10">
          Connect with verified NITER graduates, find world-class mentors, and
          unlock exclusive job opportunities in the textile & tech industry.
        </p>
        <div className="flex flex-col md:flex-row gap-4">
          <Link href="/register" className="btn-on-dark text-lg px-10 py-4 flex items-center gap-2">
            Get Started <Rocket size={20} />
          </Link>
          <Link
            href="/login"
            className="btn-secondary-on-dark text-lg px-10 py-4 border border-white text-white hover:bg-white hover:text-brand-teal-deep transition-all flex items-center gap-2"
          >
            <Lock size={20} />
            Alumni Login
          </Link>
        </div>

        {/* Mockup Terminal */}
        <div className="mt-16 w-full max-w-4xl bg-canvas-dark rounded-xl border border-hairline-dark shadow-2xl overflow-hidden hidden md:block">
          <div className="bg-hairline-dark px-4 py-2 flex gap-2 items-center">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="text-xs text-ink-steel ml-4 font-mono">
              alumni-connect -- search "Top Mentors in Merchandising"
            </span>
          </div>
          <div className="p-6 font-mono text-sm text-brand-green">
            <p className="mb-2">{'> Searching for verified NITER Alumni...'}</p>
            <p className="mb-2 text-white">{'> Found 128 Experts in Merchandising'}</p>
            <p className="mb-2 text-white">{'> Top Match: Md. Rakibul Hasan (Sourcing Manager at Walmart)'}</p>
            <p className="mb-2 text-white">{'> Match Score: 98%'} <CheckCircle size={16} className="inline" /></p>
            <p className="animate-pulse">_</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-ink mb-4">
            Why Join NITER Alumni Connect?
          </h2>
          <p className="text-ink-slate text-lg">
            Everything you need to transition from Campus to Corporate.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card-mongodb text-center">
            <div className="w-12 h-12 mx-auto mb-4 bg-brand-green/10 rounded-full flex items-center justify-center">
              <Search className="text-brand-teal-deep" size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">Verified Directory</h3>
            <p className="text-ink-slate">
              Browse through thousands of verified alumni working in top global
              companies.
            </p>
          </div>
          <div className="card-mongodb text-center">
            <div className="w-12 h-12 mx-auto mb-4 bg-brand-green/10 rounded-full flex items-center justify-center">
              <Users className="text-brand-teal-deep" size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">1-on-1 Mentorship</h3>
            <p className="text-ink-slate">
              Request direct mentorship and get personalized guidance for your
              career path.
            </p>
          </div>
          <div className="card-mongodb text-center">
            <div className="w-12 h-12 mx-auto mb-4 bg-brand-green/10 rounded-full flex items-center justify-center">
              <Briefcase className="text-brand-teal-deep" size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">Job Board</h3>
            <p className="text-ink-slate">
              Get access to exclusive job and internship referrals posted by
              your own seniors.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-brand-teal-deep py-20 px-8 text-center text-white rounded-t-[3rem]">
        <h2 className="text-4xl font-bold mb-6">Ready to bridge the gap?</h2>
        <p className="text-on-dark-muted mb-10 max-w-xl mx-auto">
          Whether you are a student looking for guidance or an alumnus wanting
          to give back, this is the place to be.
        </p>
        <Link href="/register" className="btn-on-dark text-xl px-12 py-4 flex items-center gap-2 mx-auto max-w-fit">
          Join the Community Now <ArrowRight size={20} />
        </Link>
        <footer className="mt-20 pt-10 border-t border-hairline-dark text-on-dark-muted text-sm">
          © {new Date().getFullYear()} NITER Alumni Connect. Built with <Heart className="inline text-brand-green" fill="currentColor" size={16} /> for NITERians.
        </footer>
      </section>
    </div>
  );
}