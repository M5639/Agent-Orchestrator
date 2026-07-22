import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'wouter';
import { Cpu, Github, Mail, Grid2X2 } from 'lucide-react';
import { SiGoogle } from 'react-icons/si';
import { useToast } from '@/hooks/use-toast';

export default function Login() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubmitting(true);
    
    // Simulate login
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Welcome back!",
        description: "Successfully authenticated.",
      });
      setLocation('/dashboard');
    }, 1000);
  };

  const handleProviderLogin = (provider: string) => {
    toast({
      title: `Connecting to ${provider}...`,
      description: "Redirecting to authentication provider.",
    });
    setTimeout(() => {
      setLocation('/dashboard');
    }, 800);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-6 relative">
      <Link href="/" className="absolute top-8 left-8 flex items-center gap-2 opacity-70 hover:opacity-100 transition-opacity">
        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold">
          <Cpu className="h-5 w-5" />
        </div>
        <span className="font-bold text-xl tracking-tight">AgentOS</span>
      </Link>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md bg-card border border-border/50 rounded-3xl shadow-2xl p-8 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        
        <div className="text-center mb-8 relative z-10">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Welcome Back</h1>
          <p className="text-muted-foreground text-sm">Sign in to command your AI workforce.</p>
        </div>

        <form onSubmit={handleEmailSubmit} className="space-y-4 relative z-10">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-foreground">Email address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input 
                id="email"
                type="email"
                placeholder="name@company.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-secondary/50 border border-border/50 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-muted-foreground"
              />
            </div>
          </div>
          <button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl py-2.5 font-medium transition-all shadow-lg shadow-primary/20 disabled:opacity-70 flex items-center justify-center"
          >
            {isSubmitting ? (
              <div className="h-5 w-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
            ) : (
              "Continue with Email"
            )}
          </button>
        </form>

        <div className="my-8 flex items-center gap-4 relative z-10">
          <div className="h-px flex-1 bg-border/50" />
          <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Or continue with</span>
          <div className="h-px flex-1 bg-border/50" />
        </div>

        <div className="space-y-3 relative z-10">
          <button onClick={() => handleProviderLogin('Google')} className="w-full flex items-center justify-center gap-3 bg-secondary/50 hover:bg-secondary border border-border/50 rounded-xl py-2.5 text-sm font-medium transition-colors">
            <SiGoogle className="h-4 w-4" /> Google
          </button>
          <button onClick={() => handleProviderLogin('GitHub')} className="w-full flex items-center justify-center gap-3 bg-secondary/50 hover:bg-secondary border border-border/50 rounded-xl py-2.5 text-sm font-medium transition-colors">
            <Github className="h-4 w-4" /> GitHub
          </button>
          <button onClick={() => handleProviderLogin('Microsoft')} className="w-full flex items-center justify-center gap-3 bg-secondary/50 hover:bg-secondary border border-border/50 rounded-xl py-2.5 text-sm font-medium transition-colors">
            <Grid2X2 className="h-4 w-4" /> Microsoft
          </button>
        </div>

        <p className="mt-8 text-center text-xs text-muted-foreground relative z-10">
          By signing in, you agree to our <a href="#" className="underline hover:text-foreground">Terms of Service</a> and <a href="#" className="underline hover:text-foreground">Privacy Policy</a>.
        </p>
      </motion.div>
    </div>
  );
}