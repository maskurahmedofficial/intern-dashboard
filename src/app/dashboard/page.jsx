import DashboardHeading from "@/components/dashboard/DashboardHeading";
import StatCards from "@/components/dashboard/StatCards";
import SalesPerformance from "@/components/dashboard/SalesPerformance";
import BestSellers from "@/components/dashboard/BestSellers";
import RecentPurchases from "@/components/dashboard/RecentPurchases";
import MarketOverview from "@/components/dashboard/MarketOverview";
import VisitsBySource from "@/components/dashboard/VisitsBySource";
import TotalRevenue from "@/components/dashboard/TotalRevenue";

const DashboardPage = () => {
  return (
    <section className="space-y-6 text-gray-800 bg-white min-h-screen">
      <DashboardHeading />
      <StatCards />

      <div className="grid gap-5 xl:grid-cols-[2fr_1fr]">
        <SalesPerformance />
        <BestSellers />
      </div>

      <RecentPurchases />

      <div className="grid gap-5 xl:grid-cols-3">
        <MarketOverview />
        <VisitsBySource />
        <TotalRevenue />
      </div>
    </section>
  );
};

export default DashboardPage;
