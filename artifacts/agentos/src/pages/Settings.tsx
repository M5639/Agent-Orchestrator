import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { User, CreditCard, Key, Users } from 'lucide-react';

export default function Settings() {
  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-12">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your account, billing, and team preferences.</p>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="bg-secondary/50 border border-border/50 rounded-lg p-1 h-auto mb-8">
          <TabsTrigger value="profile" className="rounded-md py-2 px-4 data-[state=active]:bg-background data-[state=active]:shadow-sm flex gap-2"><User className="h-4 w-4" /> Profile</TabsTrigger>
          <TabsTrigger value="billing" className="rounded-md py-2 px-4 data-[state=active]:bg-background data-[state=active]:shadow-sm flex gap-2"><CreditCard className="h-4 w-4" /> Billing</TabsTrigger>
          <TabsTrigger value="api" className="rounded-md py-2 px-4 data-[state=active]:bg-background data-[state=active]:shadow-sm flex gap-2"><Key className="h-4 w-4" /> API Keys</TabsTrigger>
          <TabsTrigger value="team" className="rounded-md py-2 px-4 data-[state=active]:bg-background data-[state=active]:shadow-sm flex gap-2"><Users className="h-4 w-4" /> Team</TabsTrigger>
        </TabsList>
        
        <TabsContent value="profile" className="space-y-6 m-0">
          <div className="bg-card border border-border/50 rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-6">Profile Information</h3>
            <div className="space-y-4 max-w-md">
              <div className="space-y-2">
                <label className="text-sm font-medium">Full Name</label>
                <input type="text" defaultValue="John Doe" className="w-full bg-background border border-border/50 rounded-lg px-3 py-2 focus:ring-1 focus:ring-primary/50 outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <input type="email" defaultValue="john@company.com" disabled className="w-full bg-secondary/50 border border-border/50 rounded-lg px-3 py-2 opacity-70 cursor-not-allowed" />
              </div>
              <button className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-medium transition-colors mt-4">
                Save Changes
              </button>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="billing" className="space-y-6 m-0">
           <div className="bg-card border border-border/50 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold">Current Plan</h3>
                <p className="text-sm text-muted-foreground">You are currently on the Pro plan.</p>
              </div>
              <div className="px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-sm font-bold tracking-wide uppercase">
                Pro
              </div>
            </div>
            
            <div className="bg-secondary/30 border border-border/50 rounded-lg p-4 mb-6">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Token Usage this month</span>
                <span className="font-medium">1.2M / 2M</span>
              </div>
              <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full w-[60%]" />
              </div>
            </div>

            <button className="bg-secondary hover:bg-secondary/80 px-4 py-2 rounded-lg font-medium transition-colors text-sm">
              Manage Subscription in Stripe
            </button>
          </div>
        </TabsContent>

        <TabsContent value="api" className="space-y-6 m-0">
          <div className="bg-card border border-border/50 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-semibold">Global API Keys</h3>
                <p className="text-sm text-muted-foreground">Keys to access the AgentOS management API.</p>
              </div>
              <button className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                Generate New Key
              </button>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 border border-border/50 rounded-lg bg-background">
                <div>
                  <p className="font-medium text-sm">Production Key</p>
                  <p className="text-xs text-muted-foreground font-mono mt-1">aos_live_********************</p>
                </div>
                <div className="flex gap-2">
                  <button className="text-sm px-3 py-1 bg-secondary rounded hover:bg-secondary/80">Copy</button>
                  <button className="text-sm px-3 py-1 text-destructive hover:bg-destructive/10 rounded">Revoke</button>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}