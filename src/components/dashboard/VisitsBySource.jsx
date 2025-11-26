import { FiMoreVertical } from "react-icons/fi";
import LegendDot from "./LegendDot";
import { neoCard, neoRaised } from "./neoStyles";

const sources = [
  { label: "Direct", color: "bg-indigo-500" },
  { label: "Social", color: "bg-purple-500" },
  { label: "Email", color: "bg-amber-500" },
  { label: "Other", color: "bg-emerald-500" },
];

const VisitsBySource = () => {
  return (
    <div className={`${neoCard} p-5`}>
      <div className="flex items-center justify-between">
        <p className="text-xs uppercase tracking-wide text-gray-400">
          Visits by Source
        </p>
        <div className={`p-2 rounded-full cursor-pointer ${neoRaised}`}>
          <FiMoreVertical className="text-gray-500" />
        </div>
      </div>

      <div className="flex flex-col items-center mt-4">
        <div className="relative h-40 w-40">
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-rose-400 via-indigo-400 to-yellow-400" />
          <div className="absolute inset-3 rounded-full bg-[#f1f3f8] shadow-[inset_6px_6px_14px_rgba(200,205,217,0.6),inset_-6px_-6px_14px_rgba(255,255,255,0.96)]" />
          <div className="absolute inset-8 rounded-full bg-[#f1f3f8] flex items-center justify-center font-bold text-4xl text-gray-800 shadow-[inset_6px_6px_14px_rgba(200,205,217,0.6),inset_-6px_-6px_14px_rgba(255,255,255,0.96)]">
            52%
          </div>
        </div>
        <p className="mt-3 text-center text-xs text-gray-500">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
          incididunt.
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3 text-xs text-gray-600">
          {sources.map((item) => (
            <div key={item.label} className="flex items-center gap-2">
              <LegendDot color={item.color} />
              {item.label}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VisitsBySource;
