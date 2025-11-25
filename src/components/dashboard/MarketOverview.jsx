import { FiMoreVertical } from "react-icons/fi";

const MarketBars = () => {
  const bars = [46, 42, 52, 44, 60, 64, 70];
  return (
    <div className="flex items-end gap-3 h-40 mt-6 px-1">
      {bars.map((h, idx) => (
        <div
          key={idx}
          className={`w-6 rounded-full bg-gradient-to-t ${
            idx >= 5 ? "from-indigo-500 to-indigo-300" : "from-slate-200 to-slate-100"
          }`}
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  );
};

const MarketOverview = () => {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm border border-slate-100">
      <div className="flex items-center justify-between">
        <p className="text-xs uppercase tracking-wide text-gray-400">
          Market Overview
        </p>
        <FiMoreVertical className="text-gray-500" />
      </div>
      <MarketBars />
      <div className="mt-4 flex justify-between text-xs text-gray-500 px-1">
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>
    </div>
  );
};

export default MarketOverview;
