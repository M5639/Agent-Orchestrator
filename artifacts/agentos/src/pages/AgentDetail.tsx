import { useState, useRef, useEffect } from 'react';
import { useGetAgent, useUpdateAgent } from '@workspace/api-client-react';
import { useParams, Link } from 'wouter';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ChevronLeft, Save, Bot, MessageSquare, Database, Settings as SettingsIcon, Workflow as WorkflowIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

// Placeholders for sub-components
import AgentWorkflow from './agent-tabs/AgentWorkflow';
import AgentKnowledge from './agent-tabs/AgentKnowledge';
import AgentConversations from './agent-tabs/AgentConversations';
import AgentSettings from './agent-tabs/AgentSettings';

export default function AgentDetail({ defaultTab = "overview" }: { defaultTab?: string }) {
  const { agentId } = useParams();
  const { data: agent, isLoading } = useGetAgent(agentId as string, { query: { enabled: !!agentId } });
  
  if (isLoading) {
    return <div className="p-8 animate-pulse">Loading agent...</div>;
  }
  
  if (!agent) {
    return <div className="p-8">Agent not found</div>;
  }

  return (
    <div className="h-full flex flex-col -m-6 md:-m-8">
      {/* Header */}
      <div className="shrink-0 border-b border-border/50 bg-card/30 backdrop-blur-md p-6 md:px-8 flex items-center justify-between sticky top-0 z-20">
        <div className="flex items-center gap-4">
          <Link href="/agents" className="h-8 w-8 rounded-md hover:bg-secondary/80 flex items-center justify-center transition-colors text-muted-foreground hover:text-foreground">
            <ChevronLeft className="h-5 w-5" />
          </Link>
          <div 
            className="h-10 w-10 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-inner"
            style={{ background: agent.avatarColor || 'linear-gradient(135deg, #7C3AED, #06B6D4)' }}
          >
            {agent.name.charAt(0)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold leading-none">{agent.name}</h1>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full uppercase tracking-wider font-bold leading-none ${
                agent.status === 'active' ? 'bg-green-500/20 text-green-500' :
                agent.status === 'draft' ? 'bg-yellow-500/20 text-yellow-500' :
                'bg-red-500/20 text-red-500'
              }`}>
                {agent.status}
              </span>
            </div>
            <p className="text-sm text-muted-foreground mt-1 leading-none">{agent.model}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="text-sm font-medium px-4 py-2 rounded-lg border border-border/50 hover:bg-secondary transition-colors">
            Test Agent
          </button>
          <button className="text-sm font-medium px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 text-white transition-colors flex items-center gap-2">
            <Save className="h-4 w-4" /> Deploy
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden relative">
        <Tabs defaultValue={defaultTab} className="h-full flex flex-col w-full">
          <div className="shrink-0 border-b border-border/50 bg-background/80 backdrop-blur px-6 md:px-8">
            <TabsList className="h-14 bg-transparent border-0 p-0 flex gap-6 w-full justify-start overflow-x-auto no-scrollbar">
              <TabsTrigger value="overview" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 h-14 font-medium text-muted-foreground data-[state=active]:text-foreground transition-none gap-2">
                <Bot className="h-4 w-4" /> Overview
              </TabsTrigger>
              <TabsTrigger value="workflow" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 h-14 font-medium text-muted-foreground data-[state=active]:text-foreground transition-none gap-2">
                <WorkflowIcon className="h-4 w-4" /> Workflow Canvas
              </TabsTrigger>
              <TabsTrigger value="knowledge" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 h-14 font-medium text-muted-foreground data-[state=active]:text-foreground transition-none gap-2">
                <Database className="h-4 w-4" /> Knowledge Base
              </TabsTrigger>
              <TabsTrigger value="conversations" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 h-14 font-medium text-muted-foreground data-[state=active]:text-foreground transition-none gap-2">
                <MessageSquare className="h-4 w-4" /> Conversations
              </TabsTrigger>
              <TabsTrigger value="settings" className="data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none px-0 h-14 font-medium text-muted-foreground data-[state=active]:text-foreground transition-none gap-2">
                <SettingsIcon className="h-4 w-4" /> Settings
              </TabsTrigger>
            </TabsList>
          </div>
          
          <div className="flex-1 overflow-y-auto">
            <TabsContent value="overview" className="m-0 h-full p-6 md:p-8">
              <AgentOverview agent={agent} />
            </TabsContent>
            <TabsContent value="workflow" className="m-0 h-full">
              <AgentWorkflow agentId={agent.id} />
            </TabsContent>
            <TabsContent value="knowledge" className="m-0 h-full p-6 md:p-8">
              <AgentKnowledge agentId={agent.id} />
            </TabsContent>
            <TabsContent value="conversations" className="m-0 h-full p-6 md:p-8">
              <AgentConversations agentId={agent.id} />
            </TabsContent>
            <TabsContent value="settings" className="m-0 h-full p-6 md:p-8">
              <AgentSettings agent={agent} />
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  );
}

function AgentOverview({ agent }: { agent: any }) {
  const updateMutation = useUpdateAgent();
  const { toast } = useToast();
  
  const [description, setDescription] = useState(agent.description);
  const [systemPrompt, setSystemPrompt] = useState(agent.systemPrompt);
  const lastSaved = useRef({ description: agent.description, systemPrompt: agent.systemPrompt });

  // Extremely basic autosave simulation without debounce loops
  const handleSave = () => {
    if (description === lastSaved.current.description && systemPrompt === lastSaved.current.systemPrompt) return;
    
    updateMutation.mutate({
      agentId: agent.id,
      data: { description, systemPrompt }
    }, {
      onSuccess: () => {
        lastSaved.current = { description, systemPrompt };
        toast({ title: "Saved changes automatically." });
      }
    });
  };

  return (
    <div className="max-w-4xl space-y-8 pb-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <div className="bg-card border border-border/50 rounded-xl p-6">
            <h3 className="font-semibold mb-4 text-lg">System Prompt</h3>
            <textarea 
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
              onBlur={handleSave}
              className="w-full h-64 bg-secondary/30 border border-border/50 rounded-lg p-4 font-mono text-sm leading-relaxed resize-y focus:outline-none focus:ring-1 focus:ring-primary/50 text-foreground/90"
            />
            <p className="text-xs text-muted-foreground mt-2">Changes are saved automatically.</p>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-card border border-border/50 rounded-xl p-6">
              <h3 className="font-semibold mb-3">Description</h3>
              <textarea 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                onBlur={handleSave}
                className="w-full bg-secondary/30 border border-border/50 rounded-lg p-3 text-sm resize-none h-24 focus:outline-none focus:ring-1 focus:ring-primary/50"
              />
            </div>
            <div className="bg-card border border-border/50 rounded-xl p-6">
              <h3 className="font-semibold mb-3">Model Engine</h3>
              <div className="bg-secondary/30 border border-border/50 rounded-lg p-3 flex items-center justify-between">
                <span className="text-sm font-medium">{agent.model}</span>
                <span className="text-xs text-muted-foreground px-2 py-1 bg-secondary rounded">Default</span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-card border border-border/50 rounded-xl p-6">
            <h3 className="font-semibold mb-4">Quick Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-border/50">
                <span className="text-muted-foreground text-sm">Conversations</span>
                <span className="font-semibold">{agent.totalConversations || 0}</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-border/50">
                <span className="text-muted-foreground text-sm">Total Messages</span>
                <span className="font-semibold">{agent.totalMessages || 0}</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-border/50">
                <span className="text-muted-foreground text-sm">Success Rate</span>
                <span className="font-semibold">{(agent.successRate || 0) * 100}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground text-sm">Avg Latency</span>
                <span className="font-semibold">{agent.avgResponseMs || 0}ms</span>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border/50 rounded-xl p-6">
            <h3 className="font-semibold mb-4">Goals</h3>
            <ul className="space-y-2">
              {agent.goals?.map((goal: string, i: number) => (
                <li key={i} className="text-sm flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                  <span className="text-muted-foreground">{goal}</span>
                </li>
              ))}
              {(!agent.goals || agent.goals.length === 0) && (
                <li className="text-sm text-muted-foreground italic">No goals defined</li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}