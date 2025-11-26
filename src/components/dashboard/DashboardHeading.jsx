import { CiCalendarDate } from "react-icons/ci";
import { neoCard } from "./neoStyles";

const DashboardHeading = () => {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-gray-400">dashboard</p>
        <h1 className="text-3xl font-black text-gray-900">Dashboard</h1>
      </div>
      <div className={`flex items-center gap-3 px-4 py-3 ${neoCard} cursor-pointer`}>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-500">
          <CiCalendarDate size={24} />
        </div>
        <div>
          <p className="text-xs uppercase tracking-wide text-gray-400">Date range</p>
          <p className="text-sm font-semibold">Feb 15, 2025 - Feb 21, 2025</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardHeading;
