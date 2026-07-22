import { useListIntegrations } from '@workspace/api-client-react';
import { motion } from 'framer-motion';
import { Blocks, CheckCircle2, Link as LinkIcon } from 'lucide-react';
import { useState } from 'react';

export default function Integrations() {
  const { data: integrations, isLoading } = useListIntegrations();
  const [filter, setFilter] = useState('all');

  const categories = ['all', 'communication', 'crm', 'productivity', 'database'];

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Integrations</h1>
        <p className="text-muted-foreground mt-1">Connect your agents to the tools your team already uses.</p>
      </div>

      <div className="flex gap-2 border-b border-border/50 pb-4">
        {categories.map(cat => (
          <button 
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
              filter === cat ? 'bg-primary/10 text-primary' : 'hover:bg-secondary text-muted-foreground hover:text-foreground'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-card border border-border/50 rounded-xl h-40 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {integrations?.filter(i => filter === 'all' || i.category === filter).map((integration, i) => (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              key={integration.id}
              className={`bg-card border rounded-xl p-5 transition-colors relative ${integration.connected ? 'border-primary/50 bg-primary/5' : 'border-border/50 hover:border-primary/30'}`}
            >
              {integration.connected && (
                <div className="absolute top-4 right-4 text-primary flex items-center gap-1 text-xs font-bold uppercase tracking-wider">
                  <CheckCircle2 className="h-3 w-3" /> Connected
                </div>
              )}
              <div className="h-12 w-12 rounded-xl bg-secondary mb-4 p-2 flex items-center justify-center">
                {/* Fallback to icon if no URL, normally would use an img tag here */}
                {integration.iconUrl ? (
                  <img src={integration.iconUrl} alt={integration.name} className="w-full h-full object-contain" />
                ) : (
                  <Blocks className="h-6 w-6 text-muted-foreground" />
                )}
              </div>
              <h3 className="font-bold text-lg mb-1">{integration.name}</h3>
              <p className="text-xs text-muted-foreground mb-6 line-clamp-2">{integration.description}</p>
              
              <button 
                className={`w-full py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2 ${
                  integration.connected 
                    ? 'bg-secondary hover:bg-secondary/80 text-foreground' 
                    : 'bg-primary hover:bg-primary/90 text-white'
                }`}
              >
                {integration.connected ? 'Configure' : <><LinkIcon className="h-4 w-4" /> Connect</>}
              </button>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}