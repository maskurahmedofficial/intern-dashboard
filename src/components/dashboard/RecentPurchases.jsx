import { FiMoreVertical } from "react-icons/fi";
import { neoCard, neoRaised } from "./neoStyles";

const purchases = [
  {
    product: "MacBook Pro",
    orderId: "#25413",
    date: "Aug 5th, 2021",
    customer: "Bessie Cooper",
    status: "Delivered",
    amount: "$400.00",
    statusColor: "bg-emerald-500",
  },
  {
    product: "iPhone 11 Pro",
    orderId: "#25413",
    date: "Aug 5th, 2021",
    customer: "Annette Black",
    status: "Pending",
    amount: "$200.00",
    statusColor: "bg-amber-500",
  },
  {
    product: "Oppo A20",
    orderId: "#25413",
    date: "Aug 5th, 2021",
    customer: "Bessie Cooper",
    status: "Delivered",
    amount: "$250.00",
    statusColor: "bg-emerald-500",
  },
  {
    product: "MacBook Pro",
    orderId: "#25413",
    date: "Aug 5th, 2021",
    customer: "Kristin Watson",
    status: "Canceled",
    amount: "$400.00",
    statusColor: "bg-rose-500",
  },
  {
    product: "MacBook Air",
    orderId: "#25413",
    date: "Aug 5th, 2021",
    customer: "Esther Howard",
    status: "Delivered",
    amount: "$100.00",
    statusColor: "bg-emerald-500",
  },
  {
    product: "Samsung A50",
    orderId: "#25413",
    date: "Aug 5th, 2021",
    customer: "Jerome Bell",
    status: "Pending",
    amount: "$150.00",
    statusColor: "bg-amber-500",
  },
  {
    product: "MacBook Air",
    orderId: "#25413",
    date: "Aug 5th, 2021",
    customer: "Brooklyn",
    status: "Canceled",
    amount: "$150.00",
    statusColor: "bg-rose-500",
  },
];

const RecentPurchases = () => {
  return (
    <div className={`${neoCard} p-5`}>
      <div className="flex items-center justify-between">
        <p className="text-xs uppercase tracking-wide text-gray-400">Recent Purchases</p>
        <div className={`p-2 rounded-full cursor-pointer ${neoRaised}`}>
          <FiMoreVertical className="text-gray-500" />
        </div>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="min-w-full text-sm text-left">
          <thead className="text-xs uppercase tracking-wide text-gray-400">
            <tr className="border-b border-slate-100">
              <th className="py-3 pr-6">
                <input type="checkbox" className="accent-indigo-500" />
              </th>
              <th className="py-3 pr-6">Products</th>
              <th className="py-3 pr-6">Order ID</th>
              <th className="py-3 pr-6">Date</th>
              <th className="py-3 pr-6">Customer name</th>
              <th className="py-3 pr-6">Status</th>
              <th className="py-3 pr-6">Amount</th>
              <th className="py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {purchases.map((row) => (
              <tr key={`${row.product}-${row.customer}`} className="text-gray-700">
                <td className="py-3 pr-6">
                  <input type="checkbox" className="accent-indigo-500" />
                </td>
                <td className="py-3 pr-6 font-medium">{row.product}</td>
                <td className="py-3 pr-6 text-gray-500">{row.orderId}</td>
                <td className="py-3 pr-6 text-gray-500">{row.date}</td>
                <td className="py-3 pr-6 text-gray-500">{row.customer}</td>
                <td className="py-3 pr-6">
                  <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold text-gray-700 ${neoRaised}`}>
                    <span className={`h-2 w-2 rounded-full ${row.statusColor}`} />
                    {row.status}
                  </span>
                </td>
                <td className="py-3 pr-6 font-semibold">{row.amount}</td>
                <td className="py-3 text-right text-gray-400 pr-4">
                  <div className={`inline-flex p-2 rounded-full cursor-pointer ${neoRaised}`}>
                    <FiMoreVertical />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentPurchases;
