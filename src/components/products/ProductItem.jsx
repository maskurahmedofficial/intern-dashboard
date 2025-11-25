import { FaStar } from "react-icons/fa";
import Image from "next/image";

const ProductItem = ({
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
  return (
    <div className="flex items-center gap-6 rounded-2xl border border-slate-200 bg-white/70 px-4 py-3 shadow-sm">
      <div className="flex h-20 w-16 items-center justify-center rounded-xl border border-slate-200 bg-white">
        <Image
          src={image}
          alt={name}
          width={48}
          height={80}
          className="object-contain"
        />
      </div>

      <div className="flex-1 grid w-full grid-cols-[2fr_repeat(5,_minmax(90px,_auto))] items-center gap-4 text-sm text-gray-700">
        <div>
          <p className="text-base font-semibold text-gray-900">{name}</p>
          <p className="text-xs text-gray-500">{description}</p>
        </div>

        <p className="font-semibold text-slate-500">{sku}</p>
        <p className="font-semibold text-gray-900">${price}</p>

        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          <span className="text-slate-700">{status}</span>
        </div>

        <p className="font-semibold text-slate-700">{inventory}</p>

        <div className="flex items-center gap-1 text-amber-400">
          {[...Array(5)].map((_, idx) => (
            <FaStar key={idx} size={14} className={idx < rating ? "" : "text-slate-200"} />
          ))}
        </div>

        <p className="text-sm font-semibold text-gray-900">
          {sold} <span className="text-gray-400">/ 2058</span>
        </p>
      </div>

      <div className="text-gray-400">···</div>
    </div>
  );
};

export default ProductItem;
