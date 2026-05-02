import React from 'react';
import { 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  Clock, 
  ShieldAlert,
  ArrowRight,
  Info,
  ExternalLink,
  ChevronRight,
  MessageSquare,
  AlertCircle
} from 'lucide-react';

const SERVICES = [
  { name: 'Core API Gateway', status: 'operational', uptime: '99.99%', description: 'Primary entry point for all service traffic.' },
  { name: 'Identity Service', status: 'operational', uptime: '100%', description: 'Authentication and authorization engine.' },
  { name: 'Payment Processor', status: 'degraded', uptime: '98.5%', description: 'Transaction processing and settlement.' },
  { name: 'Admin Dashboard', status: 'operational', uptime: '99.9%', description: 'Internal management interface.' },
  { name: 'Notification Hub', status: 'partial_outage', uptime: '94.2%', description: 'Email and SMS delivery service.' },
];

const ACTIVE_INCIDENTS = [
  { 
    id: 'INC-4829', 
    title: 'Redis Cache Latency', 
    status: 'identified', 
    impact: 'degraded',
    time: '20 mins ago',
    updates: [
      { message: 'Engineers have identified a memory leak in the Redis cluster serving the payment processor.', timestamp: '10 mins ago' },
      { message: 'Investigating elevated latency in payment requests.', timestamp: '20 mins ago' }
    ]
  },
  { 
    id: 'INC-4830', 
    title: 'Notification Hub Outage', 
    status: 'investigating', 
    impact: 'partial_outage',
    time: '45 mins ago',
    updates: [
      { message: 'Checking upstream connectivity issues with email provider.', timestamp: '45 mins ago' }
    ]
  }
];

const StatusBadge = ({ status }: { status: string }) => {
  switch (status) {
    case 'operational':
      return (
        <span className="flex items-center gap-1.5 text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-full text-[10px] font-bold uppercase border border-emerald-500/20">
          <CheckCircle2 size={12} /> Operational
        </span>
      );
    case 'degraded':
      return (
        <span className="flex items-center gap-1.5 text-amber-400 bg-amber-500/10 px-2 py-1 rounded-full text-[10px] font-bold uppercase border border-amber-500/20">
          <AlertCircle size={12} /> Degraded Performance
        </span>
      );
    case 'partial_outage':
      return (
        <span className="flex items-center gap-1.5 text-orange-400 bg-orange-500/10 px-2 py-1 rounded-full text-[10px] font-bold uppercase border border-orange-500/20">
          <AlertTriangle size={12} /> Partial Outage
        </span>
      );
    case 'major_outage':
      return (
        <span className="flex items-center gap-1.5 text-rose-400 bg-rose-500/10 px-2 py-1 rounded-full text-[10px] font-bold uppercase border border-rose-500/20">
          <XCircle size={12} /> Major Outage
        </span>
      );
    default:
      return <span className="text-slate-400 text-[10px] font-bold uppercase">Unknown</span>;
  }
};

const PublicStatusPage = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-20">
      {/* Overall Status Banner */}
      <div className="bg-amber-500/10 border border-amber-500/20 p-8 rounded-3xl flex items-center justify-between shadow-2xl shadow-amber-500/5">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 bg-amber-500/20 rounded-2xl flex items-center justify-center text-amber-400 shadow-lg shadow-amber-500/20 animate-pulse">
            <AlertTriangle size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Partially Degraded</h1>
            <p className="text-slate-400 mt-1 text-lg">We are currently investigating issues with our payment and notification services.</p>
          </div>
        </div>
        <button className="bg-white text-slate-950 px-6 py-3 rounded-2xl font-bold hover:bg-slate-200 transition-all shadow-xl">
          Subscribe to Updates
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Service Health List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between mb-2 px-2">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Activity size={20} className="text-emerald-400" /> Service Uptime
            </h3>
            <span className="text-slate-500 text-sm flex items-center gap-1">
              <Clock size={14} /> Last 90 Days
            </span>
          </div>
          
          <div className="space-y-3">
            {SERVICES.map((service) => (
              <div key={service.name} className="bg-slate-900/50 border border-slate-800 p-5 rounded-2xl group hover:border-slate-700 transition-all">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-slate-100">{service.name}</h4>
                    <p className="text-sm text-slate-500 mt-1">{service.description}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <StatusBadge status={service.status} />
                    <span className="text-[10px] font-mono text-slate-600">{service.uptime} Uptime</span>
                  </div>
                </div>
                {/* Uptime Graph Mockup */}
                <div className="mt-4 flex gap-1 h-4">
                  {Array.from({ length: 40 }).map((_, i) => (
                    <div 
                      key={i} 
                      className={`flex-1 rounded-sm ${
                        service.status === 'operational' ? 'bg-emerald-500/40' : 
                        service.status === 'degraded' && i > 30 ? 'bg-amber-500/60' :
                        service.status === 'partial_outage' && i > 25 ? 'bg-orange-500/60' :
                        'bg-emerald-500/40'
                      }`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Incidents Sidebar */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-white flex items-center gap-2 px-2">
            <ShieldAlert size={20} className="text-amber-400" /> Active Incidents
          </h3>
          
          <div className="space-y-4">
            {ACTIVE_INCIDENTS.map((incident) => (
              <div key={incident.id} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl relative overflow-hidden group">
                <div className={`absolute top-0 left-0 w-1 h-full ${incident.impact === 'partial_outage' ? 'bg-orange-500' : 'bg-amber-500'}`} />
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[10px] font-mono text-slate-500">{incident.id}</span>
                  <span className="text-xs text-slate-400">{incident.time}</span>
                </div>
                <h4 className="font-bold text-white text-lg mb-2">{incident.title}</h4>
                
                <div className="space-y-4 mt-6">
                  {incident.updates.map((update, idx) => (
                    <div key={idx} className="relative pl-6 pb-4 border-l border-slate-800 last:pb-0">
                      <div className="absolute left-[-5px] top-1 w-2.5 h-2.5 rounded-full bg-slate-700 border border-slate-950" />
                      <p className="text-xs text-slate-500 font-medium mb-1 uppercase tracking-wider">{update.timestamp}</p>
                      <p className="text-sm text-slate-300 leading-relaxed">{update.message}</p>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 pt-4 border-t border-slate-800 flex justify-between items-center">
                  <span className="text-xs font-bold uppercase text-slate-500 italic">{incident.status}</span>
                  <button className="text-emerald-400 hover:text-emerald-300 text-xs font-bold flex items-center gap-1">
                    Full Details <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Past Incidents Link */}
          <button className="w-full py-4 bg-slate-900 border border-slate-800 rounded-2xl text-slate-400 font-medium hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
            <History size={18} /> View Incident History
          </button>
        </div>
      </div>
    </div>
  );
};

export default PublicStatusPage;
