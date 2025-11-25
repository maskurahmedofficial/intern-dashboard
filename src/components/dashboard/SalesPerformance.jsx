import { FiMoreVertical } from "react-icons/fi";
import LegendDot from "./LegendDot";

const SalesArea = () => {
  const layers = [
    {
      colors: ["#f9a8d4", "#f472b6", "#fb7185"],
      shape: "0% 90%, 8% 72%, 18% 82%, 28% 40%, 38% 68%, 50% 36%, 62% 68%, 75% 32%, 90% 60%, 100% 45%, 100% 100%, 0% 100%",
    },
    {
      colors: ["#7dd3fc", "#38bdf8", "#0ea5e9"],
      shape: "0% 92%, 10% 70%, 22% 82%, 32% 48%, 42% 56%, 54% 32%, 66% 70%, 80% 40%, 92% 65%, 100% 50%, 100% 100%, 0% 100%",
    },
    {
      colors: ["#c7d2fe", "#a5b4fc", "#818cf8"],
      shape: "0% 94%, 12% 76%, 26% 56%, 36% 78%, 48% 46%, 60% 74%, 72% 52%, 86% 72%, 100% 60%, 100% 100%, 0% 100%",
    },
  ];

  return (
    <div className="relative mt-8 h-72 overflow-hidden rounded-2xl bg-gradient-to-br from-slate-50 to-white">
      {layers.map((layer, idx) => (
        <div
          key={idx}
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(90deg, ${layer.colors.join(", ")})`,
            clipPath: `polygon(${layer.shape})`,
          }}
        />
      ))}
      <div className="absolute inset-0 rounded-2xl border border-slate-100" />
    </div>
  );
};

const SalesPerformance = () => {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm border border-slate-100">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-wide text-gray-400">
            Sales Performance
          </p>
          <div className="mt-2 flex items-center gap-4 text-sm font-medium text-gray-600">
            <div className="flex items-center gap-2">
              <LegendDot color="bg-rose-400" /> Completed
            </div>
            <div className="flex items-center gap-2">
              <LegendDot color="bg-indigo-400" /> Pending
            </div>
            <div className="flex items-center gap-2">
              <LegendDot color="bg-sky-400" /> Unpaid
            </div>
            <div className="flex items-center gap-2">
              <LegendDot color="bg-purple-400" /> Delivered
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3 text-sm text-gray-500">
          <button className="rounded-full bg-gray-100 px-3 py-1">Today&apos;s</button>
          <button className="rounded-full bg-indigo-50 px-3 py-1 text-indigo-600 font-medium">
            Monthly
          </button>
          <FiMoreVertical />
        </div>
      </div>
      <SalesArea />
      <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
        {["Jan", "Feb", "Mar", "Apr", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map(
          (month) => (
            <span key={month}>{month}</span>
          )
        )}
      </div>
    </div>
  );
};

export default SalesPerformance;
