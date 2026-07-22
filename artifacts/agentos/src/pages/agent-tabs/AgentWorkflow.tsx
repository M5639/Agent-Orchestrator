import { useState, useRef, useEffect } from 'react';
import { useGetWorkflow, useSaveWorkflow } from '@workspace/api-client-react';
import { Play, Settings2, Plus, Zap, Code, Mail, Database, Bot, FileText, Smartphone } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function AgentWorkflow({ agentId }: { agentId: string }) {
  // Normally would fetch actual workflow data. Sticking to simple state for visual builder demo.
  const { toast } = useToast();
  const [nodes, setNodes] = useState([
    { id: '1', type: 'ai', label: 'Main LLM Engine', x: 400, y: 100, selected: true },
    { id: '2', type: 'api', label: 'Fetch Customer Data', x: 200, y: 250, selected: false },
    { id: '3', type: 'condition', label: 'Is Urgent?', x: 600, y: 250, selected: false },
    { id: '4', type: 'slack', label: 'Alert Support Team', x: 800, y: 400, selected: false }
  ]);
  
  const [edges, setEdges] = useState([
    { id: 'e1', source: '2', target: '1' },
    { id: 'e2', source: '1', target: '3' },
    { id: 'e3', source: '3', target: '4', label: 'Yes' }
  ]);

  const canvasRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState<string | null>(null);

  const handlePointerDown = (e: React.PointerEvent, id: string) => {
    e.stopPropagation();
    setIsDragging(id);
    setNodes(nds => nds.map(n => ({ ...n, selected: n.id === id })));
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - 80; // offset for node center
    const y = e.clientY - rect.top - 40;
    
    setNodes(nds => nds.map(n => n.id === isDragging ? { ...n, x, y } : n));
  };

  const handlePointerUp = () => {
    setIsDragging(null);
  };

  const handleCanvasClick = () => {
    setNodes(nds => nds.map(n => ({ ...n, selected: false })));
  };

  const selectedNode = nodes.find(n => n.selected);

  // Tools palette
  const tools = [
    { icon: Bot, label: 'AI Agent', type: 'ai', color: 'bg-primary' },
    { icon: Zap, label: 'Condition', type: 'condition', color: 'bg-accent' },
    { icon: Code, label: 'API Request', type: 'api', color: 'bg-blue-500' },
    { icon: Database, label: 'Database', type: 'database', color: 'bg-green-500' },
    { icon: Mail, label: 'Email', type: 'email', color: 'bg-yellow-500' },
    { icon: Smartphone, label: 'SMS', type: 'sms', color: 'bg-pink-500' },
    { icon: FileText, label: 'Extract PDF', type: 'pdf', color: 'bg-orange-500' },
  ];

  return (
    <div className="h-full flex overflow-hidden">
      {/* Node Palette (Left Sidebar) */}
      <div className="w-64 border-r border-border/50 bg-card/50 backdrop-blur flex flex-col shrink-0">
        <div className="p-4 border-b border-border/50 font-medium">Nodes</div>
        <div className="p-4 flex-1 overflow-y-auto space-y-2">
          {tools.map(tool => (
            <div key={tool.type} className="flex items-center gap-3 p-3 rounded-lg border border-border/50 bg-background/50 hover:border-primary/50 cursor-grab transition-colors">
              <div className={`h-8 w-8 rounded-md ${tool.color} flex items-center justify-center text-white shrink-0`}>
                <tool.icon className="h-4 w-4" />
              </div>
              <span className="text-sm font-medium">{tool.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Canvas Area */}
      <div 
        ref={canvasRef}
        className="flex-1 bg-background relative overflow-hidden bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-secondary/40 via-background to-background"
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onClick={handleCanvasClick}
        style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, hsl(var(--border)) 1px, transparent 0)', backgroundSize: '32px 32px' }}
      >
        <div className="absolute top-4 left-4 z-10 flex gap-2">
          <button className="px-3 py-1.5 bg-secondary/80 hover:bg-secondary backdrop-blur border border-border/50 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors">
            <Play className="h-3 w-3" /> Test Workflow
          </button>
        </div>

        {/* SVG Connections layer */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {edges.map(edge => {
            const source = nodes.find(n => n.id === edge.source);
            const target = nodes.find(n => n.id === edge.target);
            if (!source || !target) return null;
            
            // Simple bezier curve routing
            const sx = source.x + 160; // right side of source
            const sy = source.y + 40;  // middle
            const tx = target.x;       // left side of target
            const ty = target.y + 40;  // middle
            const cx = (sx + tx) / 2;
            
            return (
              <g key={edge.id}>
                <path 
                  d={`M ${sx} ${sy} C ${cx} ${sy}, ${cx} ${ty}, ${tx} ${ty}`}
                  fill="none"
                  stroke="hsl(var(--primary))"
                  strokeWidth="2"
                  strokeOpacity="0.5"
                />
                {edge.label && (
                  <text x={cx} y={(sy+ty)/2 - 10} fill="hsl(var(--foreground))" fontSize="12" textAnchor="middle" className="bg-background">
                    {edge.label}
                  </text>
                )}
                <circle cx={tx} cy={ty} r="4" fill="hsl(var(--primary))" />
              </g>
            );
          })}
        </svg>

        {/* Nodes Layer */}
        {nodes.map(node => (
          <div
            key={node.id}
            onPointerDown={(e) => handlePointerDown(e, node.id)}
            className={`absolute w-40 h-20 bg-card rounded-xl border-2 transition-shadow cursor-grab ${isDragging === node.id ? 'cursor-grabbing z-50 shadow-2xl' : 'z-10 shadow-lg'} ${node.selected ? 'border-primary' : 'border-border/50 hover:border-primary/50'}`}
            style={{ transform: `translate(${node.x}px, ${node.y}px)` }}
          >
            <div className="h-full w-full p-3 flex flex-col justify-center select-none">
              <div className="flex items-center gap-2 mb-1">
                <div className={`h-2 w-2 rounded-full ${node.type === 'ai' ? 'bg-primary' : node.type === 'condition' ? 'bg-accent' : 'bg-blue-500'}`} />
                <span className="text-xs text-muted-foreground uppercase font-bold tracking-wider">{node.type}</span>
              </div>
              <span className="font-medium text-sm truncate">{node.label}</span>
            </div>
            {/* Connection Ports */}
            <div className="absolute top-1/2 -left-2 -translate-y-1/2 w-4 h-4 bg-background border-2 border-primary rounded-full hover:bg-primary transition-colors cursor-crosshair" />
            <div className="absolute top-1/2 -right-2 -translate-y-1/2 w-4 h-4 bg-background border-2 border-primary rounded-full hover:bg-primary transition-colors cursor-crosshair" />
          </div>
        ))}
      </div>

      {/* Config Panel (Right Sidebar) */}
      <div className={`w-80 border-l border-border/50 bg-card/50 backdrop-blur flex flex-col shrink-0 transition-transform ${selectedNode ? 'translate-x-0' : 'translate-x-full absolute right-0 h-full opacity-0 pointer-events-none'}`}>
        <div className="p-4 border-b border-border/50 font-medium flex items-center gap-2">
          <Settings2 className="h-4 w-4" /> Node Configuration
        </div>
        {selectedNode && (
          <div className="p-4 flex-1 overflow-y-auto space-y-6">
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Label</label>
              <input type="text" value={selectedNode.label} readOnly className="w-full bg-background border border-border/50 rounded-lg px-3 py-2 text-sm" />
            </div>
            
            <div className="space-y-4 pt-4 border-t border-border/50">
              <h4 className="text-sm font-medium">Type Specific Settings</h4>
              {selectedNode.type === 'ai' && (
                <>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-1.5 block">System Override</label>
                    <textarea className="w-full bg-background border border-border/50 rounded-lg px-3 py-2 text-sm h-24 resize-none" placeholder="Optional context just for this node..."></textarea>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Temperature</label>
                    <input type="range" min="0" max="1" step="0.1" className="w-full accent-primary" />
                  </div>
                </>
              )}
              {selectedNode.type === 'api' && (
                <>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Endpoint URL</label>
                    <input type="text" placeholder="https://api..." className="w-full bg-background border border-border/50 rounded-lg px-3 py-2 text-sm font-mono" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Method</label>
                    <select className="w-full bg-background border border-border/50 rounded-lg px-3 py-2 text-sm">
                      <option>GET</option>
                      <option>POST</option>
                    </select>
                  </div>
                </>
              )}
              {selectedNode.type === 'condition' && (
                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Logic Rule</label>
                  <textarea className="w-full bg-background border border-border/50 rounded-lg px-3 py-2 text-sm h-20 resize-none font-mono" placeholder="return payload.intent === 'urgent'"></textarea>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}