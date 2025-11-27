"use client";

import { useMemo, useState } from "react";
import { neoCard, neoInset, neoRaised } from "../dashboard/neoStyles";
import {
  FiFilter,
  FiMail,
  FiMoreHorizontal,
  FiSearch,
  FiUserPlus,
  FiUsers,
} from "react-icons/fi";

const clientsData = [
  {
    name: "Courtney Henry",
    email: "courtney.henry@example.com",
    plan: "Premium",
    status: "Active",
    spend: 12890,
    lastActive: "Jan 18, 2024",
  },
  {
    name: "Leslie Alexander",
    email: "leslie.alexander@example.com",
    plan: "Standard",
    status: "Active",
    spend: 6540,
    lastActive: "Jan 17, 2024",
  },
  {
    name: "Savannah Nguyen",
    email: "savannah.nguyen@example.com",
    plan: "Premium",
    status: "Churn Risk",
    spend: 4890,
    lastActive: "Dec 28, 2023",
  },
  {
    name: "Jenny Wilson",
    email: "jenny.wilson@example.com",
    plan: "Starter",
    status: "Inactive",
    spend: 1320,
    lastActive: "Nov 12, 2023",
  },
  {
    name: "Darrell Steward",
    email: "darrell.steward@example.com",
    plan: "Standard",
    status: "Active",
    spend: 2870,
    lastActive: "Jan 10, 2024",
  },
  {
    name: "Guy Hawkins",
    email: "guy.hawkins@example.com",
    plan: "Starter",
    status: "Active",
    spend: 910,
    lastActive: "Jan 16, 2024",
  },
  {
    name: "Annette Black",
    email: "annette.black@example.com",
    plan: "Premium",
    status: "Active",
    spend: 7890,
    lastActive: "Jan 14, 2024",
  },
];

const statusBadge = {
  Active: "text-emerald-600 bg-emerald-50",
  "Churn Risk": "text-amber-600 bg-amber-50",
  Inactive: "text-rose-600 bg-rose-50",
};

const ClientsPanel = () => {
  const [statusFilter, setStatusFilter] = useState("all");
  const [query, setQuery] = useState("");

  const stats = useMemo(() => {
    return clientsData.reduce(
      (acc, client) => {
        acc.count += 1;
        acc.spend += client.spend;
        if (client.status === "Active") acc.active += 1;
        if (client.status === "Churn Risk") acc.risk += 1;
        return acc;
      },
      { count: 0, active: 0, risk: 0, spend: 0 }
    );
  }, []);

  const filtered = useMemo(() => {
    return clientsData.filter((client) => {
      const matchesStatus =
        statusFilter === "all" || client.status === statusFilter;
      const matchesQuery =
        query.trim().length === 0 ||
        client.name.toLowerCase().includes(query.toLowerCase()) ||
        client.email.toLowerCase().includes(query.toLowerCase());
      return matchesStatus && matchesQuery;
    });
  }, [statusFilter, query]);

  const formatCurrency = (value) =>
    value.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    });

  return (
    <section className="space-y-6 text-gray-800">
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
          <button className="px-4 py-2 rounded-lg bg-indigo-500 text-white font-semibold shadow-sm flex items-center gap-2">
            <FiUserPlus /> New client
          </button>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className={`p-4 ${neoCard} rounded-2xl`}>
          <div className="flex items-center justify-between text-sm text-gray-500">
            <span>Total clients</span>
            <FiUsers />
          </div>
          <div className="mt-2 text-xl font-bold text-gray-900">
            {stats.count}
          </div>
          <p className="text-xs text-gray-500 mt-1">{stats.active} active</p>
        </div>
        <div className={`p-4 ${neoCard} rounded-2xl`}>
          <div className="flex items-center justify-between text-sm text-gray-500">
            <span>Lifetime value</span>
            <FiMail className="text-indigo-500" />
          </div>
          <div className="mt-2 text-xl font-bold text-gray-900">
            {formatCurrency(stats.spend)}
          </div>
          <p className="text-xs text-gray-500 mt-1">Across all plans</p>
        </div>
        <div className={`p-4 ${neoCard} rounded-2xl`}>
          <div className="flex items-center justify-between text-sm text-gray-500">
            <span>At risk</span>
            <FiFilter className="text-amber-500" />
          </div>
          <div className="mt-2 text-xl font-bold text-gray-900">
            {stats.risk}
          </div>
          <p className="text-xs text-gray-500 mt-1">Churn watchlist</p>
        </div>
      </div>

      <div className={`p-5 ${neoCard} space-y-4`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <div
              className={`flex items-center gap-2 px-3 py-2 rounded-xl ${neoInset}`}
            >
              <FiSearch className="text-gray-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name or email"
                className="bg-transparent outline-none text-sm w-48"
              />
            </div>
            <div
              className={`flex items-center gap-2 px-3 py-2 rounded-xl ${neoInset}`}
            >
              <span className="text-xs uppercase text-gray-500 font-semibold">
                Status
              </span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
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
            Showing {filtered.length} of {clientsData.length} clients
          </div>
        </div>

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
              {filtered.map((client) => (
                <tr key={client.email} className="text-gray-800">
                  <td className="py-3">
                    <div className="font-semibold text-gray-900">
                      {client.name}
                    </div>
                    <div className="text-xs text-gray-500">{client.email}</div>
                  </td>
                  <td className="py-3 text-gray-700">{client.plan}</td>
                  <td className="py-3 text-right font-semibold">
                    {formatCurrency(client.spend)}
                  </td>
                  <td className="py-3 text-gray-600">{client.lastActive}</td>
                  <td className="py-3 text-right">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        statusBadge[client.status] || ""
                      }`}
                    >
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
      </div>
    </section>
  );
};

export default ClientsPanel;
