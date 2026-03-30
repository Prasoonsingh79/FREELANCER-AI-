import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, PlusCircle, LayoutDashboard, Activity } from 'lucide-react';

const Navbar = () => {
  const { logout } = useAuth();

  return (
    <nav className="glass-panel sticky top-0 z-50 border-b-0 border-transparent rounded-[0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center gap-2 group cursor-pointer">
              <Activity className="w-8 h-8 text-pink-500 group-hover:scale-110 transition-transform drop-shadow-[0_0_8px_rgba(244,114,182,0.6)]" />
              <span className="text-xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-rose-500">
                NexusFinance AI
              </span>
            </div>
            <div className="hidden sm:ml-10 sm:flex sm:space-x-8">
              <Link to="/dashboard" className="text-pink-600/70 hover:text-pink-950 hover:border-pink-500 border-transparent inline-flex items-center px-1 pt-1 border-b-2 text-sm font-semibold transition-all hover:drop-shadow-[0_0_8px_rgba(244,114,182,0.4)]">
                <LayoutDashboard className="w-4 h-4 mr-2 text-pink-500" />
                Dashboard
              </Link>
              <Link to="/add-expense" className="text-pink-600/70 hover:text-pink-950 hover:border-rose-400 border-transparent inline-flex items-center px-1 pt-1 border-b-2 text-sm font-semibold transition-all hover:drop-shadow-[0_0_8px_rgba(244,63,94,0.4)]">
                <PlusCircle className="w-4 h-4 mr-2 text-rose-500" />
                Add Entry
              </Link>
            </div>
          </div>
          <div className="hidden sm:ml-6 sm:flex sm:items-center">
            <button
              onClick={logout}
              className="ml-3 inline-flex items-center px-4 py-2 border border-pink-200 shadow-lg shadow-pink-200/50 text-sm font-bold rounded-lg text-pink-900 bg-white/80 hover:bg-gradient-to-r hover:from-pink-100 hover:to-white hover:border-pink-400 transition-all duration-300 hover:-translate-y-0.5"
            >
              <LogOut className="w-4 h-4 mr-2 text-pink-600" />
              Disconnect
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
