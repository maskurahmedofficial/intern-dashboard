"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  FiChevronDown,
  FiFilter,
  FiMoreVertical,
  FiCalendar,
} from "react-icons/fi";
import { neoCard, neoRaised } from "../dashboard/neoStyles";

const statusColor = {
  Delivered: "bg-emerald-500",
  Pending: "bg-amber-400",
  Canceled: "bg-rose-500",
};

const orders = [
  {
    id: "#25413",
    customer: "Jerome Bell",
    payment: "American Express",
    date: "17 Oct, 2022",
    status: "Delivered",
    total: "$106.58",
    avatar: "/avatar/Avatar1.png",
  },
  {
    id: "#25413",
    customer: "Cody Fisher",
    payment: "PayPal",
    date: "1 Feb, 2022",
    status: "Pending",
    total: "$710.68",
    avatar: "/avatar/Avatar2.png",
  },
  {
    id: "#25413",
    customer: "Wade Warren",
    payment: "Check",
    date: "8 Sep, 2022",
    status: "Delivered",
    total: "$406.27",
    avatar: "/avatar/Avatar3.png",
  },
  {
    id: "#25413",
    customer: "Savannah Nguyen",
    payment: "PayPal",
    date: "17 Oct, 2022",
    status: "Canceled",
    total: "$943.65",
    avatar: "/avatar/Avatar4.png",
  },
  {
    id: "#25413",
    customer: "Savannah Nguyen",
    payment: "Visa",
    date: "21 Sep, 2022",
    status: "Canceled",
    total: "$943.65",
    avatar: "/avatar/Avatar4.png",
  },
  {
    id: "#25413",
    customer: "Savannah Nguyen",
    payment: "Cash",
    date: "21 Sep, 2022",
    status: "Canceled",
    total: "$943.65",
    avatar: "/avatar/Avatar4.png",
  },
  {
    id: "#25413",
    customer: "Kathryn Murphy",
    payment: "Visa",
    date: "22 Oct, 2022",
    status: "Delivered",
    total: "$450.54",
    avatar: "/avatar/Avatar5.png",
  },
  {
    id: "#25413",
    customer: "Kathryn Murphy",
    payment: "MasterCard",
    date: "8 Sep, 2022",
    status: "Delivered",
    total: "$450.54",
    avatar: "/avatar/Avatar5.png",
  },
  {
    id: "#25413",
    customer: "Kathryn Murphy",
    payment: "American Express",
    date: "21 Sep, 2022",
    status: "Delivered",
    total: "$450.54",
    avatar: "/avatar/Avatar5.png",
  },
  {
    id: "#25413",
    customer: "Eleanor Pena",
    payment: "PayPal",
    date: "17 Oct, 2022",
    status: "Pending",
    total: "$219.78",
    avatar: "/avatar/Avatar6.png",
  },
  {
    id: "#25413",
    customer: "Ronald Richards",
    payment: "Visa",
    date: "24 May, 2022",
    status: "Pending",
    total: "$219.78",
    avatar: "/avatar/Avatar2.png",
  },
  {
    id: "#25413",
    customer: "Jerome Bell",
    payment: "Visa",
    date: "24 May, 2022",
    status: "Pending",
    total: "$219.78",
    avatar: "/avatar/Avatar1.png",
  },
  {
    id: "#25413",
    customer: "Floyd Miles",
    payment: "Cash",
    date: "21 Sep, 2022",
    status: "Canceled",
    total: "$576.28",
    avatar: "/avatar/Avatar3.png",
  },
  {
    id: "#25413",
    customer: "Ralph Edwards",
    payment: "American Express",
    date: "24 May, 2022",
    status: "Canceled",
    total: "$576.28",
    avatar: "/avatar/Avatar4.png",
  },
  {
    id: "#25413",
    customer: "Guy Hawkins",
    payment: "American Express",
    date: "17 Oct, 2022",
    status: "Canceled",
    total: "$576.28",
    avatar: "/avatar/Avatar6.png",
  },
];

const columnsTemplate = "70px 1.8fr 1.4fr 1fr 1fr 0.9fr 0.6fr";

const statusOptions = ["all", "Delivered", "Pending", "Canceled"];

const OrdersList = () => {
  const [statusFilter, setStatusFilter] = useState("all");
  const [openActionId, setOpenActionId] = useState(null);
  const [page, setPage] = useState(1);
  const itemsPerPage = 10;
  const router = useRouter();

  useEffect(() => {
    setPage(1);
  }, [statusFilter]);

  const filteredOrders = useMemo(
    () =>
      statusFilter === "all"
        ? orders
        : orders.filter((order) => order.status === statusFilter),
    [statusFilter]
  );

  const totalPages = Math.max(
    1,
    Math.ceil(filteredOrders.length / itemsPerPage)
  );

  const pagedOrders = useMemo(() => {
    const start = (page - 1) * itemsPerPage;
    return filteredOrders.slice(start, start + itemsPerPage);
  }, [filteredOrders, page]);

  const pageNumbers = Array.from({ length: totalPages }, (_, idx) => idx + 1);

  const goToPage = (num) => {
    setPage(Math.min(Math.max(num, 1), totalPages));
    setOpenActionId(null);
  };

  return (
    <section className="space-y-5 text-gray-800">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-black text-gray-900">Orders List</h1>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <span className="flex items-center gap-1 cursor-pointer">Home</span>
          <FiChevronDown size={12} className="rotate-[-90deg]" />
          <span className="font-semibold text-indigo-600">Order List</span>
        </div>
      </div>

      <div className={`grid gap-3 md:grid-cols-4 ${neoCard} p-4`}>
        <div className="flex flex-col gap-1 text-sm text-gray-600">
          <span className="text-xs uppercase tracking-wide text-gray-400">
            Category
          </span>
          <div
            className={`flex items-center justify-between rounded-xl px-3 py-2 ${neoRaised} cursor-pointer`}
          >
            <span>All Category</span>
            <FiChevronDown size={16} className="text-gray-400" />
          </div>
        </div>
        <div className="flex flex-col gap-1 text-sm text-gray-600">
          <span className="text-xs uppercase tracking-wide text-gray-400">
            Date
          </span>
          <div
            className={`flex items-center gap-2 rounded-xl px-3 py-2 ${neoRaised}`}
          >
            <FiCalendar size={16} className="text-gray-500" />
            <input
              type="date"
              className="flex-1 bg-transparent outline-none text-sm"
            />
          </div>
        </div>
        <div className="flex flex-col gap-1 text-sm text-gray-600">
          <span className="text-xs uppercase tracking-wide text-gray-400">
            Status
          </span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className={`rounded-xl px-3 py-2 bg-transparent text-sm ${neoRaised} cursor-pointer`}
          >
            {statusOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt === "all" ? "All status" : opt}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-end">
          <button
            className={`w-full rounded-xl px-3 py-2 text-sm font-semibold text-gray-700 flex items-center justify-center gap-2 ${neoRaised} cursor-pointer`}
          >
            <FiFilter />
            Filters
          </button>
        </div>
      </div>

      <div className={`${neoCard} overflow-hidden`}>
        <div
          className={`flex items-center justify-between px-4 py-3 text-sm font-semibold text-gray-700 ${neoRaised}`}
        >
          <span>Recent Orders</span>
          <FiMoreVertical className="text-gray-500 cursor-pointer" />
        </div>

        <div
          className="grid items-center px-4 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500 border-y border-slate-200"
          style={{ gridTemplateColumns: columnsTemplate }}
        >
          <div className="flex items-center gap-2">Order ID</div>
          <div>Customer name</div>
          <div>Payment Method</div>
          <div>Date</div>
          <div>Status</div>
          <div>Total</div>
          <div className="text-right">Actions</div>
        </div>

        <div className="divide-y divide-slate-200">
          {pagedOrders.map((order, idx) => {
            const linkId = `${order.id.replace("#", "")}-${
              (page - 1) * itemsPerPage + idx + 1
            }`;
            const rowId = `${order.id}-${order.customer}-${idx}`;
            return (
              <div
                key={rowId}
                className="relative grid items-center px-4 py-3 text-sm text-gray-700 hover:bg-white/50 transition cursor-pointer"
                style={{ gridTemplateColumns: columnsTemplate }}
                onClick={() => router.push(`/orders/${linkId}`)}
              >
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="accent-indigo-500 cursor-pointer"
                    onClick={(e) => e.stopPropagation()}
                  />
                  <span className="font-semibold text-gray-900">
                    {order.id}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Image
                    src={order.avatar}
                    alt={order.customer}
                    width={32}
                    height={32}
                    className="h-8 w-8 rounded-full object-cover"
                  />
                  <span className="font-semibold">{order.customer}</span>
                </div>
                <div className="text-gray-600">{order.payment}</div>
                <div className="text-gray-600">{order.date}</div>
                <div className="flex items-center gap-2">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      statusColor[order.status] || "bg-slate-300"
                    }`}
                  />
                  <span className="font-medium">{order.status}</span>
                </div>
                <div className="font-semibold text-gray-900">{order.total}</div>
                <div className="flex justify-end">
                  <button
                    onClick={() =>
                      setOpenActionId(openActionId === rowId ? null : rowId)
                    }
                    className="p-2 rounded-full cursor-pointer hover:bg-slate-100"
                    aria-label="Open actions"
                    onMouseDown={(e) => e.stopPropagation()}
                    onClickCapture={(e) => e.stopPropagation()}
                  >
                    <FiMoreVertical className="text-gray-500" />
                  </button>
                  {openActionId === rowId && (
                    <div
                      className={`absolute right-3 top-12 w-32 ${neoCard} p-2 text-sm text-gray-700 z-10`}
                    >
                      {["View details", "Pending", "Completed", "Cancel"].map(
                        (item) => (
                          <button
                            key={item}
                            className={`w-full text-left px-2 py-1 rounded-md hover:bg-slate-100 cursor-pointer ${
                              item === "Cancel" ? "text-rose-600" : ""
                            }`}
                          >
                            {item}
                          </button>
                        )
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between px-4 py-3 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            {pageNumbers.map((num) => (
              <button
                key={num}
                onClick={() => goToPage(num)}
                className={`h-9 w-9 rounded-xl font-semibold cursor-pointer ${
                  num === page
                    ? `${neoRaised} text-indigo-600`
                    : `${neoRaised} text-gray-700 hover:shadow-[8px_8px_18px_rgba(200,205,217,0.55),-8px_-8px_18px_rgba(255,255,255,0.96)]`
                }`}
              >
                {num}
              </button>
            ))}
          </div>
          <button
            onClick={() => goToPage(page + 1)}
            disabled={page === totalPages}
            className={`h-9 px-4 rounded-xl font-semibold text-gray-500 ${neoRaised} cursor-pointer disabled:opacity-50`}
          >
            Next →
          </button>
        </div>
      </div>
    </section>
  );
};

export default OrdersList;
