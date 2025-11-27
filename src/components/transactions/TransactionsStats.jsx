"use client";

import { neoCard } from "../dashboard/neoStyles";
import { FiArrowDownLeft, FiArrowUpRight, FiTrendingUp } from "react-icons/fi";

const TransactionsStats = ({ stats, formatCurrency }) => {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <div className={`p-4 ${neoCard} rounded-2xl`}>
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>Total volume</span>
          <FiTrendingUp />
        </div>
        <div className="mt-2 text-xl font-bold text-gray-900">{formatCurrency(stats.volume)}</div>
        <p className="text-xs text-gray-500 mt-1">{stats.count} total transactions</p>
      </div>
      <div className={`p-4 ${neoCard} rounded-2xl`}>
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>Completed</span>
          <FiArrowUpRight className="text-emerald-500" />
        </div>
        <div className="mt-2 text-xl font-bold text-gray-900">{stats.completed} cleared</div>
        <p className="text-xs text-gray-500 mt-1">Across charges and payouts</p>
      </div>
      <div className={`p-4 ${neoCard} rounded-2xl`}>
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>Payout volume</span>
          <FiArrowDownLeft className="text-indigo-500" />
        </div>
        <div className="mt-2 text-xl font-bold text-gray-900">{formatCurrency(stats.payouts)}</div>
        <p className="text-xs text-gray-500 mt-1">Sent to bank accounts</p>
      </div>
    </div>
  );
};

export default TransactionsStats;
