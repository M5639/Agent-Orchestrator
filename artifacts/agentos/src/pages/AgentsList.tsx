import { useListAgents } from '@workspace/api-client-react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Plus, Search, Filter, MoreHorizontal, Bot, MessageSquare, Clock, Zap } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export default function AgentsList() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  
  const { data: agents, isLoading } = useListAgents();

  const filteredAgents = agents?.filter(agent => {
    const matchesSearch = agent.name.toLowerCase().includes(search.toLowerCase()) || 
                          agent.description.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || agent.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto h-full flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Agents</h1>
          <p className="text-muted-foreground mt-1">Manage and monitor your deployed AI agents.</p>
        </div>
        <Link href="/agents/new" className="flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-medium transition-colors">
          <Plus className="h-4 w-4" />
          Create Agent
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 shrink-0">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search agents..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-card border border-border/50 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-muted-foreground"
          />
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-card border border-border/50 rounded-lg pl-10 pr-8 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 appearance-none transition-all cursor-pointer"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="draft">Draft</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-8">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-card border border-border/50 rounded-xl h-48 animate-pulse" />
            ))}
          </div>
        ) : filteredAgents?.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-center border border-dashed border-border/50 rounded-2xl bg-secondary/20">
            <Bot className="h-12 w-12 text-muted-foreground mb-4 opacity-50" />
            <h3 className="text-lg font-medium mb-2">No agents found</h3>
            <p className="text-muted-foreground text-sm max-w-sm mb-6">
              {search || statusFilter !== 'all' 
                ? "Try adjusting your search filters to find what you're looking for."
                : "You haven't created any agents yet. Get started by building your first one."}
            </p>
            {(!search && statusFilter === 'all') && (
              <Link href="/agents/new" className="inline-flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors hover:bg-primary/90">
                <Plus className="h-4 w-4" /> Build an Agent
              </Link>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredAgents?.map((agent, i) => (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2, delay: i * 0.05 }}
                key={agent.id}
              >
                <Link href={`/agents/${agent.id}`} className="block h-full">
                  <div className="bg-card border border-border/50 hover:border-primary/50 rounded-xl p-5 transition-all group hover:bg-secondary/20 h-full flex flex-col relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full translate-x-1/2 -translate-y-1/2 pointer-events-none group-hover:bg-primary/10 transition-colors" />
                    
                    <div className="flex items-start justify-between mb-4 relative z-10">
                      <div className="flex items-center gap-3">
                        <div 
                          className="h-12 w-12 rounded-xl flex items-center justify-center text-xl shadow-inner text-white font-bold"
                          style={{ background: agent.avatarColor || 'linear-gradient(135deg, #7C3AED, #06B6D4)' }}
                        >
                          {agent.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors">{agent.name}</h3>
                          <p className="text-xs text-muted-foreground">{agent.model}</p>
                        </div>
                      </div>
                      <button className="text-muted-foreground hover:text-foreground p-1 rounded-md hover:bg-secondary/50 transition-colors" onClick={(e) => e.preventDefault()}>
                        <MoreHorizontal className="h-5 w-5" />
                      </button>
                    </div>

                    <p className="text-sm text-muted-foreground mb-6 line-clamp-2 flex-1 relative z-10">
                      {agent.description}
                    </p>

                    <div className="grid grid-cols-2 gap-2 mb-4 relative z-10">
                      <div className="bg-secondary/50 rounded-lg p-2.5">
                        <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1.5"><MessageSquare className="h-3 w-3" /> Convos</p>
                        <p className="font-semibold text-sm">{agent.totalConversations || 0}</p>
                      </div>
                      <div className="bg-secondary/50 rounded-lg p-2.5">
                        <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1.5"><Zap className="h-3 w-3" /> Success</p>
                        <p className="font-semibold text-sm">{(agent.successRate || 0) * 100}%</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50 relative z-10">
                      <span className={`text-[10px] px-2 py-1 rounded-full uppercase tracking-wider font-bold ${
                        agent.status === 'active' ? 'bg-green-500/10 text-green-500 border border-green-500/20' :
                        agent.status === 'draft' ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20' :
                        'bg-red-500/10 text-red-500 border border-red-500/20'
                      }`}>
                        {agent.status}
                      </span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {formatDistanceToNow(new Date(agent.updatedAt), { addSuffix: true })}
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}