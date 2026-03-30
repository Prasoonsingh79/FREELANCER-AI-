import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus, Mail, Lock, User } from 'lucide-react';

const Register = () => {
  const [data, setData] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const { handleRegister } = useAuth();
  const navigate = useNavigate();

  const onChange = (e) => setData({ ...data, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await handleRegister(data);
      navigate('/login');
    } catch (err) {
      setError('System Conflict: Identifier is currently occupied.');
    }
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center p-4">
      <div className="w-full max-w-md glass-panel p-8 rounded-3xl relative overflow-hidden text-pink-950">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-rose-400 rounded-full blur-3xl opacity-20 pointer-events-none"></div>
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-pink-400 rounded-full blur-3xl opacity-20 pointer-events-none"></div>
        
        <div className="text-center relative z-10 mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-rose-100 border border-rose-300 mb-6 shadow-[0_0_15px_rgba(251,113,133,0.4)]">
            <UserPlus className="w-8 h-8 text-rose-500 drop-shadow-sm" />
          </div>
          <h2 className="text-3xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-rose-500 to-pink-500">
            Node Protocol
          </h2>
          <p className="text-sm text-pink-600 mt-2 font-medium">Initialize Local Data Stream</p>
        </div>

        <form onSubmit={onSubmit} className="relative z-10 space-y-6">
          {error && <div className="text-rose-400 text-sm p-3 bg-rose-500/10 border border-rose-500/30 rounded-xl text-center">{error}</div>}
          
          <div className="space-y-4">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-pink-400 group-focus-within:text-rose-500 transition-colors">
                <User className="w-5 h-5" />
              </div>
              <input
                name="username"
                type="text"
                required
                className="w-full bg-white/60 border border-pink-200 placeholder-pink-400/60 text-pink-950 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-400 transition-all hover:border-pink-300"
                placeholder="Ident Code (Username)"
                onChange={onChange}
              />
            </div>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-pink-400 group-focus-within:text-rose-500 transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <input
                name="email"
                type="email"
                className="w-full bg-white/60 border border-pink-200 placeholder-pink-400/60 text-pink-950 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-400 transition-all hover:border-pink-300"
                placeholder="Comm Channel (Email)"
                onChange={onChange}
              />
            </div>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-pink-400 group-focus-within:text-rose-500 transition-colors">
                <Lock className="w-5 h-5" />
              </div>
              <input
                name="password"
                type="password"
                required
                className="w-full bg-white/60 border border-pink-200 placeholder-pink-400/60 text-pink-950 rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-400 transition-all hover:border-pink-300"
                placeholder="Secure Hash (Password)"
                onChange={onChange}
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl text-white font-bold tracking-widest uppercase bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-400 hover:to-pink-400 focus:outline-none transition-all shadow-[0_0_20px_rgba(251,113,133,0.4)] hover:shadow-[0_0_30px_rgba(251,113,133,0.6)] hover:-translate-y-1"
          >
            Execute Configuration
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-pink-600 relative z-10">
          Already synced to Nexus? <Link to="/login" className="font-semibold text-rose-500 hover:text-rose-400 transition-colors">Login Sequence</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
