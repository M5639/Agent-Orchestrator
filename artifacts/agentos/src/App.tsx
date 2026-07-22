import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { ThemeProvider } from '@/lib/theme-provider';
import NotFound from '@/pages/not-found';
import { Route, Switch, Router as WouterRouter } from 'wouter';

import { AppLayout } from '@/components/layout/AppLayout';
import { PublicLayout } from '@/components/layout/PublicLayout';

import Home from '@/pages/Home';
import Login from '@/pages/Login';
import Dashboard from '@/pages/Dashboard';
import AgentsList from '@/pages/AgentsList';
import AgentCreate from '@/pages/AgentCreate';
import AgentDetail from '@/pages/AgentDetail';
import Marketplace from '@/pages/Marketplace';
import Analytics from '@/pages/Analytics';
import Integrations from '@/pages/Integrations';
import Settings from '@/pages/Settings';

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={() => <PublicLayout><Home /></PublicLayout>} />
      <Route path="/login" component={() => <PublicLayout><Login /></PublicLayout>} />
      
      <Route path="/dashboard" component={() => <AppLayout><Dashboard /></AppLayout>} />
      <Route path="/agents" component={() => <AppLayout><AgentsList /></AppLayout>} />
      <Route path="/agents/new" component={() => <AppLayout><AgentCreate /></AppLayout>} />
      <Route path="/agents/:agentId" component={() => <AppLayout><AgentDetail /></AppLayout>} />
      <Route path="/agents/:agentId/workflow" component={() => <AppLayout><AgentDetail defaultTab="workflow" /></AppLayout>} />
      <Route path="/agents/:agentId/knowledge" component={() => <AppLayout><AgentDetail defaultTab="knowledge" /></AppLayout>} />
      
      <Route path="/marketplace" component={() => <AppLayout><Marketplace /></AppLayout>} />
      <Route path="/analytics" component={() => <AppLayout><Analytics /></AppLayout>} />
      <Route path="/integrations" component={() => <AppLayout><Integrations /></AppLayout>} />
      <Route path="/settings" component={() => <AppLayout><Settings /></AppLayout>} />
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="agentos-theme">
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;