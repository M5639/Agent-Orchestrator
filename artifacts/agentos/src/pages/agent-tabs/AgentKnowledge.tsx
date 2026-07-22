import { Upload, FileText, Globe, FileSpreadsheet, Trash2, RefreshCw } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export default function AgentKnowledge({ agentId }: { agentId: string }) {
  // Mock docs
  const docs = [
    { id: '1', name: 'Product_Manual_v2.pdf', type: 'pdf', status: 'ready', sizeBytes: 2450000, createdAt: new Date().toISOString() },
    { id: '2', name: 'https://docs.agentos.ai', type: 'website', status: 'ready', sizeBytes: null, createdAt: new Date(Date.now() - 86400000).toISOString() },
    { id: '3', name: 'customer_faqs.csv', type: 'csv', status: 'processing', sizeBytes: 45000, createdAt: new Date().toISOString() },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-12">
      <div className="bg-card border border-border/50 rounded-2xl p-8 border-dashed flex flex-col items-center justify-center text-center">
        <div className="h-16 w-16 bg-secondary/50 rounded-full flex items-center justify-center text-primary mb-4">
          <Upload className="h-8 w-8" />
        </div>
        <h3 className="text-xl font-bold mb-2">Upload Knowledge Sources</h3>
        <p className="text-muted-foreground max-w-md mb-6">
          Provide context to your agent by uploading PDFs, Word docs, CSVs, or scraping website URLs. The agent will ground its answers in this data.
        </p>
        <div className="flex gap-4">
          <button className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-lg font-medium transition-colors shadow-md">
            Upload Files
          </button>
          <button className="bg-secondary hover:bg-secondary/80 text-foreground px-6 py-2.5 rounded-lg font-medium border border-border/50 transition-colors">
            Add Website
          </button>
        </div>
        <p className="text-xs text-muted-foreground mt-4">Supported: PDF, DOCX, CSV, TXT, MD (Max 50MB per file)</p>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">Indexed Sources</h3>
        <div className="bg-card border border-border/50 rounded-xl overflow-hidden">
          <div className="grid grid-cols-12 gap-4 p-4 border-b border-border/50 text-sm font-medium text-muted-foreground bg-secondary/20">
            <div className="col-span-6">Name / Source</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-2">Size</div>
            <div className="col-span-2 text-right">Added</div>
          </div>
          
          <div className="divide-y divide-border/50">
            {docs.map(doc => (
              <div key={doc.id} className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-secondary/10 transition-colors group">
                <div className="col-span-6 flex items-center gap-3 overflow-hidden">
                  <div className="h-8 w-8 rounded bg-secondary flex items-center justify-center shrink-0">
                    {doc.type === 'pdf' ? <FileText className="h-4 w-4 text-red-400" /> : 
                     doc.type === 'csv' ? <FileSpreadsheet className="h-4 w-4 text-green-400" /> :
                     <Globe className="h-4 w-4 text-blue-400" />}
                  </div>
                  <span className="font-medium truncate">{doc.name}</span>
                </div>
                <div className="col-span-2">
                  {doc.status === 'ready' ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-green-500 bg-green-500/10 px-2 py-1 rounded-full">
                      <div className="h-1.5 w-1.5 rounded-full bg-green-500" /> Ready
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-yellow-500 bg-yellow-500/10 px-2 py-1 rounded-full">
                      <RefreshCw className="h-3 w-3 animate-spin" /> Processing
                    </span>
                  )}
                </div>
                <div className="col-span-2 text-sm text-muted-foreground">
                  {doc.sizeBytes ? `${(doc.sizeBytes / 1000000).toFixed(1)} MB` : '--'}
                </div>
                <div className="col-span-2 text-sm text-muted-foreground text-right flex items-center justify-end gap-2">
                  <span className="group-hover:hidden md:block">
                    {formatDistanceToNow(new Date(doc.createdAt), { addSuffix: true })}
                  </span>
                  <button className="hidden group-hover:flex items-center justify-center p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded transition-colors">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}