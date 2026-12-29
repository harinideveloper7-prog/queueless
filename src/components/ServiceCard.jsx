import { MapPin } from 'lucide-react';

export default function ServiceCard({ service, waitingCount, myTicket, onJoin }) {
  const isJoinedHere = myTicket && myTicket.serviceId === service.id;

  return (
    <article className="ink-card ink-card-interactive rounded-xl p-5 flex flex-col justify-between gap-4">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="px-2 py-0.5 rounded font-mono-ticket text-[10px] font-bold uppercase tracking-wider bg-[#ede8dd] border border-[#161513]/20">
            {service.category}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 font-mono-ticket text-[11px] font-bold uppercase ${
              service.active ? 'text-[#146349]' : 'text-[#8b867a]'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                service.active ? 'bg-[#146349] beacon-dot text-[#146349]' : 'bg-[#a8a296]'
              }`}
            />
            {service.active ? 'Open' : 'Paused'}
          </span>
        </div>

        <h3 className="font-display text-lg font-bold leading-snug">{service.name}</h3>
        <p className="text-xs text-[#5c584f] flex items-center gap-1.5 mt-1.5">
          <MapPin className="w-3.5 h-3.5 shrink-0" />
          <span>{service.location}</span>
        </p>
        <p className="text-xs text-[#4b4840] mt-3 leading-relaxed">{service.description}</p>
      </div>

      <div>
        <div className="perforation mb-4" />
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="font-mono-ticket text-sm font-extrabold">{waitingCount} IN LINE</div>
            <div className="font-mono-ticket text-[11px] text-[#5c584f]">
              EST ~{Math.max(1, waitingCount + 1) * service.avgMinutes} MIN
            </div>
          </div>

          <button
            onClick={() => onJoin(service.id)}
            disabled={!service.active || isJoinedHere}
            className={`ink-btn px-3.5 py-2 rounded-lg font-mono-ticket text-xs font-bold uppercase tracking-wide ${
              isJoinedHere
                ? 'bg-[#dcfce7] text-[#146349] cursor-default'
                : !service.active
                ? 'bg-[#e8e3d8] text-[#8b867a] cursor-not-allowed opacity-70'
                : 'bg-[#e04420] hover:bg-[#bf3415] text-[#fffdf9]'
            }`}
          >
            {isJoinedHere ? `HOLDING ${myTicket.number}` : service.active ? 'Take Ticket' : 'Closed'}
          </button>
        </div>
      </div>
    </article>
  );
}