import Image from "next/image";
import { FiMoreVertical } from "react-icons/fi";
import { neoCard, neoRaised } from "./neoStyles";

const avatarPaths = [
  "/avatar/Avatar1.png",
  "/avatar/Avatar2.png",
  "/avatar/Avatar3.png",
  "/avatar/Avatar4.png",
  "/avatar/Avatar5.png",
  "/avatar/Avatar6.png",
];

const bestSellers = [
  {
    name: "Esther Howard",
    brand: "Louis Vuitton",
    amount: "$446.61",
    sales: "985 sales",
  },
  {
    name: "Wade Warren",
    brand: "Binford Ltd.",
    amount: "$404.27",
    sales: "875 sales",
  },
  {
    name: "Cameron Williamson",
    brand: "MasterCard",
    amount: "$396.84",
    sales: "630 sales",
  },
  {
    name: "Jenny Wilson",
    brand: "Pizza Hut",
    amount: "$351.02",
    sales: "563 sales",
  },
  {
    name: "Leslie Alexander",
    brand: "Apple",
    amount: "$351.02",
    sales: "563 sales",
  },
  {
    name: "Kristin Watson",
    brand: "Starbucks",
    amount: "$351.02",
    sales: "563 sales",
  },
];

const BestSellers = () => {
  return (
    <div className={`${neoCard} p-5`}>
      <div className="flex items-center justify-between">
        <p className="text-xs uppercase tracking-wide text-gray-400">Best Sellers</p>
        <div className={`p-2 rounded-full cursor-pointer ${neoRaised}`}>
          <FiMoreVertical className="text-gray-500" />
        </div>
      </div>

      <div className="mt-4 space-y-4">
        {bestSellers.map((seller, idx) => (
          <div key={seller.name} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Image
                src={seller.image || avatarPaths[idx % avatarPaths.length]}
                alt={seller.name}
                width={40}
                height={40}
                className={`h-10 w-10 rounded-full object-cover border border-transparent ${neoRaised}`}
              />
              <div>
                <p className="text-sm font-semibold text-gray-800">{seller.name}</p>
                <p className="text-xs text-gray-500">{seller.brand}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-gray-900">{seller.amount}</p>
              <p className="text-xs text-gray-500">{seller.sales}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BestSellers;
