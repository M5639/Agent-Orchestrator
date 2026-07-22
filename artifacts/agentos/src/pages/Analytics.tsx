import { useGetAnalyticsOverview } from '@workspace/api-client-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Zap, MessageSquare, Clock, Coins } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Analytics() {
  const { data, isLoading } = useGetAnalyticsOverview();

  const usageData = [
    { date: 'Mon', tokens: 120000, cost: 2.4 },
    { date: 'Tue', tokens: 250000, cost: 5.0 },
    { date: 'Wed', tokens: 180000, cost: 3.6 },
    { date: 'Thu', tokens: 390000, cost: 7.8 },
    { date: 'Fri', tokens: 520000, cost: 10.4 },
    { date: 'Sat', tokens: 480000, cost: 9.6 },
    { date: 'Sun', tokens: 610000, cost: 12.2 },
  ];

  const agentPerfData = [
    { name: 'Support Bot', calls: 4200, success: 94 },
    { name: 'Sales SDR', calls: 2100, success: 88 },
    { name: 'Onboarding', calls: 850, success: 98 },
    { name: 'Code Review', calls: 1100, success: 91 },
  ];

  if (isLoading) return <div className="p-8 animate-pulse text-muted-foreground">Loading analytics...</div>;

  const stats = [
    { label: "Total Tokens", value: (data?.totalTokensUsed || 0).toLocaleString(), icon: Zap },
    { label: "Est. Cost", value: `$${(data?.estimatedCost || 0).toFixed(2)}`, icon: Coins },
    { label: "Avg Latency", value: `${data?.avgResponseMs || 0}ms`, icon: Clock },
    { label: "Total Messages", value: (data?.totalMessages || 0).toLocaleString(), icon: MessageSquare },
  ];

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
        <p className="text-muted-foreground mt-1">Usage, performance, and cost tracking across all agents.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={i} 
            className="bg-card border border-border/50 rounded-2xl p-6"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-secondary/50 rounded-lg text-primary">
                <stat.icon className="h-4 w-4" />
              </div>
              <span className="text-sm font-medium text-muted-foreground">{stat.label}</span>
            </div>
            <h3 className="text-2xl font-bold">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card border border-border/50 rounded-2xl p-6 flex flex-col h-[400px]">
          <h3 className="font-semibold text-lg mb-6">Token Usage (Last 7 Days)</h3>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={usageData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTokens" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                />
                <Area type="monotone" dataKey="tokens" stroke="hsl(var(--primary))" strokeWidth={2} fillOpacity={1} fill="url(#colorTokens)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-card border border-border/50 rounded-2xl p-6 flex flex-col h-[400px]">
          <h3 className="font-semibold text-lg mb-6">Agent Request Volume</h3>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={agentPerfData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                  cursor={{ fill: 'hsl(var(--secondary))' }}
                />
                <Bar dataKey="calls" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}