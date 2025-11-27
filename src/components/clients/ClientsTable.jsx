"use client";

import { statusBadge } from "./clientsData";
import { FiMoreHorizontal } from "react-icons/fi";

const ClientsTable = ({ clients, formatCurrency }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="text-left text-xs uppercase text-gray-500 tracking-wide">
            <th className="pb-2">Client</th>
            <th className="pb-2">Plan</th>
            <th className="pb-2 text-right">Spend</th>
            <th className="pb-2">Last active</th>
            <th className="pb-2 text-right">Status</th>
            <th className="pb-2 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200/60">
          {clients.map((client) => (
            <tr key={client.email} className="text-gray-800">
              <td className="py-3">
                <div className="font-semibold text-gray-900">{client.name}</div>
                <div className="text-xs text-gray-500">{client.email}</div>
              </td>
              <td className="py-3 text-gray-700">{client.plan}</td>
              <td className="py-3 text-right font-semibold">{formatCurrency(client.spend)}</td>
              <td className="py-3 text-gray-600">{client.lastActive}</td>
              <td className="py-3 text-right">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusBadge[client.status] || ""}`}>
                  {client.status}
                </span>
              </td>
              <td className="py-3 text-right">
                <button className="text-gray-500 hover:text-gray-700">
                  <FiMoreHorizontal />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ClientsTable;
