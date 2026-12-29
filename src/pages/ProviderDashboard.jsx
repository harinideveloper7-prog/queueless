import { useState } from 'react';
import { Activity, Users, CheckCheck, Megaphone, Check, SkipForward, Pencil } from 'lucide-react';
import Navbar from '../components/Navbar';
import StatCard from '../components/StatCard';
import { useQueue } from '../context/QueueContext';

const CATEGORIES = ['Healthcare', 'Banking', 'Government', 'Salon'];

export default function ProviderDashboard() {
  const {
    services,
    tickets,
    addService,
    updateService,
    toggleServiceActive,
    callNext,
    markTicketStatus,
  } = useQueue();

  const [selectedServiceId, setSelectedServiceId] = useState(services[0]?.id || '');
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    name: '',
    category: 'Healthcare',
    location: '',
    description: '',
  });
  const [notice, setNotice] = useState('');

  const selectedService = services.find((s) => s.id === selectedServiceId) || services[0];
  const serviceTickets = selectedService
    ? tickets.filter((t) => t.serviceId === selectedService.id)
    : [];

  const currentCalled = serviceTickets.find((t) => t.status === 'called');
  const waitingList = serviceTickets.filter((t) => t.status === 'waiting');
  const historyList = serviceTickets
    .filter((t) => t.status === 'served' || t.status === 'skipped')
    .slice()
    .reverse();

  // Dashboard Summary Metrics
  const activeQueuesCount = services.filter((s) => s.active).length;
  const totalWaiting = tickets.filter((t) => t.status === 'waiting').length;
  const totalServed = tickets.filter((t) => t.status === 'served').length;

  const flashNotice = (msg) => {
    setNotice(msg);
    setTimeout(() => setNotice(''), 2800);
  };

  const handleCallNext = () => {
    if (!selectedService) return;
    const res = callNext(selectedService.id);
    if (!res.ok) {
      flashNotice(res.error);
    } else {
      flashNotice(`Now calling ${res.ticket.number} (${res.ticket.customerName})`);
    }
  };

  const handleMark = (ticketId, status) => {
    markTicketStatus(ticketId, status);
    flashNotice(`Ticket stamped as ${status.toUpperCase()}`);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.location.trim()) return;

    if (editingId) {
      updateService(editingId, form);
      flashNotice(`Updated "${form.name}"`);
      setEditingId(null);
    } else {
      const created = addService(form);
      setSelectedServiceId(created.id);
      flashNotice(`Created counter "${form.name}"`);
    }
    setForm({ name: '', category: 'Healthcare', location: '', description: '' });
  };

  const startEdit = (srv) => {
    setEditingId(srv.id);
    setForm({
      name: srv.name,
      category: srv.category,
      location: srv.location,
      description: srv.description,
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="max-w-6xl w-full mx-auto px-4 sm:px-6 py-7 flex-1 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="font-mono-ticket text-[11px] font-bold uppercase tracking-widest text-[#e04420]">
              DISPATCH CONTROL
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-bold mt-0.5">
              Service Provider Dashboard
            </h1>
          </div>

          {notice && (
            <div className="px-3.5 py-2 rounded-lg bg-[#161513] text-[#fffdf9] font-mono-ticket text-xs font-bold">
              {notice}
            </div>
          )}
        </div>

        {/* Reusable Summary StatCards */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard
            label="Active Queues"
            value={activeQueuesCount}
            iconBg="bg-[#ede8dd] text-[#161513]"
            icon={<Activity className="w-5 h-5" />}
          />
          <StatCard
            label="Waiting Customers"
            value={totalWaiting}
            valueColor="text-[#c67d10]"
            iconBg="bg-[#fef3c7] text-[#a16207]"
            icon={<Users className="w-5 h-5" />}
          />
          <StatCard
            label="Completed Services"
            value={totalServed}
            valueColor="text-[#146349]"
            iconBg="bg-[#dcfce7] text-[#146349]"
            icon={<CheckCheck className="w-5 h-5" />}
          />
        </section>

        {/* 2-Column Workspace */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Queue Management Console */}
          <div className="lg:col-span-7 ink-card rounded-xl p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-dashed border-[#161513]/30">
              <div>
                <h2 className="font-display text-lg font-bold">Departure Board & Queue</h2>
                <p className="text-xs text-[#5c584f]">Call next ticket to flip the display</p>
              </div>
              <select
                value={selectedService?.id || ''}
                onChange={(e) => setSelectedServiceId(e.target.value)}
                className="px-3 py-2 rounded-lg border-[1.5px] border-[#161513] bg-[#f4f1ea] text-xs font-mono-ticket font-bold"
              >
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Split-Flap Now Serving Board */}
            <div className="mt-5 p-5 rounded-xl bg-[#252320] text-[#fffdf9] border-[1.5px] border-[#161513]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        currentCalled ? 'bg-[#e04420] beacon-dot text-[#e04420]' : 'bg-[#6b675e]'
                      }`}
                    />
                    <span className="font-mono-ticket text-[10px] font-bold uppercase tracking-widest text-[#b8b1a3]">
                      NOW SERVING AT COUNTER
                    </span>
                  </div>

                  <div key={currentCalled?.id || 'idle'} className="flex items-center gap-1.5">
                    {(currentCalled ? currentCalled.number : '-----').split('').map((ch, idx) => (
                      <span
                        key={idx}
                        style={{ animationDelay: `${idx * 45}ms` }}
                        className="split-flap animate-flap font-mono-ticket font-extrabold text-xl sm:text-2xl w-8 sm:w-9 h-11 sm:h-12"
                      >
                        {ch}
                      </span>
                    ))}
                  </div>

                  {currentCalled ? (
                    <p className="mt-2.5 text-xs text-[#ded8cc]">
                      <strong className="text-[#fffdf9]">{currentCalled.customerName}</strong> ·{' '}
                      <span className="font-mono-ticket text-[11px] text-[#b8b1a3]">
                        {currentCalled.createdAt}
                      </span>
                    </p>
                  ) : (
                    <p className="text-xs text-[#9c9689] mt-2.5 font-mono-ticket">
                      COUNTER IDLE — PRESS CALL NEXT
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {currentCalled ? (
                    <>
                      <button
                        onClick={() => handleMark(currentCalled.id, 'served')}
                        className="ink-btn px-3.5 py-2.5 rounded-lg bg-[#146349] hover:bg-[#0f4f3a] text-[#fffdf9] font-mono-ticket text-xs font-bold uppercase inline-flex items-center gap-1.5"
                      >
                        <Check className="w-4 h-4" /> Stamp Served
                      </button>
                      <button
                        onClick={() => handleMark(currentCalled.id, 'skipped')}
                        className="ink-btn px-3.5 py-2.5 rounded-lg bg-[#fffdf9] hover:bg-[#ede8dd] text-[#161513] font-mono-ticket text-xs font-bold uppercase inline-flex items-center gap-1.5"
                      >
                        <SkipForward className="w-4 h-4" /> Skip
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={handleCallNext}
                      disabled={waitingList.length === 0}
                      className={`ink-btn px-4 py-2.5 rounded-lg font-mono-ticket text-xs font-bold uppercase inline-flex items-center gap-2 ${
                        waitingList.length === 0
                          ? 'bg-[#3c3934] text-[#857f74] cursor-not-allowed'
                          : 'bg-[#e04420] hover:bg-[#bf3415] text-[#fffdf9]'
                      }`}
                    >
                      <Megaphone className="w-4 h-4" /> Call Next
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Waiting Queue (FIFO) */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display text-sm font-bold">
                  Waiting Ticket Rack ({waitingList.length})
                </h3>
                <span className="font-mono-ticket text-[10px] font-bold uppercase text-[#5c584f]">
                  FIFO ORDER
                </span>
              </div>

              {waitingList.length > 0 ? (
                <div className="space-y-2.5">
                  {waitingList.map((t, i) => (
                    <div
                      key={t.id}
                      className="flex items-center justify-between gap-3 p-3.5 rounded-lg border-[1.5px] border-[#161513]/80 bg-[#fffdf9]"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-7 h-7 rounded bg-[#161513] text-[#fffdf9] font-mono-ticket text-xs font-bold flex items-center justify-center shrink-0">
                          {i + 1}
                        </span>
                        <span className="font-mono-ticket text-sm font-extrabold shrink-0">
                          {t.number}
                        </span>
                        <div className="truncate">
                          <div className="text-sm font-semibold truncate">{t.customerName}</div>
                          <div className="font-mono-ticket text-[11px] text-[#5c584f]">
                            {t.createdAt}
                          </div>
                        </div>
                      </div>
                      <span className="px-2.5 py-0.5 rounded border border-[#a16207] bg-[#fef3c7]/80 text-[#a16207] font-mono-ticket text-[11px] font-bold">
                        WAITING
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-6 rounded-lg border-[1.5px] border-dashed border-[#161513]/35 text-center text-xs font-mono-ticket text-[#5c584f]">
                  RACK EMPTY · NO WAITING TICKETS
                </div>
              )}
            </div>

            {/* Stamped Log */}
            {historyList.length > 0 && (
              <div className="mt-6 pt-5 border-t border-dashed border-[#161513]/30">
                <h3 className="font-mono-ticket text-[10px] font-bold uppercase tracking-widest text-[#5c584f] mb-3">
                  STAMPED LOG
                </h3>
                <div className="space-y-2">
                  {historyList.slice(0, 5).map((t) => (
                    <div
                      key={t.id}
                      className="flex items-center justify-between text-xs py-1.5 px-2.5 rounded bg-[#f4f1ea]/80"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono-ticket font-bold">{t.number}</span>
                        <span className="text-[#5c584f] font-medium">{t.customerName}</span>
                      </div>
                      <span
                        className={`stamp-badge animate-stamp text-[10px] ${
                          t.status === 'served'
                            ? 'text-[#146349] bg-[#dcfce7]'
                            : 'text-[#5c584f] bg-[#e7e2d7]'
                        }`}
                      >
                        {t.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Service Profile Manager */}
          <div className="lg:col-span-5 space-y-5">
            <div className="ink-card rounded-xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-base font-bold">
                  {editingId ? 'Edit Counter Profile' : 'Register New Counter'}
                </h2>
                {editingId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(null);
                      setForm({ name: '', category: 'Healthcare', location: '', description: '' });
                    }}
                    className="font-mono-ticket text-xs font-bold uppercase text-[#e04420] hover:underline"
                  >
                    Cancel
                  </button>
                )}
              </div>

              <form onSubmit={handleFormSubmit} className="space-y-3.5">
                <div>
                  <label className="block font-mono-ticket text-[10px] font-bold uppercase text-[#5c584f] mb-1">
                    Service Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Kaveri Dental Clinic"
                    className="w-full px-3 py-2 rounded-lg bg-[#fffdf9] border-[1.5px] border-[#161513] text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-mono-ticket text-[10px] font-bold uppercase text-[#5c584f] mb-1">
                      Category
                    </label>
                    <select
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-[#fffdf9] border-[1.5px] border-[#161513] text-sm"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-mono-ticket text-[10px] font-bold uppercase text-[#5c584f] mb-1">
                      Location
                    </label>
                    <input
                      type="text"
                      required
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      placeholder="T. Nagar, Chennai · Floor 1"
                      className="w-full px-3 py-2 rounded-lg bg-[#fffdf9] border-[1.5px] border-[#161513] text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono-ticket text-[10px] font-bold uppercase text-[#5c584f] mb-1">
                    Description
                  </label>
                  <textarea
                    rows={2}
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    placeholder="Walk-in OPD, KYC updates, or token check-ins..."
                    className="w-full px-3 py-2 rounded-lg bg-[#fffdf9] border-[1.5px] border-[#161513] text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="ink-btn w-full py-2.5 px-4 rounded-lg bg-[#161513] hover:bg-[#2c2a27] text-[#fffdf9] font-mono-ticket text-xs font-bold uppercase"
                >
                  {editingId ? 'Save Changes' : 'Create Counter'}
                </button>
              </form>
            </div>

            <div className="ink-card rounded-xl p-5">
              <h3 className="font-display text-sm font-bold mb-3">
                Managed Counters ({services.length})
              </h3>
              <div className="space-y-2.5">
                {services.map((srv) => {
                  const count = tickets.filter(
                    (t) => t.serviceId === srv.id && t.status === 'waiting'
                  ).length;
                  return (
                    <div
                      key={srv.id}
                      className="p-3 rounded-lg border-[1.5px] border-[#161513]/70 bg-[#f9f6ee] flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-bold truncate">{srv.name}</div>
                        <div className="font-mono-ticket text-[11px] text-[#5c584f] truncate">
                          {srv.location} · {count} waiting
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => startEdit(srv)}
                          title="Edit counter"
                          className="p-1.5 rounded-md border border-[#161513]/30 bg-[#fffdf9] hover:bg-[#ede8dd]"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => toggleServiceActive(srv.id)}
                          className={`px-2.5 py-1 rounded-md font-mono-ticket text-[10px] font-bold uppercase border-[1.5px] border-[#161513] ${
                            srv.active
                              ? 'bg-[#dcfce7] text-[#146349]'
                              : 'bg-[#e8e3d8] text-[#5c584f]'
                          }`}
                        >
                          {srv.active ? 'Open' : 'Paused'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}