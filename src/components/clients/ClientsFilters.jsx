"use client";

import { neoInset } from "../dashboard/neoStyles";
import { FiSearch } from "react-icons/fi";

const ClientsFilters = ({
  statusFilter,
  onStatusChange,
  query,
  onQueryChange,
  totalCount,
  filteredCount,
}) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2 text-sm text-gray-600">
        <div className={`flex items-center gap-2 px-3 py-2 rounded-xl ${neoInset}`}>
          <FiSearch className="text-gray-400" />
          <input
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search by name or email"
            className="bg-transparent outline-none text-sm w-48"
          />
        </div>
        <div className={`flex items-center gap-2 px-3 py-2 rounded-xl ${neoInset}`}>
          <span className="text-xs uppercase text-gray-500 font-semibold">Status</span>
          <select
            value={statusFilter}
            onChange={(e) => onStatusChange(e.target.value)}
            className="bg-transparent outline-none text-sm cursor-pointer"
          >
            <option value="all">All</option>
            <option value="Active">Active</option>
            <option value="Churn Risk">Churn Risk</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>
      <div className="text-xs text-gray-500">
        Showing {filteredCount} of {totalCount} clients
      </div>
    </div>
  );
};

export default ClientsFilters;
