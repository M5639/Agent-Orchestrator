import { Shield, Trash2, Key } from 'lucide-react';

export default function AgentSettings({ agent }: { agent: any }) {
  return (
    <div className="max-w-3xl space-y-8 pb-12">
      <div>
        <h2 className="text-xl font-bold mb-1">General Settings</h2>
        <p className="text-muted-foreground text-sm mb-6">Manage your agent's identity and basic configuration.</p>
        
        <div className="bg-card border border-border/50 rounded-xl p-6 space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Agent Name</label>
            <input type="text" defaultValue={agent.name} className="w-full max-w-md bg-background border border-border/50 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary/50 outline-none" />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Avatar Color</label>
            <div className="flex gap-3">
              {['#7C3AED', '#06B6D4', '#EF4444', '#10B981', '#F59E0B', '#3B82F6'].map(color => (
                <div 
                  key={color} 
                  className={`h-8 w-8 rounded-full cursor-pointer border-2 ${color === '#7C3AED' ? 'border-foreground' : 'border-transparent'}`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-1">API & Security</h2>
        <p className="text-muted-foreground text-sm mb-6">Configure how external systems interact with this agent.</p>
        
        <div className="bg-card border border-border/50 rounded-xl p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium flex items-center gap-2"><Key className="h-4 w-4" /> Agent API Key</h4>
              <p className="text-sm text-muted-foreground mt-1">Use this key to authenticate requests to this specific agent.</p>
            </div>
            <button className="bg-secondary hover:bg-secondary/80 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
              Roll Key
            </button>
          </div>
          <div className="bg-background border border-border/50 p-3 rounded-lg flex items-center justify-between font-mono text-sm text-muted-foreground">
            <span>aos_sk_live_8f92j******************</span>
            <button className="text-primary hover:underline">Copy</button>
          </div>
          
          <div className="pt-6 border-t border-border/50">
             <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium flex items-center gap-2"><Shield className="h-4 w-4" /> Require End-User Auth</h4>
                  <p className="text-sm text-muted-foreground mt-1">Only allow requests that include a valid user identifier.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="w-11 h-6 bg-secondary peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
             </div>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-1 text-destructive">Danger Zone</h2>
        <div className="bg-destructive/5 border border-destructive/20 rounded-xl p-6 mt-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h4 className="font-medium text-destructive">Delete Agent</h4>
              <p className="text-sm text-destructive/80 mt-1 max-w-md">This action cannot be undone. All workflows, knowledge base documents, and conversation history will be permanently destroyed.</p>
            </div>
            <button className="bg-destructive hover:bg-destructive/90 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 shrink-0">
              <Trash2 className="h-4 w-4" /> Delete Permanently
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}