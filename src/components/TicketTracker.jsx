import { MapPin, BellRing, ArrowLeft, Printer } from 'lucide-react';

export default function TicketTracker({ ticket, service, waitingQueue, nextTicketNum, onLeave }) {
  if (!ticket) {
    return (
      <section className="mb-8 bg-[#fffdf9] border-[1.5px] border-dashed border-[#161513]/50 rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-[#ede8dd] border-[1.5px] border-[#161513] flex items-center justify-center shrink-0">
            <Printer className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display text-sm font-bold">Ticket dispenser ready</h2>
            <p className="text-xs text-[#5c584f]">
              Click <strong>Take Ticket</strong> on any open counter below to print your live stub.
            </p>
          </div>
        </div>
        <span className="font-mono-ticket text-[11px] font-bold uppercase tracking-widest text-[#5c584f]">
          NEXT: Q-{nextTicketNum}
        </span>
      </section>
    );
  }

  const isCalled = ticket.status === 'called';
  const indexInLine = waitingQueue.findIndex((t) => t.id === ticket.id);
  const position = isCalled ? 0 : indexInLine + 1;
  const peopleAhead = isCalled ? 0 : Math.max(0, indexInLine);
  const estWait = isCalled ? 'COUNTER OPEN' : `~${(peopleAhead + 1) * (service?.avgMinutes || 8)} MIN`;

  return (
    <section className="mb-8">
      <div className="h-3 mx-3 bg-[#161513] rounded-t-md flex items-center justify-center">
        <div className="w-24 h-1 rounded-full bg-[#3a3732]" />
      </div>

      <div key={ticket.id} className="ticket-stub rounded-b-xl p-5 sm:p-6 animate-dispense">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3 flex-wrap">
              <span
                className={`inline-flex items-center gap-2 font-mono-ticket text-[11px] font-bold uppercase tracking-widest ${
                  isCalled ? 'text-[#e04420]' : 'text-[#146349]'
                }`}
              >
                <span
                  className={`beacon-dot w-2 h-2 rounded-full ${
                    isCalled ? 'bg-[#e04420] text-[#e04420]' : 'bg-[#146349] text-[#146349]'
                  }`}
                />
                {isCalled ? 'NOW CALLING YOUR NUMBER' : 'ACTIVE PAPER TICKET'}
              </span>
              <span className="font-mono-ticket text-[11px] text-[#5c584f]">
                ISSUED {ticket.createdAt}
              </span>
            </div>

            <h2 className="font-display text-2xl font-bold leading-tight">{service?.name}</h2>
            <p className="text-xs text-[#5c584f] flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>{service?.location}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div>
              <div className="font-mono-ticket text-[10px] font-bold uppercase tracking-widest text-[#5c584f] mb-1">
                Ticket No.
              </div>
              <div className="flex items-center gap-1">
                {ticket.number.split('').map((ch, idx) => (
                  <span
                    key={idx}
                    style={{ animationDelay: `${idx * 45}ms` }}
                    className="split-flap animate-flap font-mono-ticket font-extrabold text-xl w-8 h-11"
                  >
                    {ch}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div className="px-3 py-2 rounded-lg bg-[#f4f1ea] border border-[#161513]/25 text-center min-w-[74px]">
                <div className="font-mono-ticket text-[10px] font-bold uppercase text-[#5c584f]">Pos</div>
                <div className="font-mono-ticket text-lg font-extrabold">{isCalled ? 'NOW' : `#${position}`}</div>
              </div>
              <div className="px-3 py-2 rounded-lg bg-[#f4f1ea] border border-[#161513]/25 text-center min-w-[74px]">
                <div className="font-mono-ticket text-[10px] font-bold uppercase text-[#5c584f]">Ahead</div>
                <div className="font-mono-ticket text-lg font-extrabold">{peopleAhead}</div>
              </div>
              <div className="px-3 py-2 rounded-lg bg-[#f4f1ea] border border-[#161513]/25 text-center min-w-[90px]">
                <div className="font-mono-ticket text-[10px] font-bold uppercase text-[#5c584f]">Wait</div>
                <div className="font-mono-ticket text-xs font-extrabold text-[#e04420] mt-1">{estWait}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="perforation my-5" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-mono-ticket text-[10px] font-bold uppercase tracking-widest text-[#5c584f]">
              LINEUP:
            </span>
            <div className="px-2.5 h-8 rounded-md border-[1.5px] border-[#161513] bg-[#161513] text-[#fffdf9] font-mono-ticket text-[10px] font-bold flex items-center gap-1.5">
              <BellRing className="w-3 h-3 text-[#e04420]" /> DESK
            </div>
            <ArrowLeft className="w-3.5 h-3.5 text-[#5c584f]" />
            {Array.from({ length: Math.min(peopleAhead, 5) }, (_, i) => (
              <div
                key={i}
                className="w-8 h-8 rounded-md border-[1.5px] border-[#161513] bg-[#ede8dd] text-[#5c584f] font-mono-ticket text-xs font-bold flex items-center justify-center"
              >
                {i + 1}
              </div>
            ))}
            <div
              className="px-3 h-8 rounded-md border-[1.5px] border-[#161513] bg-[#e04420] text-[#fffdf9] font-mono-ticket text-xs font-extrabold flex items-center"
              style={{ boxShadow: '2px 2px 0 #161513' }}
            >
              YOU ({ticket.number})
            </div>
          </div>

          <button
            onClick={() => onLeave(ticket.id)}
            className="px-3 py-1.5 rounded-lg border-[1.5px] border-[#161513] bg-[#fffdf9] hover:bg-[#fee2e2] hover:text-[#b91c1c] font-mono-ticket text-xs font-bold uppercase transition"
          >
            Tear & Leave
          </button>
        </div>
      </div>
    </section>
  );
}