"use client";

import { neoRaised } from "../dashboard/neoStyles";
import { FiDownload, FiFilter } from "react-icons/fi";

const TransactionsHeader = () => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 className="text-2xl font-black text-gray-900">Transactions</h1>
        <p className="text-sm text-gray-500">
          Monitor charges, payouts, and refunds in one place
        </p>
      </div>
      <div className="flex items-center gap-2 text-sm">
        <button
          className={`${neoRaised} px-4 py-2 rounded-lg flex items-center gap-2 text-gray-700`}
        >
          <FiDownload /> Export CSV
        </button>
        <button className="px-4 py-2 rounded-lg bg-indigo-500 text-white font-semibold flex items-center gap-2">
          <FiFilter /> Quick filter
        </button>
      </div>
    </div>
  );
};

export default TransactionsHeader;
