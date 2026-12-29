import { Ticket, LogOut, RotateCcw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useQueue } from '../context/QueueContext';

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const { resetDemoData } = useQueue();
  const isProvider = currentUser?.role === 'provider';

  return (
    <header className="sticky top-0 z-30 bg-[#f4f1ea]/95 backdrop-blur border-b-[1.5px] border-[#161513]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div
            className="w-9 h-9 rounded-lg bg-[#e04420] text-[#fffdf9] border-[1.5px] border-[#161513] flex items-center justify-center"
            style={{ boxShadow: '2px 2px 0 #161513' }}
          >
            <Ticket className="w-5 h-5" />
          </div>
          <span className="font-display text-xl font-bold tracking-tight">QueueLess</span>
          <span className="hidden md:inline font-mono-ticket text-[10px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded bg-[#e8e3d8] text-[#5c584f] border border-[#161513]/20">
            DISPENSER V1
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="hidden sm:flex flex-col items-end pr-1">
            <span className="text-xs font-bold leading-tight">{currentUser?.name}</span>
            <span
              className={`font-mono-ticket text-[10px] uppercase tracking-wider font-semibold ${
                isProvider ? 'text-[#e04420]' : 'text-[#146349]'
              }`}
            >
              {currentUser?.role}
            </span>
          </div>

          <button
            onClick={resetDemoData}
            title="Reset demo data"
            className="p-2 rounded-lg bg-[#fffdf9] border-[1.5px] border-[#161513] hover:bg-[#e8e3d8] transition"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={logout}
            className="ink-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#fffdf9] text-xs font-mono-ticket font-bold uppercase"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}