import { useState, useRef } from 'react';
import { addExpense, scanReceipt } from '../api/expenseApi';
import { useNavigate } from 'react-router-dom';
import { Target, DollarSign, Calendar, Type, UploadCloud, Loader2 } from 'lucide-react';

const AddExpense = () => {
  const [data, setData] = useState({
    amount: '',
    category: 'Food',
    description: '',
    date: new Date().toISOString().split('T')[0],
  });
  const [error, setError] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const handleScan = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    setIsScanning(true);
    setError('');
    try {
      const result = await scanReceipt(file);
      setData((prev) => ({
        ...prev,
        amount: result.amount ? result.amount.toString() : prev.amount,
        category: categories.includes(result.category) ? result.category : prev.category,
        description: result.description || prev.description,
        date: result.date || prev.date,
      }));
    } catch (err) {
      setError('AI Vision Neural Error: Failed to scan and process the given receipt image.');
    } finally {
      setIsScanning(false);
    }
  };

  const categories = ['Food', 'Travel', 'Bills', 'Entertainment', 'Other'];

  const onChange = (e) => setData({ ...data, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await addExpense(data);
      navigate('/dashboard');
    } catch (err) {
      setError('Signal Lost: Unable to serialize data entry.');
    }
  };

  return (
    <div className="max-w-xl mx-auto py-12 px-4 sm:px-6 lg:px-8 text-pink-950">
      <div className="glass-panel rounded-3xl p-8 relative overflow-hidden bg-white/60">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-rose-500 flex items-center drop-shadow-[0_0_8px_rgba(244,114,182,0.4)]">
            <Target className="mr-3 w-6 h-6 text-pink-500" />
            Log Node Data
          </h2>
          <div>
            <input type="file" accept="image/*" ref={fileInputRef} onChange={handleScan} className="hidden" />
            <button 
              type="button" 
              onClick={() => fileInputRef.current?.click()} 
              disabled={isScanning} 
              className="flex items-center gap-2 px-4 py-2 shadow-sm bg-white hover:bg-pink-50 border border-pink-200 rounded-xl text-pink-600 font-bold text-sm transition-all focus:outline-none hover:shadow-pink-200/50 hover:-translate-y-0.5"
            >
              {isScanning ? <Loader2 className="w-4 h-4 animate-spin" /> : <UploadCloud className="w-4 h-4" />}
              {isScanning ? 'Scanning...' : 'Scan Bill AI'}
            </button>
          </div>
        </div>
        {error && <div className="text-rose-400 text-sm mb-6 bg-rose-500/10 border border-rose-500/30 p-3 rounded-xl">{error}</div>}
        
        <form onSubmit={onSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold tracking-wider text-pink-700 uppercase">Valuation (USD)</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-pink-400 group-focus-within:text-pink-600 transition-colors">
                  <DollarSign className="w-5 h-5" />
                </div>
                <input
                  type="number"
                  step="0.01"
                  name="amount"
                  required
                  value={data.amount}
                  onChange={onChange}
                  className="w-full bg-white/60 border border-pink-200 text-pink-950 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-400 transition-all font-mono hover:border-pink-300"
                  placeholder="0.00"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold tracking-wider text-pink-700 uppercase">Timestamp</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-pink-400 group-focus-within:text-rose-500 transition-colors">
                  <Calendar className="w-5 h-5" />
                </div>
                <input
                  type="date"
                  name="date"
                  required
                  value={data.date}
                  onChange={onChange}
                  className="w-full bg-white/60 border border-pink-200 text-pink-950 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-400 transition-all font-mono hover:border-pink-300"
                  style={{ colorScheme: 'light' }}
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold tracking-wider text-pink-700 uppercase">Cluster Parameter (Category)</label>
            <select
              name="category"
              value={data.category}
              onChange={onChange}
              className="w-full bg-white/60 border border-pink-200 text-pink-950 rounded-xl py-3 px-4 focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-400 transition-all appearance-none hover:border-pink-300"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat} className="bg-white">{cat}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold tracking-wider text-pink-700 uppercase">Annotation (Desc)</label>
            <div className="relative group">
              <div className="absolute top-3 left-0 pl-3 pointer-events-none text-pink-400 group-focus-within:text-pink-500 transition-colors">
                <Type className="w-5 h-5" />
              </div>
              <textarea
                name="description"
                rows="3"
                value={data.description}
                onChange={onChange}
                className="w-full bg-white/60 border border-pink-200 text-pink-950 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-pink-400 focus:ring-1 focus:ring-pink-400 transition-all resize-none hover:border-pink-300 placeholder-pink-400/60"
                placeholder="Enter log details..."
              ></textarea>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 px-4 rounded-xl text-white font-black tracking-widest uppercase text-sm bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-400 hover:to-rose-400 focus:outline-none shadow-[0_0_20px_rgba(244,114,182,0.4)] transition-all duration-300 hover:shadow-[0_0_30px_rgba(244,114,182,0.6)] hover:-translate-y-1"
          >
            Transmit Data
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddExpense;
