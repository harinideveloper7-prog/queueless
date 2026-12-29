import { useState } from 'react';
import { Search } from 'lucide-react';
import Navbar from '../components/Navbar';
import ServiceCard from '../components/ServiceCard';
import TicketTracker from '../components/TicketTracker';
import { useAuth } from '../context/AuthContext';
import { useQueue } from '../context/QueueContext';

const CATEGORIES = ['All', 'Healthcare', 'Banking', 'Government', 'Salon'];

export default function CustomerDashboard() {
  const { currentUser } = useAuth();
  const { services, tickets, nextTicketNum, joinQueue, leaveQueue } = useQueue();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [feedback, setFeedback] = useState('');

  const myTicket = tickets.find(
    (t) =>
      t.customerEmail === currentUser?.email &&
      (t.status === 'waiting' || t.status === 'called')
  );

  const myService = myTicket ? services.find((s) => s.id === myTicket.serviceId) : null;
  const myServiceWaiting = myTicket
    ? tickets.filter((t) => t.serviceId === myTicket.serviceId && t.status === 'waiting')
    : [];

  const filteredServices = services.filter((srv) => {
    const matchCat = category === 'All' || srv.category === category;
    const q = search.toLowerCase();
    const matchText =
      !q ||
      srv.name.toLowerCase().includes(q) ||
      srv.location.toLowerCase().includes(q) ||
      srv.description.toLowerCase().includes(q);
    return matchCat && matchText;
  });

  const handleJoin = (serviceId) => {
    const res = joinQueue(serviceId, currentUser);
    if (!res.ok) {
      setFeedback(res.error);
      setTimeout(() => setFeedback(''), 3000);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-7 flex-1">
        {feedback && (
          <div className="mb-4 p-3 rounded-lg bg-[#fee2e2] border-[1.5px] border-[#b91c1c] text-xs font-mono-ticket font-bold text-[#b91c1c]">
            {feedback}
          </div>
        )}

        <TicketTracker
          ticket={myTicket}
          service={myService}
          waitingQueue={myServiceWaiting}
          nextTicketNum={nextTicketNum}
          onLeave={leaveQueue}
        />

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
          <div>
            <span className="font-mono-ticket text-[11px] font-bold uppercase tracking-widest text-[#e04420]">
              LIVE DIRECTORY
            </span>
            <h1 className="font-display text-2xl font-bold mt-0.5">Available Service Counters</h1>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[#5c584f] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search clinics, banks, or areas (e.g. Adyar)..."
              className="w-full pl-10 pr-4 py-2.5 bg-[#fffdf9] border-[1.5px] border-[#161513] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#e04420]/30"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg font-mono-ticket text-xs font-bold uppercase border-[1.5px] border-[#161513] transition ${
                category === cat ? 'bg-[#161513] text-[#fffdf9]' : 'bg-[#fffdf9] hover:bg-[#ede8dd]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredServices.length > 0 ? (
            filteredServices.map((srv) => (
              <ServiceCard
                key={srv.id}
                service={srv}
                waitingCount={
                  tickets.filter((t) => t.serviceId === srv.id && t.status === 'waiting').length
                }
                myTicket={myTicket}
                onJoin={handleJoin}
              />
            ))
          ) : (
            <div className="col-span-full bg-[#fffdf9] border-[1.5px] border-dashed border-[#161513]/40 rounded-xl p-10 text-center">
              <p className="font-display text-sm font-bold">No matching counters found</p>
              <p className="text-xs text-[#5c584f] mt-1">Clear your search or try another category.</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}