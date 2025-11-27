"use client";

import { useMemo, useState } from "react";
import ClientsFilters from "./ClientsFilters";
import ClientsHeader from "./ClientsHeader";
import ClientsStats from "./ClientsStats";
import ClientsTable from "./ClientsTable";
import { neoCard } from "../dashboard/neoStyles";
import { clientsData } from "./clientsData";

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
      const matchesStatus = statusFilter === "all" || client.status === statusFilter;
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
      <ClientsHeader />

      <ClientsStats stats={stats} formatCurrency={formatCurrency} />

      <div className={`p-5 ${neoCard} space-y-4`}>
        <ClientsFilters
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          query={query}
          onQueryChange={setQuery}
          totalCount={clientsData.length}
          filteredCount={filtered.length}
        />
        <ClientsTable clients={filtered} formatCurrency={formatCurrency} />
      </div>
    </section>
  );
};

export default ClientsPanel;
