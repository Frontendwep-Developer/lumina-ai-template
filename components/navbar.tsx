'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glassmorphism">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">L</span>
            </div>
            <span className="text-foreground font-bold text-xl">Lumina</span>
          </div>

          <div className="hidden md:flex gap-8 items-center">
            <Link href="#features" className="text-foreground hover:text-primary transition-smooth">
              Features
            </Link>
            <Link href="#pricing" className="text-foreground hover:text-primary transition-smooth">
              Pricing
            </Link>
            <Link href="#testimonials" className="text-foreground hover:text-primary transition-smooth">
              Testimonials
            </Link>
            <Button 
              className="bg-primary hover:bg-primary/90 text-primary-foreground transition-smooth"
              asChild
            >
              <Link href="#get-started">Get Started</Link>
            </Button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-foreground"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-3">
            <Link href="#features" className="block text-foreground hover:text-primary transition-smooth">
              Features
            </Link>
            <Link href="#pricing" className="block text-foreground hover:text-primary transition-smooth">
              Pricing
            </Link>
            <Link href="#testimonials" className="block text-foreground hover:text-primary transition-smooth">
              Testimonials
            </Link>
            <Button 
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground transition-smooth"
              asChild
            >
              <Link href="#get-started">Get Started</Link>
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}
