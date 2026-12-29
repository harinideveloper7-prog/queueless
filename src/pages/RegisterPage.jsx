import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Ticket, User, Building2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [role, setRole] = useState('customer');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = register({ name, email, password, role });
    if (!res.ok) {
      setError(res.error);
      return;
    }
    navigate(role === 'provider' ? '/provider' : '/customer');
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md ticket-stub rounded-xl p-6 sm:p-8 animate-dispense">
        <div className="flex items-center justify-between pb-4 mb-5 border-b border-dashed border-[#161513]/30">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-[#e04420] text-[#fffdf9] border-[1.5px] border-[#161513] flex items-center justify-center">
              <Ticket className="w-5 h-5" />
            </div>
            <span className="font-display text-2xl font-bold tracking-tight">QueueLess</span>
          </div>
          <span className="font-mono-ticket text-[11px] font-bold uppercase tracking-widest text-[#5c584f]">
            NEW PASS
          </span>
        </div>

        <h1 className="font-display text-xl font-bold">Issue a new account</h1>
        <p className="text-xs text-[#5c584f] mt-1 mb-5">
          Pick your role to join queues or manage your service counters.
        </p>

        <div className="grid grid-cols-2 gap-2 p-1 bg-[#ede8dd] border-[1.5px] border-[#161513] rounded-lg mb-5">
          <button
            type="button"
            onClick={() => setRole('customer')}
            className={`py-2 px-3 rounded-md text-xs font-mono-ticket font-bold uppercase flex items-center justify-center gap-1.5 transition ${
              role === 'customer' ? 'bg-[#161513] text-[#fffdf9]' : 'text-[#5c584f]'
            }`}
          >
            <User className="w-3.5 h-3.5" /> Customer
          </button>
          <button
            type="button"
            onClick={() => setRole('provider')}
            className={`py-2 px-3 rounded-md text-xs font-mono-ticket font-bold uppercase flex items-center justify-center gap-1.5 transition ${
              role === 'provider' ? 'bg-[#161513] text-[#fffdf9]' : 'text-[#5c584f]'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" /> Provider
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-[#fee2e2] border border-[#b91c1c] text-xs font-medium text-[#b91c1c]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-mono-ticket text-[11px] font-bold uppercase tracking-wider mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={role === 'provider' ? 'e.g. Vikram Sundaram' : 'e.g. Kavya Ramanathan'}
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#fffdf9] border-[1.5px] border-[#161513] text-sm focus:outline-none focus:ring-2 focus:ring-[#e04420]/30"
            />
          </div>

          <div>
            <label className="block font-mono-ticket text-[11px] font-bold uppercase tracking-wider mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.in"
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#fffdf9] border-[1.5px] border-[#161513] text-sm focus:outline-none focus:ring-2 focus:ring-[#e04420]/30"
            />
          </div>

          <div>
            <label className="block font-mono-ticket text-[11px] font-bold uppercase tracking-wider mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              className="w-full px-3.5 py-2.5 rounded-lg bg-[#fffdf9] border-[1.5px] border-[#161513] text-sm focus:outline-none focus:ring-2 focus:ring-[#e04420]/30"
            />
          </div>

          <button
            type="submit"
            className="ink-btn w-full py-2.5 px-4 bg-[#e04420] hover:bg-[#bf3415] text-[#fffdf9] text-sm font-mono-ticket font-bold uppercase tracking-wide rounded-lg"
          >
            Register as {role === 'provider' ? 'Provider' : 'Customer'}
          </button>
        </form>

        <div className="perforation my-5" />

        <p className="text-xs text-center text-[#5c584f]">
          Already have a pass?{' '}
          <Link to="/login" className="text-[#e04420] font-mono-ticket font-bold uppercase hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}