import { useState, useEffect } from 'react';
import { useGenerateAgent, useCreateAgent } from '@workspace/api-client-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'wouter';
import { Sparkles, ArrowRight, Bot, Target, FileText, CheckCircle2, ChevronRight, Zap, Cpu } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function AgentCreate() {
  const [prompt, setPrompt] = useState('');
  const [step, setStep] = useState<'prompt' | 'generating' | 'review'>('prompt');
  const [generatedData, setGeneratedData] = useState<any>(null);
  
  const generateMutation = useGenerateAgent();
  const createMutation = useCreateAgent();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    setStep('generating');
    
    generateMutation.mutate(
      { data: { prompt } },
      {
        onSuccess: (data) => {
          setGeneratedData(data);
          // Add a slight delay to let the user see the "done" state of animations
          setTimeout(() => {
            setStep('review');
          }, 1000);
        },
        onError: () => {
          setStep('prompt');
          toast({
            variant: "destructive",
            title: "Generation failed",
            description: "Failed to generate agent. Please try again.",
          });
        }
      }
    );
  };

  const handleCreate = () => {
    if (!generatedData) return;
    
    createMutation.mutate(
      { data: generatedData },
      {
        onSuccess: (agent) => {
          toast({
            title: "Agent created successfully",
            description: "Redirecting to workflow builder...",
          });
          setLocation(`/agents/${agent.id}/workflow`);
        },
        onError: () => {
          toast({
            variant: "destructive",
            title: "Creation failed",
            description: "Failed to save the agent.",
          });
        }
      }
    );
  };

  return (
    <div className="max-w-4xl mx-auto w-full min-h-[calc(100vh-8rem)] flex flex-col justify-center py-10 relative">
      <AnimatePresence mode="wait">
        {step === 'prompt' && (
          <motion.div
            key="prompt"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full text-center"
          >
            <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-2xl mb-8">
              <Sparkles className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Summon your AI employee.</h1>
            <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
              Describe what you want the agent to do. We'll automatically generate its personality, rules, goals, and base system prompt in seconds.
            </p>
            
            <div className="relative max-w-2xl mx-auto text-left group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-2xl blur opacity-25 group-focus-within:opacity-50 transition duration-500"></div>
              <div className="relative bg-card border border-border/50 rounded-xl overflow-hidden shadow-2xl">
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="e.g. A Tier 1 customer support agent for our SaaS platform. It should be polite but concise, ask clarifying questions if needed, and try to search the knowledge base before escalating."
                  className="w-full h-40 bg-transparent p-6 text-foreground resize-none focus:outline-none placeholder:text-muted-foreground/60 text-lg leading-relaxed"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) handleGenerate();
                  }}
                />
                <div className="flex items-center justify-between bg-secondary/30 p-3 px-4 border-t border-border/50">
                  <span className="text-xs text-muted-foreground hidden sm:inline-block">Press <kbd className="font-sans px-1.5 py-0.5 rounded bg-secondary border border-border/50 mx-1">⌘</kbd> + <kbd className="font-sans px-1.5 py-0.5 rounded bg-secondary border border-border/50 mx-1">Enter</kbd> to generate</span>
                  <button 
                    onClick={handleGenerate}
                    disabled={!prompt.trim() || generateMutation.isPending}
                    className="ml-auto flex items-center gap-2 bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:hover:bg-primary text-white px-6 py-2.5 rounded-lg font-medium transition-all shadow-md"
                  >
                    Generate Agent <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
            
            <div className="mt-12 flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
              {["Sales SDR", "HR Onboarding", "Code Reviewer", "Data Analyst"].map(suggestion => (
                <button 
                  key={suggestion}
                  onClick={() => setPrompt(`A ${suggestion.toLowerCase()} agent that `)}
                  className="text-sm px-4 py-2 rounded-full border border-border/50 bg-secondary/20 hover:bg-secondary/80 text-muted-foreground hover:text-foreground transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {step === 'generating' && (
          <motion.div
            key="generating"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-xl mx-auto"
          >
            <GenerationProgress isComplete={generateMutation.isSuccess} />
          </motion.div>
        )}

        {step === 'review' && generatedData && (
          <motion.div
            key="review"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full"
          >
            <div className="flex items-center justify-between mb-8 border-b border-border/50 pb-6">
              <div>
                <h2 className="text-2xl font-bold tracking-tight">Review Generated Agent</h2>
                <p className="text-muted-foreground">You can tweak these settings later.</p>
              </div>
              <div className="flex items-center gap-3">
                <button onClick={() => setStep('prompt')} className="px-4 py-2 rounded-lg font-medium text-muted-foreground hover:text-foreground transition-colors">
                  Start Over
                </button>
                <button 
                  onClick={handleCreate}
                  disabled={createMutation.isPending}
                  className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-lg font-medium transition-colors shadow-md shadow-primary/20"
                >
                  {createMutation.isPending ? "Deploying..." : "Save & Open Canvas"} <Zap className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-1 space-y-6">
                <div className="bg-card border border-border/50 rounded-xl p-6 relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ background: generatedData.avatarColor }} />
                  <div className="relative z-10 flex flex-col items-center text-center">
                    <div 
                      className="h-24 w-24 rounded-2xl flex items-center justify-center text-3xl font-bold text-white shadow-xl mb-4"
                      style={{ background: generatedData.avatarColor || 'linear-gradient(135deg, #7C3AED, #06B6D4)' }}
                    >
                      {generatedData.name.charAt(0)}
                    </div>
                    <h3 className="text-xl font-bold mb-1">{generatedData.name}</h3>
                    <div className="inline-block px-2.5 py-0.5 rounded-md bg-secondary text-xs font-medium text-muted-foreground mb-4">
                      {generatedData.model} • {generatedData.category}
                    </div>
                    <p className="text-sm text-muted-foreground">{generatedData.description}</p>
                  </div>
                </div>

                <div className="bg-card border border-border/50 rounded-xl p-6">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4 flex items-center gap-2"><Target className="h-4 w-4" /> Goals</h4>
                  <ul className="space-y-3">
                    {generatedData.goals?.map((goal: string, i: number) => (
                      <li key={i} className="flex gap-2 text-sm">
                        <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                        <span>{goal}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="md:col-span-2 space-y-6">
                <div className="bg-card border border-border/50 rounded-xl p-6">
                  <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4 flex items-center gap-2"><FileText className="h-4 w-4" /> System Prompt</h4>
                  <div className="bg-secondary/30 border border-border/50 rounded-lg p-4 font-mono text-sm leading-relaxed overflow-y-auto max-h-64 whitespace-pre-wrap text-foreground/80">
                    {generatedData.systemPrompt}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-card border border-border/50 rounded-xl p-6">
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">Personality</h4>
                    <p className="text-sm leading-relaxed">{generatedData.personality}</p>
                  </div>
                  <div className="bg-card border border-border/50 rounded-xl p-6">
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">Key Rules</h4>
                    <ul className="space-y-2 text-sm list-disc pl-4 text-muted-foreground marker:text-primary">
                      {generatedData.rules?.slice(0, 3).map((rule: string, i: number) => (
                        <li key={i}>{rule}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function GenerationProgress({ isComplete }: { isComplete: boolean }) {
  const steps = [
    { label: "Analyzing intent and domain...", icon: Bot },
    { label: "Engineering system prompt...", icon: FileText },
    { label: "Defining goals and constraints...", icon: Target },
    { label: "Selecting optimal model...", icon: Cpu },
  ];
  
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (isComplete) {
      setCurrentStep(steps.length);
      return;
    }
    
    // Simulate step progress
    const timer = setInterval(() => {
      setCurrentStep(prev => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 1200);
    
    return () => clearInterval(timer);
  }, [isComplete]);

  return (
    <div className="bg-card border border-border/50 rounded-2xl p-8 shadow-xl">
      <div className="text-center mb-8">
        <div className="relative w-16 h-16 mx-auto mb-4">
          <div className="absolute inset-0 rounded-full border-t-2 border-primary animate-spin" />
          <div className="absolute inset-2 rounded-full border-b-2 border-accent animate-spin-reverse" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
          <Sparkles className="absolute inset-0 m-auto h-6 w-6 text-primary animate-pulse" />
        </div>
        <h3 className="text-xl font-semibold">Generating Intelligence</h3>
        <p className="text-sm text-muted-foreground mt-1">Please wait while we wire the synapses.</p>
      </div>
      
      <div className="space-y-4">
        {steps.map((step, i) => {
          const isActive = i === currentStep;
          const isDone = i < currentStep || isComplete;
          
          return (
            <div 
              key={i} 
              className={`flex items-center gap-4 p-3 rounded-lg transition-all ${
                isActive ? "bg-primary/10 border border-primary/20" : 
                isDone ? "opacity-70" : "opacity-30"
              }`}
            >
              <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${
                isDone ? "bg-green-500/20 text-green-500" : 
                isActive ? "bg-primary text-white" : "bg-secondary text-muted-foreground"
              }`}>
                {isDone ? <CheckCircle2 className="h-5 w-5" /> : <step.icon className="h-4 w-4" />}
              </div>
              <span className={`font-medium ${isActive ? "text-foreground" : isDone ? "text-muted-foreground" : "text-muted-foreground"}`}>
                {step.label}
              </span>
              {isActive && !isDone && (
                <div className="ml-auto flex gap-1">
                  <div className="h-1.5 w-1.5 bg-primary rounded-full animate-bounce" />
                  <div className="h-1.5 w-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.15s' }} />
                  <div className="h-1.5 w-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.3s' }} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}