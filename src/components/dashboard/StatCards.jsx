import { FiTrendingUp } from "react-icons/fi";
import { BsBagCheck, BsCart2, BsCurrencyDollar, BsClock } from "react-icons/bs";
import { neoCard, neoRaised } from "./neoStyles";

const metricCards = [
  {
    title: "Total sells",
    amount: "$126.500",
    change: "+34.7%",
    subtitle: "Compared to Jan 2022",
    color: "text-emerald-500",
    iconBg: "bg-emerald-50",
    icon: <BsBagCheck className="text-emerald-500" />,
  },
  {
    title: "Orders value",
    amount: "$136.800",
    change: "+22.8%",
    subtitle: "Compared to Jan 2022",
    color: "text-emerald-500",
    iconBg: "bg-indigo-50",
    icon: <BsCart2 className="text-indigo-500" />,
  },
  {
    title: "Daily orders",
    amount: "$25.200",
    change: "+17.8%",
    subtitle: "Compared to Jan 2022",
    color: "text-emerald-500",
    iconBg: "bg-violet-50",
    icon: <BsClock className="text-violet-500" />,
  },
  {
    title: "Daily Revenue",
    amount: "$12.125",
    change: "+23.9%",
    subtitle: "Compared to Jan 2022",
    color: "text-emerald-500",
    iconBg: "bg-rose-50",
    icon: <BsCurrencyDollar className="text-rose-500" />,
  },
];

const StatCards = () => {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {metricCards.map((card) => (
        <div
          key={card.title}
          className={`${neoCard} p-5 flex justify-between `}
        >
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-wide text-gray-400">
              {card.title}
            </p>
            <p className="text-2xl font-bold text-gray-900">{card.amount}</p>
            <p className="text-xs text-gray-500">{card.subtitle}</p>
          </div>
          <div className="flex flex-col items-end gap-3">
            <div className={`flex items-center gap-1 text-sm font-semibold ${card.color}`}>
              <FiTrendingUp />
              {card.change}
            </div>
            <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${neoRaised}`}>
              {card.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatCards;
