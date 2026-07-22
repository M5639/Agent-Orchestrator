import { useGetAnalyticsOverview, useGetRecentActivity, useListAgents } from '@workspace/api-client-react';
import { motion } from 'framer-motion';
import { Bot, MessageSquare, Zap, Clock, Activity, ArrowUpRight, Plus, ServerCrash } from 'lucide-react';
import { Link } from 'wouter';
import { formatDistanceToNow } from 'date-fns';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const { data: analytics, isLoading: analyticsLoading } = useGetAnalyticsOverview();
  const { data: agents, isLoading: agentsLoading } = useListAgents();
  const { data: activities, isLoading: activitiesLoading } = useGetRecentActivity();

  // Mock chart data for visual polish if api isn't full yet
  const chartData = [
    { date: 'Mon', calls: 120 },
    { date: 'Tue', calls: 250 },
    { date: 'Wed', calls: 180 },
    { date: 'Thu', calls: 390 },
    { date: 'Fri', calls: 520 },
    { date: 'Sat', calls: 480 },
    { date: 'Sun', calls: 610 },
  ];

  if (analyticsLoading || agentsLoading) {
    return <DashboardSkeleton />;
  }

  const statCards = [
    { label: "Active Agents", value: analytics?.activeAgents || 0, icon: Bot, trend: "+12%", color: "text-primary" },
    { label: "Total Conversations", value: (analytics?.totalConversations || 0).toLocaleString(), icon: MessageSquare, trend: "+24%", color: "text-blue-400" },
    { label: "Success Rate", value: `${(analytics?.successRate || 0) * 100}%`, icon: Zap, trend: "+2.1%", color: "text-green-400" },
    { label: "Avg Latency", value: `${analytics?.avgResponseMs || 0}ms`, icon: Clock, trend: "-15ms", color: "text-orange-400" },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Overview of your AI operations.</p>
        </div>
        <Link href="/agents/new" className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg font-medium transition-colors w-fit">
          <Plus className="h-4 w-4" />
          Create Agent
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat, i) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.1 }}
            className="bg-card border border-border/50 rounded-2xl p-5 shadow-sm hover:border-border transition-colors group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`h-10 w-10 rounded-xl bg-secondary/50 flex items-center justify-center ${stat.color} group-hover:scale-110 transition-transform`}>
                <stat.icon className="h-5 w-5" />
              </div>
              <span className="text-xs font-medium text-green-500 bg-green-500/10 px-2 py-1 rounded-full">
                {stat.trend}
              </span>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
              <h3 className="text-2xl font-bold mt-1 tracking-tight">{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart Area */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.4 }}
          className="lg:col-span-2 bg-card border border-border/50 rounded-2xl p-6 flex flex-col"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-lg">API Calls & Tokens</h3>
            <select className="bg-secondary/50 border border-border/50 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
            </select>
          </div>
          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCalls" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                  itemStyle={{ color: 'hsl(var(--foreground))' }}
                />
                <Area type="monotone" dataKey="calls" stroke="hsl(var(--primary))" strokeWidth={2} fillOpacity={1} fill="url(#colorCalls)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Activity Timeline */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.5 }}
          className="bg-card border border-border/50 rounded-2xl p-6 flex flex-col h-[400px]"
        >
          <div className="flex items-center gap-2 mb-6 text-muted-foreground border-b border-border/50 pb-4">
            <Activity className="h-5 w-5 text-primary" />
            <h3 className="font-semibold text-lg text-foreground">Live Activity</h3>
          </div>
          <div className="flex-1 overflow-y-auto pr-2 space-y-5">
            {activities && activities.length > 0 ? activities.map((activity, i) => (
              <div key={activity.id || i} className="flex gap-4 relative">
                {i !== activities.length - 1 && (
                  <div className="absolute top-8 left-3.5 w-px h-full bg-border/50" />
                )}
                <div className="h-7 w-7 rounded-full bg-secondary border border-border/50 flex items-center justify-center shrink-0 z-10">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium">{activity.description}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {formatDistanceToNow(new Date(activity.createdAt), { addSuffix: true })} • {activity.agentName}
                  </p>
                </div>
              </div>
            )) : (
              <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                <ServerCrash className="h-8 w-8 mb-2 opacity-50" />
                <p className="text-sm">No recent activity</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Recent Agents */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-lg">Top Performing Agents</h3>
          <Link href="/agents" className="text-sm text-primary hover:underline flex items-center gap-1">
            View all <ArrowUpRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {agents?.slice(0, 3).map((agent) => (
            <Link key={agent.id} href={`/agents/${agent.id}`}>
              <div className="bg-card border border-border/50 hover:border-primary/50 rounded-xl p-4 transition-all group hover:bg-secondary/20 cursor-pointer h-full">
                <div className="flex items-start gap-3">
                  <div 
                    className="h-12 w-12 rounded-xl flex items-center justify-center text-xl shadow-inner shrink-0"
                    style={{ background: agent.avatarColor || 'linear-gradient(135deg, #7C3AED, #06B6D4)' }}
                  >
                    {agent.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-medium truncate">{agent.name}</h4>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded-full uppercase tracking-wider font-bold ${
                        agent.status === 'active' ? 'bg-green-500/20 text-green-500' :
                        agent.status === 'draft' ? 'bg-yellow-500/20 text-yellow-500' :
                        'bg-red-500/20 text-red-500'
                      }`}>
                        {agent.status}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2 mb-3">{agent.description}</p>
                    <div className="flex items-center gap-4 text-xs font-medium">
                      <span className="text-muted-foreground flex items-center gap-1">
                        <MessageSquare className="h-3 w-3" /> {agent.totalConversations || 0}
                      </span>
                      <span className="text-muted-foreground flex items-center gap-1">
                        <Zap className="h-3 w-3" /> {(agent.successRate || 0) * 100}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
          {(!agents || agents.length === 0) && (
            <div className="col-span-full py-12 text-center border border-dashed border-border/50 rounded-2xl bg-secondary/20">
              <Bot className="h-10 w-10 text-muted-foreground mx-auto mb-3 opacity-50" />
              <p className="text-muted-foreground mb-4">No agents deployed yet</p>
              <Link href="/agents/new" className="inline-flex items-center gap-2 bg-secondary hover:bg-secondary/80 text-foreground px-4 py-2 rounded-lg font-medium transition-colors text-sm">
                <Plus className="h-4 w-4" /> Build your first Agent
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-8 animate-pulse max-w-7xl mx-auto">
      <div className="h-10 w-48 bg-secondary rounded-lg" />
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-card border border-border/50 rounded-2xl p-5 h-28" />
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-card border border-border/50 rounded-2xl h-[400px]" />
        <div className="bg-card border border-border/50 rounded-2xl h-[400px]" />
      </div>
    </div>
  );
}