import { Search, Bot, User, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export default function AgentConversations({ agentId }: { agentId: string }) {
  // Mock conversations
  const conversations = [
    { id: '1', title: 'Pricing inquiry and custom limits', messageCount: 14, createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString() },
    { id: '2', title: 'API integration help - Python', messageCount: 8, createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString() },
    { id: '3', title: 'Account deletion request', messageCount: 4, createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString() },
    { id: '4', title: 'What are your enterprise features?', messageCount: 6, createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString() },
  ];

  // Mock messages for selected conversation
  const messages = [
    { id: '1', role: 'user', content: 'Hi, I need to know if your API supports bulk processing.' },
    { id: '2', role: 'assistant', content: 'Hello! Yes, our API supports bulk processing. You can send up to 500 records per batch request using the `/v1/batch` endpoint. Would you like to see an example payload?' },
    { id: '3', role: 'user', content: 'Yes please, preferably in Python.' },
    { id: '4', role: 'assistant', content: "```python\nimport requests\n\npayload = {\n  'records': [...],\n  'webhook_url': 'https://...'\n}\nrequests.post('...', json=payload)\n```\nLet me know if you have questions!" }
  ];

  return (
    <div className="h-[calc(100vh-14rem)] flex gap-6 -m-6 md:-m-8">
      {/* List Sidebar */}
      <div className="w-80 border-r border-border/50 flex flex-col bg-card/30 shrink-0">
        <div className="p-4 border-b border-border/50 shrink-0">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search conversations..." 
              className="w-full bg-background border border-border/50 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {conversations.map((conv, i) => (
            <div 
              key={conv.id} 
              className={`p-4 border-b border-border/50 cursor-pointer transition-colors ${i === 1 ? 'bg-primary/5 border-l-2 border-l-primary' : 'hover:bg-secondary/50'}`}
            >
              <h4 className={`text-sm font-medium mb-1 truncate ${i === 1 ? 'text-primary' : 'text-foreground'}`}>{conv.title}</h4>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{conv.messageCount} messages</span>
                <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {formatDistanceToNow(new Date(conv.createdAt))}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail View */}
      <div className="flex-1 flex flex-col bg-background/50 h-full">
        <div className="p-4 border-b border-border/50 bg-card/50 flex justify-between items-center shrink-0">
          <div>
            <h3 className="font-semibold">API integration help - Python</h3>
            <p className="text-xs text-muted-foreground">Session ID: sess_8f92j... • 45 mins ago</p>
          </div>
          <button className="text-xs px-3 py-1.5 border border-border/50 rounded hover:bg-secondary transition-colors">
            Export Transcript
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-4 max-w-3xl ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}>
              <div className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 ${
                msg.role === 'assistant' ? 'bg-primary text-white' : 'bg-secondary border border-border/50 text-muted-foreground'
              }`}>
                {msg.role === 'assistant' ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
              </div>
              <div className={`p-4 rounded-2xl text-sm ${
                msg.role === 'user' 
                  ? 'bg-secondary border border-border/50 rounded-tr-sm' 
                  : 'bg-card border border-border/50 rounded-tl-sm shadow-sm'
              }`}>
                {msg.content.startsWith('```') ? (
                  <pre className="bg-background/80 p-4 rounded-lg overflow-x-auto text-xs font-mono mt-2 mb-2">
                    <code>{msg.content.replace(/```python\n|```/g, '')}</code>
                  </pre>
                ) : (
                  <p className="leading-relaxed">{msg.content}</p>
                )}
                {msg.role === 'assistant' && (
                  <div className="flex items-center gap-4 mt-3 pt-3 border-t border-border/30 text-[10px] text-muted-foreground uppercase tracking-wider font-medium">
                    <span>Latency: 840ms</span>
                    <span>Tokens: 142</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}