import { FaStar } from "react-icons/fa";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { neoRaised } from "../dashboard/neoStyles";

const columnsTemplate = "110px 2fr 120px 110px 130px 90px 120px 120px 40px";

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
  const router = useRouter();

  return (
    <div
      className={`grid items-center gap-3 rounded-2xl px-4 py-3 ${neoRaised} cursor-pointer transition`}
      style={{ gridTemplateColumns: columnsTemplate }}
      onClick={() => router.push(`/products/${sku}`)}
    >
      <div
        className={`flex h-20 w-16 items-center justify-center rounded-xl ${neoRaised}`}
      >
        <Image
          src={image}
          alt={name}
          width={48}
          height={80}
          className="object-contain"
        />
      </div>

      <div className="space-y-1">
        <p className="text-sm font-semibold text-gray-900">{name}</p>
        <p className="text-xs text-gray-500 leading-relaxed">{description}</p>
      </div>

      <p className="text-sm font-semibold text-slate-500">{sku}</p>
      <p className="text-sm font-bold text-gray-900">${price}</p>

      <div className="flex items-center gap-2 text-sm">
        <span className="h-2 w-2 rounded-full bg-emerald-500" />
        <span className="text-slate-700">{status}</span>
      </div>

      <p className="text-sm font-semibold text-slate-700">{inventory}</p>

      <div className="flex items-center gap-1 text-amber-400">
        {[...Array(5)].map((_, idx) => (
          <FaStar
            key={idx}
            size={14}
            className={idx < rating ? "" : "text-slate-200"}
          />
        ))}
      </div>

      <p className="text-sm font-semibold text-gray-900">
        {sold} <span className="text-gray-400">/ 2058</span>
      </p>

      <div className="text-gray-400 text-lg leading-none">···</div>
    </div>
  );
};

export default ProductItem;
