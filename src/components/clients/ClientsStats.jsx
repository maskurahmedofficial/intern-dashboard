"use client";

import { neoCard } from "../dashboard/neoStyles";
import { FiFilter, FiMail, FiUsers } from "react-icons/fi";

const ClientsStats = ({ stats, formatCurrency }) => {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <div className={`p-4 ${neoCard} rounded-2xl`}>
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>Total clients</span>
          <FiUsers />
        </div>
        <div className="mt-2 text-xl font-bold text-gray-900">{stats.count}</div>
        <p className="text-xs text-gray-500 mt-1">{stats.active} active</p>
      </div>
      <div className={`p-4 ${neoCard} rounded-2xl`}>
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>Lifetime value</span>
          <FiMail className="text-indigo-500" />
        </div>
        <div className="mt-2 text-xl font-bold text-gray-900">{formatCurrency(stats.spend)}</div>
        <p className="text-xs text-gray-500 mt-1">Across all plans</p>
      </div>
      <div className={`p-4 ${neoCard} rounded-2xl`}>
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>At risk</span>
          <FiFilter className="text-amber-500" />
        </div>
        <div className="mt-2 text-xl font-bold text-gray-900">{stats.risk}</div>
        <p className="text-xs text-gray-500 mt-1">Churn watchlist</p>
      </div>
    </div>
  );
};

export default ClientsStats;
