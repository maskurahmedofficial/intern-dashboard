"use client";

import { neoRaised } from "../dashboard/neoStyles";
import { FiFilter, FiUserPlus } from "react-icons/fi";

const ClientsHeader = () => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 className="text-2xl font-black text-gray-900">Clients</h1>
        <p className="text-sm text-gray-500">
          Manage relationships, plans, and engagement
        </p>
      </div>
      <div className="flex items-center gap-2 text-sm">
        <button
          className={`${neoRaised} px-4 py-2 rounded-lg flex items-center gap-2 text-gray-700`}
        >
          <FiFilter /> Segment
        </button>
        <button className="px-4 py-2 rounded-lg bg-indigo-500 text-white font-semibold flex items-center gap-2">
          <FiUserPlus /> New client
        </button>
      </div>
    </div>
  );
};

export default ClientsHeader;
