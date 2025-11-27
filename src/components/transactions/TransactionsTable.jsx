"use client";

import { statusBadge } from "./transactionsData";

const TransactionsTable = ({ transactions, formatCurrency }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="text-left text-xs uppercase text-gray-500 tracking-wide">
            <th className="pb-2">ID</th>
            <th className="pb-2">Customer</th>
            <th className="pb-2">Type</th>
            <th className="pb-2">Method</th>
            <th className="pb-2">Date</th>
            <th className="pb-2 text-right">Amount</th>
            <th className="pb-2 text-right">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200/60">
          {transactions.map((txn) => (
            <tr key={txn.id} className="text-gray-800">
              <td className="py-3 font-semibold text-gray-900">{txn.id}</td>
              <td className="py-3">{txn.customer}</td>
              <td className="py-3 text-gray-600">{txn.type}</td>
              <td className="py-3 text-gray-600">{txn.method}</td>
              <td className="py-3 text-gray-600">{txn.date}</td>
              <td className="py-3 text-right font-semibold">{formatCurrency(txn.amount)}</td>
              <td className="py-3 text-right">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusBadge[txn.status] || ""}`}>
                  {txn.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionsTable;
