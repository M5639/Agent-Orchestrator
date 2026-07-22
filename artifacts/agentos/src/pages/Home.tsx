import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Cpu, ArrowRight, Bot, Zap, Globe, Shield, Code, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </>
  );
}

function Navbar() {
  return (
    <nav className="border-b border-border/40 bg-background/60 backdrop-blur-xl fixed top-0 w-full z-50">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">
            <Cpu className="h-5 w-5" />
          </div>
          <span className="font-bold text-xl tracking-tight">AgentOS</span>
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <a href="#features" className="hover:text-foreground transition-colors">Features</a>
          <a href="#solutions" className="hover:text-foreground transition-colors">Solutions</a>
          <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Sign In
          </Link>
          <Link href="/login" className="text-sm font-medium bg-white text-black hover:bg-white/90 px-4 py-2 rounded-full transition-all">
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section className="pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
      <div className="container mx-auto text-center max-w-4xl relative">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/50 border border-border/50 text-sm font-medium mb-8"
        >
          <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
          AgentOS 2.0 is now live
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.1]"
        >
          Build your AI employee in <span className="text-gradient">60 seconds</span>.
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
        >
          Stop writing prompts. Start building autonomous agents that execute workflows, answer tickets, and close deals while you sleep.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/login" className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-full font-medium text-lg transition-all shadow-[0_0_40px_8px_rgba(124,58,237,0.3)] hover:shadow-[0_0_60px_12px_rgba(124,58,237,0.4)] hover:-translate-y-1">
            Start Building Free
            <ArrowRight className="h-5 w-5" />
          </Link>
          <button className="flex items-center gap-2 bg-secondary/50 hover:bg-secondary border border-border/50 px-8 py-4 rounded-full font-medium text-lg transition-all">
            View Templates
          </button>
        </motion.div>
      </div>
      
      {/* Abstract dashboard preview */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="mt-20 mx-auto max-w-5xl h-[400px] md:h-[600px] rounded-2xl border border-white/10 bg-glass overflow-hidden relative"
      >
        <div className="absolute top-0 w-full h-12 border-b border-white/5 flex items-center px-4 gap-2">
          <div className="flex gap-1.5">
            <div className="h-3 w-3 rounded-full bg-red-500/80" />
            <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
            <div className="h-3 w-3 rounded-full bg-green-500/80" />
          </div>
          <div className="ml-4 h-6 w-64 bg-black/20 rounded-md border border-white/5" />
        </div>
        <div className="mt-12 flex h-[calc(100%-3rem)]">
          <div className="w-48 border-r border-white/5 p-4 flex flex-col gap-2">
            <div className="h-8 w-full bg-primary/20 rounded-md border border-primary/30" />
            <div className="h-8 w-full bg-white/5 rounded-md" />
            <div className="h-8 w-full bg-white/5 rounded-md" />
          </div>
          <div className="flex-1 p-6 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px]">
              {/* Fake visual nodes */}
              <div className="absolute top-10 left-10 w-32 h-16 bg-card border border-primary/50 rounded-lg shadow-lg flex items-center justify-center p-3 gap-2">
                <div className="h-6 w-6 rounded bg-primary/20 flex items-center justify-center"><Bot className="h-3 w-3 text-primary" /></div>
                <div className="flex-1 h-2 bg-white/20 rounded" />
              </div>
              <div className="absolute top-32 left-48 w-32 h-16 bg-card border border-white/10 rounded-lg shadow-lg flex items-center justify-center p-3 gap-2">
                <div className="h-6 w-6 rounded bg-accent/20 flex items-center justify-center"><Zap className="h-3 w-3 text-accent" /></div>
                <div className="flex-1 h-2 bg-white/20 rounded" />
              </div>
              <div className="absolute top-10 right-20 w-32 h-16 bg-card border border-white/10 rounded-lg shadow-lg flex items-center justify-center p-3 gap-2">
                <div className="h-6 w-6 rounded bg-blue-500/20 flex items-center justify-center"><Globe className="h-3 w-3 text-blue-400" /></div>
                <div className="flex-1 h-2 bg-white/20 rounded" />
              </div>
              
              {/* Fake SVG lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: -1 }}>
                <path d="M 168 70 C 200 70, 200 156, 230 156" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
                <path d="M 320 156 C 360 156, 360 70, 420 70" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

const features = [
  {
    icon: Code,
    title: "No-Code Workflow Builder",
    description: "Drag and drop intelligence. Connect LLMs, APIs, databases, and logic gates on a visual canvas."
  },
  {
    icon: Globe,
    title: "Instant Integration",
    description: "Connect to Slack, Discord, Zendesk, Salesforce, and 50+ other tools with zero configuration."
  },
  {
    icon: Shield,
    title: "Enterprise Grade Security",
    description: "SOC2 compliant, end-to-end encryption, and dedicated VPCs for your sensitive business data."
  }
];

function FeaturesSection() {
  return (
    <section id="features" className="py-24 px-6 bg-secondary/20 border-y border-border/50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Unfair advantages, <br/>shipped as standard.</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Everything you need to deploy production-ready AI agents in minutes, not months.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card border border-border/50 rounded-2xl p-8 hover:border-primary/50 transition-colors group"
            >
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{f.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="py-24 px-6">
      <div className="container mx-auto max-w-4xl text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">Trusted by forward-thinking teams</h2>
        <div className="grid md:grid-cols-2 gap-6 text-left">
          <div className="bg-glass p-8 rounded-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-[50px]" />
            <div className="flex items-center gap-4 mb-6">
              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-pink-500 to-orange-400 flex items-center justify-center font-bold text-white">SK</div>
              <div>
                <p className="font-semibold">Sarah K.</p>
                <p className="text-sm text-muted-foreground">VP Support, TechFlow</p>
              </div>
            </div>
            <p className="text-lg italic text-foreground/90">"We deployed a Tier 1 support agent in 45 minutes. It handles 60% of our incoming tickets perfectly. It feels like magic."</p>
          </div>
          <div className="bg-glass p-8 rounded-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-[50px]" />
            <div className="flex items-center gap-4 mb-6">
              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-400 flex items-center justify-center font-bold text-white">MR</div>
              <div>
                <p className="font-semibold">Marcus R.</p>
                <p className="text-sm text-muted-foreground">Founder, ScaleUp</p>
              </div>
            </div>
            <p className="text-lg italic text-foreground/90">"The visual builder is incredible. I'm not a developer, but I built a lead qualification agent that integrates with our CRM and Slack."</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/50 bg-background pt-16 pb-8 px-6">
      <div className="container mx-auto max-w-6xl flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded bg-primary flex items-center justify-center text-white">
            <Cpu className="h-3 w-3" />
          </div>
          <span className="font-bold tracking-tight">AgentOS</span>
        </div>
        <p className="text-sm text-muted-foreground">© 2024 AgentOS Inc. All rights reserved.</p>
      </div>
    </footer>
  );
}