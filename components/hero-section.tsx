'use client';

import { Button } from '@/components/ui/button';
import { Play } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-20">
      <div className="text-center max-w-4xl mx-auto">
        <div className="inline-block px-4 py-2 bg-primary/10 rounded-full border border-primary/20 mb-6">
          <p className="text-primary text-sm font-medium">✨ Welcome to Lumina AI</p>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
          <span className="gradient-text">AI-Powered Project</span>
          {' '}
          <span className="gradient-text">Management</span>
          {' '}
          <span className="text-foreground">for Modern Teams</span>
        </h1>

        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
          Transform your team&apos;s productivity with intelligent scheduling, real-time analytics, and AI-powered insights that adapt to your workflow.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground transition-smooth text-base px-8"
            asChild
          >
            <Link href="#get-started">Start Free Trial</Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-muted-foreground/30 hover:bg-muted/50 text-foreground transition-smooth text-base px-8 flex items-center gap-2"
          >
            <Play size={18} />
            Watch Demo
          </Button>
        </div>

        <div className="relative w-full max-w-4xl mx-auto">
          {/* Dashboard Screenshot with Glow */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/30 to-purple-600/30 rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-smooth"></div>
            <div className="relative bg-card border border-muted rounded-xl overflow-hidden shadow-2xl">
              <Image
                src="/dashboard-preview.jpg"
                alt="Lumina AI Dashboard Preview"
                width={1200}
                height={675}
                className="w-full h-auto"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
