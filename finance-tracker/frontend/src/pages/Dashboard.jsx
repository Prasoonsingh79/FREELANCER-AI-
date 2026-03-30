import { useState, useEffect } from 'react';
import { getDashboardStats } from '../api/expenseApi';
import { ExpensePieChart, MarketTrendChart } from '../components/Chart';
import { TrendingUp, AlertTriangle, CheckCircle2, Info, ActivitySquare, BrainCircuit } from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getDashboardStats();
        setStats(data);
      } catch (err) {
        console.error('Failed to load stats', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div className="flex h-[80vh] items-center justify-center text-indigo-400 animate-pulse"><BrainCircuit className="w-12 h-12 mr-3" /> Initializing AI Engine...</div>;
  if (!stats) return <div className="text-center mt-20 text-red-400">System Failure: Unable to fetch temporal data blocks.</div>;

  const getIcon = (type) => {
    if (type === 'warning') return <AlertTriangle className="w-5 h-5 text-amber-400" />;
    if (type === 'success') return <CheckCircle2 className="w-5 h-5 text-emerald-400" />;
    return <Info className="w-5 h-5 text-indigo-400" />;
  };

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-8 animate-fade-in text-pink-950">
      
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-pink-950 drop-shadow-[0_0_15px_rgba(244,114,182,0.3)]">System Overview</h1>
          <p className="text-sm text-pink-600 mt-1 opacity-80 font-medium">Real-time analysis powered by Nexus AI</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Total Metric Card */}
        <div className="glass-panel rounded-2xl p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-4 -translate-y-4 group-hover:scale-110 transition-transform duration-500 group-hover:text-pink-400">
            <ActivitySquare className="w-32 h-32 text-pink-300" />
          </div>
          <p className="text-sm font-bold text-pink-500 tracking-wider uppercase mb-2">Monthly Expenditure</p>
          <div className="flex items-end gap-3">
            <h3 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-pink-950 via-pink-700 to-rose-400 tracking-tight group-hover:scale-105 transition-transform origin-left">
              ${stats.monthly_spending || 0}
            </h3>
            <span className="text-sm text-pink-600/80 mb-3 font-bold">USD</span>
          </div>
        </div>

        {/* AI System Console */}
        <div className="lg:col-span-2 glass-panel rounded-2xl p-6 border-l-4 border-l-pink-400 flex flex-col justify-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-pink-300/40 blur-3xl rounded-full mix-blend-multiply pointer-events-none"></div>
          <h3 className="text-sm font-bold text-pink-600 tracking-widest uppercase mb-4 flex items-center shadow-pink-200/50">
            <BrainCircuit className="w-5 h-5 mr-3 text-pink-500 animate-pulse" /> AI Cognitive Output
          </h3>
          <div className="space-y-3 max-h-[160px] overflow-y-auto pr-2 custom-scrollbar z-10">
            {stats.insights.map((insight, idx) => (
              <div key={idx} className="flex items-start gap-3 bg-white/40 p-3 rounded-xl border border-pink-200/80 hover:border-pink-300 transition-colors backdrop-blur-sm shadow-sm opacity-95">
                <div className="mt-0.5 flex-shrink-0">{getIcon(insight.type)}</div>
                <p className="text-sm text-pink-900 font-medium leading-relaxed">{insight.message}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Spending Topology */}
        <div className="glass-panel rounded-2xl p-6 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-pink-300/30 blur-3xl rounded-full mix-blend-multiply pointer-events-none"></div>
          <h3 className="text-lg font-bold text-pink-950 mb-6 border-b border-pink-200/80 pb-2">Categorical Topology</h3>
          {stats.category_breakdown && stats.category_breakdown.length > 0 ? (
            <ExpensePieChart data={stats.category_breakdown} />
          ) : (
            <div className="h-48 flex items-center justify-center text-pink-400">No data streams detected</div>
          )}
        </div>

        {/* Market Trends */}
        <div className="glass-panel rounded-2xl p-6 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-pink-300/30 blur-3xl rounded-full mix-blend-multiply pointer-events-none"></div>
          <div className="flex justify-between items-center mb-6 border-b border-pink-200/80 pb-2">
            <h3 className="text-lg font-bold text-pink-950">Global Market Correlation</h3>
            <span className="px-3 py-1 bg-pink-100 text-pink-600 text-xs font-bold rounded-full border border-pink-300 shadow-[0_0_10px_rgba(244,114,182,0.3)]">
              LIVE DATA
            </span>
          </div>
          {stats.market_trends ? (
            <MarketTrendChart data={stats.market_trends} />
          ) : (
            <div className="h-48 flex items-center justify-center text-pink-400">Awaiting market sync...</div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
