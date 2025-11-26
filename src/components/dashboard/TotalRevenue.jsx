import { FiMoreVertical } from "react-icons/fi";
import LegendDot from "./LegendDot";
import { neoCard, neoRaised } from "./neoStyles";

const RevenueWaves = () => {
  const waves = [
    {
      colors: ["#f9a8d4", "#f472b6", "#fb7185"],
      points: "0% 80%, 15% 55%, 30% 78%, 45% 48%, 60% 75%, 75% 40%, 90% 68%, 100% 52%, 100% 100%, 0% 100%",
    },
    {
      colors: ["#c7d2fe", "#a5b4fc", "#818cf8"],
      points: "0% 82%, 12% 66%, 28% 52%, 44% 70%, 60% 45%, 76% 72%, 90% 38%, 100% 55%, 100% 100%, 0% 100%",
    },
  ];

  return (
    <div className="relative mt-6 h-44 overflow-hidden rounded-2xl bg-[#f1f3f8] shadow-[inset_8px_8px_18px_rgba(200,205,217,0.55),inset_-8px_-8px_18px_rgba(255,255,255,0.96)]">
      {waves.map((wave, idx) => (
        <div
          key={idx}
          className="absolute inset-0 opacity-90"
          style={{
            backgroundImage: `linear-gradient(90deg, ${wave.colors.join(", ")})`,
            clipPath: `polygon(${wave.points})`,
          }}
        />
      ))}
    </div>
  );
};

const TotalRevenue = () => {
  return (
    <div className={`${neoCard} p-5`}>
      <div className="flex items-center justify-between">
        <p className="text-xs uppercase tracking-wide text-gray-400">Total Revenue</p>
        <div className={`p-2 rounded-full cursor-pointer ${neoRaised}`}>
          <FiMoreVertical className="text-gray-500" />
        </div>
      </div>
      <RevenueWaves />
      <div className="mt-4 space-y-2 text-xs text-gray-600">
        <div className="flex items-center gap-2">
          <LegendDot color="bg-rose-400" />
          Direct
        </div>
        <div className="flex items-center gap-2">
          <LegendDot color="bg-indigo-400" />
          Social
        </div>
        <p className="mt-3 text-gray-500">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
          incididunt.
        </p>
      </div>
    </div>
  );
};

export default TotalRevenue;
