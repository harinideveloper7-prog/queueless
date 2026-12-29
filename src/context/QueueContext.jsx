import { createContext, useContext, useState, useEffect } from 'react';

const QueueContext = createContext(null);

const INITIAL_SERVICES = [
  {
    id: 'srv-1',
    name: 'Apollo Care Outpatient Clinic',
    category: 'Healthcare',
    location: 'Anna Nagar East, Chennai · Floor 2',
    description: 'General OPD consultations, prescription renewals, and quick nurse check-ins.',
    active: true,
    avgMinutes: 8,
  },
  {
    id: 'srv-2',
    name: 'State Bank of India — Adyar Branch',
    category: 'Banking',
    location: 'LB Road, Adyar, Chennai · Counter 4',
    description: 'Account services, NEFT/RTGS transfers, KYC updates, and loan inquiries.',
    active: true,
    avgMinutes: 6,
  },
  {
    id: 'srv-3',
    name: 'Regional Passport Seva Kendra',
    category: 'Government',
    location: 'Saligramam, Chennai · Hall A',
    description: 'Passport renewals, police clearance certificates, and document verification.',
    active: true,
    avgMinutes: 10,
  },
  {
    id: 'srv-4',
    name: 'Naturals Signature Salon & Studio',
    category: 'Salon',
    location: '100ft Road, Indiranagar, Bengaluru',
    description: 'Walk-in haircuts, styling, and express grooming appointments.',
    active: true,
    avgMinutes: 15,
  },
];

const INITIAL_TICKETS = [
  { id: 't-101', number: 'Q-101', serviceId: 'srv-1', customerName: 'Priya Nair', customerEmail: 'priya.nair@example.in', status: 'served', createdAt: '09:05 AM' },
  { id: 't-102', number: 'Q-102', serviceId: 'srv-1', customerName: 'Karthik Subramanian', customerEmail: 'karthik.s@example.in', status: 'called', createdAt: '09:14 AM' },
  { id: 't-103', number: 'Q-103', serviceId: 'srv-1', customerName: 'Ananya Iyer', customerEmail: 'ananya.iyer@example.in', status: 'waiting', createdAt: '09:20 AM' },
  { id: 't-104', number: 'Q-104', serviceId: 'srv-1', customerName: 'Rohan Deshmukh', customerEmail: 'rohan.d@example.in', status: 'waiting', createdAt: '09:25 AM' },
  { id: 't-105', number: 'Q-105', serviceId: 'srv-2', customerName: 'Meera Krishnan', customerEmail: 'meera.k@example.in', status: 'waiting', createdAt: '09:28 AM' },
  { id: 't-106', number: 'Q-106', serviceId: 'srv-2', customerName: 'Arjun Verma', customerEmail: 'arjun.v@example.in', status: 'served', createdAt: '09:00 AM' },
  { id: 't-107', number: 'Q-107', serviceId: 'srv-3', customerName: 'Divya Menon', customerEmail: 'divya.menon@example.in', status: 'waiting', createdAt: '09:31 AM' },
];

export function QueueProvider({ children }) {
  const [services, setServices] = useState(() => {
    const saved = localStorage.getItem('ql_services');
    return saved ? JSON.parse(saved) : INITIAL_SERVICES;
  });

  const [tickets, setTickets] = useState(() => {
    const saved = localStorage.getItem('ql_tickets');
    return saved ? JSON.parse(saved) : INITIAL_TICKETS;
  });

  const [nextTicketNum, setNextTicketNum] = useState(() => {
    const saved = localStorage.getItem('ql_next_num');
    return saved ? Number(saved) : 108;
  });

  useEffect(() => {
    localStorage.setItem('ql_services', JSON.stringify(services));
  }, [services]);

  useEffect(() => {
    localStorage.setItem('ql_tickets', JSON.stringify(tickets));
  }, [tickets]);

  useEffect(() => {
    localStorage.setItem('ql_next_num', String(nextTicketNum));
  }, [nextTicketNum]);

  const addService = (data) => {
    const newService = {
      id: `srv-${Date.now()}`,
      active: true,
      avgMinutes: 10,
      ...data,
    };
    setServices((prev) => [newService, ...prev]);
    return newService;
  };

  const updateService = (id, data) => {
    setServices((prev) => prev.map((s) => (s.id === id ? { ...s, ...data } : s)));
  };

  const toggleServiceActive = (id) => {
    setServices((prev) =>
      prev.map((s) => (s.id === id ? { ...s, active: !s.active } : s))
    );
  };

  const joinQueue = (serviceId, user) => {
    const existing = tickets.find(
      (t) =>
        t.customerEmail === user.email &&
        (t.status === 'waiting' || t.status === 'called')
    );
    if (existing) {
      return { ok: false, error: `You already hold ticket ${existing.number}. Leave it first.` };
    }

    const newTicket = {
      id: `t-${Date.now()}`,
      number: `Q-${nextTicketNum}`,
      serviceId,
      customerName: user.name,
      customerEmail: user.email,
      status: 'waiting',
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setTickets((prev) => [...prev, newTicket]);
    setNextTicketNum((n) => n + 1);
    return { ok: true, ticket: newTicket };
  };

  const leaveQueue = (ticketId) => {
    setTickets((prev) => prev.filter((t) => t.id !== ticketId));
  };

  const callNext = (serviceId) => {
    const alreadyCalled = tickets.find(
      (t) => t.serviceId === serviceId && t.status === 'called'
    );
    if (alreadyCalled) {
      return { ok: false, error: `Complete ${alreadyCalled.number} before calling next.` };
    }

    const nextWaiting = tickets.find(
      (t) => t.serviceId === serviceId && t.status === 'waiting'
    );
    if (!nextWaiting) {
      return { ok: false, error: 'No waiting customers in this queue.' };
    }

    setTickets((prev) =>
      prev.map((t) => (t.id === nextWaiting.id ? { ...t, status: 'called' } : t))
    );
    return { ok: true, ticket: nextWaiting };
  };

  const markTicketStatus = (ticketId, status) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === ticketId ? { ...t, status } : t))
    );
  };

  const resetDemoData = () => {
    setServices(INITIAL_SERVICES);
    setTickets(INITIAL_TICKETS);
    setNextTicketNum(108);
  };

  return (
    <QueueContext.Provider
      value={{
        services,
        tickets,
        nextTicketNum,
        addService,
        updateService,
        toggleServiceActive,
        joinQueue,
        leaveQueue,
        callNext,
        markTicketStatus,
        resetDemoData,
      }}
    >
      {children}
    </QueueContext.Provider>
  );
}

export function useQueue() {
  return useContext(QueueContext);
}