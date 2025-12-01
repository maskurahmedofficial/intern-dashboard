import Image from "next/image";
import { FaStar } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { neoCard, neoRaised } from "../dashboard/neoStyles";

const ProductGridCard = ({
  image = "/watch.svg",
  name,
  description,
  sku,
  price,
  status,
  inventory,
  rating = 0,
  sold,
}) => {
  const router = useRouter();
  return (
    <div
      className={`rounded-2xl p-4 flex flex-col gap-3 ${neoCard} cursor-pointer transition`}
      onClick={() => router.push(`/products/${sku}`)}
    >
      <div className="flex items-center justify-between text-xs text-slate-500">
        <span className="font-semibold">{sku}</span>
        <span className="flex items-center gap-2 text-slate-600">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          {status}
        </span>
      </div>
      <div className="flex items-center gap-4">
        <div
          className={`flex h-24 w-20 items-center justify-center rounded-xl ${neoRaised}`}
        >
          <Image
            src={image}
            alt={name}
            width={80}
            height={120}
            className="object-contain"
          />
        </div>
        <div className="space-y-1">
          <p className="text-lg font-semibold text-gray-900">{name}</p>
          <p className="text-xs text-gray-500">{description}</p>
          <p className="text-base font-semibold text-gray-900">${price}</p>
        </div>
      </div>
      <div className="flex items-center justify-between text-xs text-gray-600">
        <div className="flex items-center gap-1 text-amber-400">
          {[...Array(5)].map((_, idx) => (
            <FaStar
              key={idx}
              size={13}
              className={idx < rating ? "" : "text-slate-200"}
            />
          ))}
        </div>
        <p className="font-semibold text-gray-800">
          {sold} <span className="text-gray-400">/ 2058</span>
        </p>
        <p className="font-semibold text-gray-800">{inventory} in stock</p>
      </div>
    </div>
  );
};

export default ProductGridCard;
