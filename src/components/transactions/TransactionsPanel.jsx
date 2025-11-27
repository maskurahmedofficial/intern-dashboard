"use client";

import { useMemo, useState } from "react";
import TransactionsFilters from "./TransactionsFilters";
import TransactionsHeader from "./TransactionsHeader";
import TransactionsStats from "./TransactionsStats";
import TransactionsTable from "./TransactionsTable";
import { neoCard } from "../dashboard/neoStyles";
import { transactionsData } from "./transactionsData";

const TransactionsPanel = () => {
  const [statusFilter, setStatusFilter] = useState("all");
  const [query, setQuery] = useState("");

  const stats = useMemo(() => {
    const totals = transactionsData.reduce(
      (acc, txn) => {
        acc.count += 1;
        acc.volume += txn.amount;
        if (txn.status === "Completed") acc.completed += 1;
        if (txn.type === "Payout") acc.payouts += txn.amount;
        return acc;
      },
      { count: 0, completed: 0, payouts: 0, volume: 0 }
    );
    return totals;
  }, []);

  const filtered = useMemo(() => {
    return transactionsData.filter((txn) => {
      const matchesStatus = statusFilter === "all" || txn.status === statusFilter;
      const matchesQuery =
        query.trim().length === 0 ||
        txn.customer.toLowerCase().includes(query.toLowerCase()) ||
        txn.id.toLowerCase().includes(query.toLowerCase());
      return matchesStatus && matchesQuery;
    });
  }, [statusFilter, query]);

  const formatCurrency = (value) =>
    value.toLocaleString("en-US", { style: "currency", currency: "USD" });

  return (
    <section className="space-y-6 text-gray-800">
      <TransactionsHeader />

      <TransactionsStats stats={stats} formatCurrency={formatCurrency} />

      <div className={`p-5 ${neoCard} space-y-4`}>
        <TransactionsFilters
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          query={query}
          onQueryChange={setQuery}
          totalCount={transactionsData.length}
          filteredCount={filtered.length}
        />
        <TransactionsTable transactions={filtered} formatCurrency={formatCurrency} />
      </div>
    </section>
  );
};

export default TransactionsPanel;
