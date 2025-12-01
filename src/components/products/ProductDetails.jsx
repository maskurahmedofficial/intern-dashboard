"use client";

import Link from "next/link";
import Image from "next/image";
import { FiChevronRight } from "react-icons/fi";
import { neoCard, neoRaised, neoInset } from "../dashboard/neoStyles";

const tags = ["smartwatch", "Apple", "Watch", "smartphone", "iPhone14 max"];
const galleryItems = [
  "Product_thumbnail_1.png",
  "Product_thumbnail_2.png",
  "Product_thumbnail_3.png",
  "Product_thumbnail_4.png",
  "Product_thumbnail_5.png",
];

const InputBlock = ({ label, children }) => (
  <label className="flex flex-col gap-2 text-sm text-gray-700">
    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
      {label}
    </span>
    {children}
  </label>
);

const ProductDetails = ({ product }) => {
  const {
    name = "Cubitt Smart Watch",
    sku = "FROX-2983",
    stock = 1758,
  } = product || {};
  return (
    <section className="space-y-5 text-gray-800">
      <div>
        <h1 className="text-2xl font-black text-gray-900">Product Details</h1>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Link href="/" className="hover:text-indigo-600">
            Home
          </Link>
          <FiChevronRight size={12} />
          <span className="text-indigo-600 font-semibold">Product Details</span>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className={`${neoCard} p-5 space-y-4`}>
          <div className="grid gap-4 md:grid-cols-2">
            <InputBlock label="Product Name">
              <input
                className={`rounded-xl px-3 py-2 text-sm bg-transparent ${neoInset} outline-none`}
                defaultValue={name}
              />
            </InputBlock>
            <div className="row-span-2 md:row-span-3 lg:hidden">
              <div
                className={`${neoCard} h-full flex items-center justify-center`}
              >
                <Image
                  src="/watch.svg"
                  alt="preview"
                  width={220}
                  height={220}
                />
              </div>
            </div>
          </div>

          <InputBlock label="Description">
            <textarea
              className={`min-h-[120px] rounded-xl px-3 py-2 text-sm bg-transparent ${neoInset} outline-none`}
              placeholder="Type description here"
            />
          </InputBlock>

          <div className="grid gap-4 md:grid-cols-2">
            <InputBlock label="Category">
              <div
                className={`rounded-xl px-3 py-2 text-sm ${neoRaised} cursor-pointer flex items-center justify-between`}
              >
                <span>Type Category here</span>
                <span className="text-gray-400">⌄</span>
              </div>
            </InputBlock>
            <InputBlock label="Brand">
              <div
                className={`rounded-xl px-3 py-2 text-sm ${neoRaised} cursor-pointer flex items-center justify-between`}
              >
                <span>Type Brand name here</span>
                <span className="text-gray-400">⌄</span>
              </div>
            </InputBlock>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <InputBlock label="SKU">
              <input
                className={`rounded-xl px-3 py-2 text-sm bg-transparent ${neoInset} outline-none`}
                defaultValue={sku}
              />
            </InputBlock>
            <InputBlock label="Stock quantity">
              <input
                className={`rounded-xl px-3 py-2 text-sm bg-transparent ${neoInset} outline-none`}
                defaultValue={stock}
              />
            </InputBlock>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <InputBlock label="Regular Price">
              <input
                className={`rounded-xl px-3 py-2 text-sm bg-transparent ${neoInset} outline-none`}
                defaultValue="$500"
              />
            </InputBlock>
            <InputBlock label="Sale price">
              <input
                className={`rounded-xl px-3 py-2 text-sm bg-transparent ${neoInset} outline-none`}
                defaultValue="$450"
              />
            </InputBlock>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <InputBlock label="Tax status">
              <div
                className={`rounded-xl px-3 py-2 text-sm ${neoRaised} cursor-pointer flex items-center justify-between`}
              >
                <span>Taxable</span>
                <span className="text-gray-400">⌄</span>
              </div>
            </InputBlock>
            <InputBlock label="Tax class">
              <div
                className={`rounded-xl px-3 py-2 text-sm ${neoRaised} cursor-pointer flex items-center justify-between`}
              >
                <span>Standard</span>
                <span className="text-gray-400">⌄</span>
              </div>
            </InputBlock>
          </div>

          <InputBlock label="Tag">
            <div
              className={`${neoInset} rounded-xl px-2 py-2 flex flex-wrap gap-2`}
            >
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 rounded-lg text-xs bg-indigo-100 text-indigo-600"
                >
                  {tag}
                </span>
              ))}
            </div>
          </InputBlock>
        </div>

        <div className="space-y-4">
          <div className={`${neoCard} p-4 flex items-center justify-center`}>
            <Image src="/watch.svg" alt="preview" width={260} height={260} />
          </div>

          <div className={`${neoCard} p-4 space-y-4`}>
            <p className="text-sm font-semibold text-gray-800">
              Product Gallery
            </p>
            <div
              className={`${neoInset} h-32 rounded-xl flex flex-col items-center justify-center text-sm text-gray-500`}
            >
              <p>
                Drop your image here, or{" "}
                <span className="text-indigo-500">browse</span>
              </p>
              <p className="text-xs text-gray-400">
                JPG, PNG and GIF files are allowed
              </p>
            </div>
            <div className="space-y-2">
              {galleryItems.map((file, idx) => (
                <div
                  key={file}
                  className={`flex items-center gap-3 rounded-xl px-3 py-2 ${neoRaised}`}
                >
                  <span className="h-10 w-10 rounded-full bg-white" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-800 truncate">
                      {file}
                    </p>
                    <div className="mt-1 h-2 rounded-full bg-slate-100">
                      <div
                        className="h-2 rounded-full bg-emerald-400"
                        style={{ width: `${60 + idx * 8}%` }}
                      />
                    </div>
                  </div>
                  <span className="text-xs text-gray-500">{60 + idx * 8}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="px-4 py-2 rounded-lg text-white bg-indigo-500">
              Update
            </button>
            <button className="px-4 py-2 rounded-lg text-white bg-rose-500">
              Delete
            </button>
            <button
              className={`${neoRaised} px-4 py-2 rounded-lg text-gray-600`}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
