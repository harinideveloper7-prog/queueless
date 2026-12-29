export default function StatCard({ label, value, valueColor = 'text-[#161513]', iconBg, icon }) {
    return (
      <div className="ink-card rounded-xl p-5 flex items-center justify-between">
        <div>
          <p className="font-mono-ticket text-[11px] font-bold uppercase tracking-wider text-[#5c584f]">
            {label}
          </p>
          <p className={`font-mono-ticket text-3xl font-extrabold mt-1 ${valueColor}`}>
            {String(value).padStart(2, '0')}
          </p>
        </div>
        <div
          className={`w-11 h-11 rounded-lg border-[1.5px] border-[#161513] flex items-center justify-center ${iconBg}`}
        >
          {icon}
        </div>
      </div>
    );
  }