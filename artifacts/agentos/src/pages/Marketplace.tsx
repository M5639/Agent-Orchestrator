import { useListMarketplaceAgents } from '@workspace/api-client-react';
import { motion } from 'framer-motion';
import { Star, Download, Search, Tag, Filter } from 'lucide-react';
import { useState } from 'react';

export default function Marketplace() {
  const { data: agents, isLoading } = useListMarketplaceAgents();
  const [category, setCategory] = useState('All');

  const categories = ['All', 'Sales', 'Support', 'HR', 'Finance', 'Marketing', 'Development'];

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      <div className="bg-gradient-to-br from-primary/20 via-background to-background border border-border/50 rounded-3xl p-8 md:p-12 relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Agent Marketplace</h1>
          <p className="text-lg text-muted-foreground mb-8">Discover and deploy pre-trained AI agents built by the community and experts. Ready to work in one click.</p>
          
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search for agents..." 
              className="w-full bg-background border border-border/50 rounded-full pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 shadow-lg"
            />
          </div>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
        {categories.map(cat => (
          <button 
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              category === cat ? 'bg-foreground text-background' : 'bg-secondary hover:bg-secondary/80 text-foreground'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-card border border-border/50 rounded-2xl h-64 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {agents?.map((agent, i) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              key={agent.id}
              className="bg-card border border-border/50 rounded-2xl p-5 hover:border-primary/50 transition-colors flex flex-col h-full group"
            >
              <div className="flex items-start justify-between mb-4">
                <div 
                  className="h-14 w-14 rounded-2xl flex items-center justify-center text-2xl shadow-inner text-white font-bold"
                  style={{ background: agent.avatarColor || 'linear-gradient(135deg, #7C3AED, #06B6D4)' }}
                >
                  {agent.name.charAt(0)}
                </div>
                <div className="flex items-center gap-1 bg-secondary/80 px-2 py-1 rounded text-xs font-medium text-yellow-500">
                  <Star className="h-3 w-3 fill-yellow-500" /> {agent.rating}
                </div>
              </div>
              
              <h3 className="font-bold text-lg leading-tight mb-1 group-hover:text-primary transition-colors">{agent.name}</h3>
              <p className="text-xs text-muted-foreground mb-4">by {agent.author}</p>
              
              <p className="text-sm text-muted-foreground line-clamp-3 mb-6 flex-1">
                {agent.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {agent.tags?.slice(0, 2).map((tag, j) => (
                  <span key={j} className="text-[10px] uppercase tracking-wider font-semibold px-2 py-1 rounded-md bg-secondary text-muted-foreground flex items-center gap-1">
                    <Tag className="h-2 w-2" /> {tag}
                  </span>
                ))}
              </div>
              
              <div className="flex items-center justify-between mt-auto border-t border-border/50 pt-4">
                <div className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
                  <Download className="h-3 w-3" /> {agent.installs.toLocaleString()}
                </div>
                <button className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  {agent.price > 0 ? `$${agent.price}` : 'Free Install'}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}