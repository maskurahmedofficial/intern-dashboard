// "use client";

import Link from "next/link";
import { FiChevronRight, FiPrinter, FiSave, FiCalendar } from "react-icons/fi";
import { neoCard, neoRaised, neoInset } from "@/components/dashboard/neoStyles";

const products = [
  {
    name: "Bose noise cancelling",
    price: 948.55,
    qty: 2,
    total: 630.44,
    image: "/avatar/Avatar1.png",
  },
  {
    name: "Philips wireless headphone",
    price: 767.5,
    qty: 3,
    total: 767.5,
    image: "/avatar/Avatar2.png",
  },
  {
    name: "Cumtiti smart watch",
    price: 396.84,
    qty: 1,
    total: 475.22,
    image: "/avatar/Avatar3.png",
  },
  {
    name: "Google Pixel Buds",
    price: 778.35,
    qty: 4,
    total: 293.01,
    image: "/avatar/Avatar4.png",
  },
];

const DetailCard = ({ title, children, actionLabel }) => (
  <div className={`${neoCard} p-4 flex-1`}>
    <div className="flex items-center justify-between mb-3">
      <p className="text-sm font-semibold text-gray-800">{title}</p>
      {actionLabel ? (
        <button
          className={`text-xs text-indigo-600 px-3 py-1 rounded-md ${neoRaised}`}
        >
          {actionLabel}
        </button>
      ) : null}
    </div>
    {children}
  </div>
);

const OrderDetailsPage = async ({ params }) => {
  const Id = await params;
  const orderId = Id?.id;

  return (
    <section className="space-y-5 text-gray-800">
      <div>
        <h1 className="text-2xl font-black text-gray-900">Order Details</h1>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Link href="/" className="hover:text-indigo-600 cursor-pointer">
            Home
          </Link>
          <FiChevronRight size={12} />
          <Link
            href="/dashboard"
            className="hover:text-indigo-600 cursor-pointer"
          >
            Dashboard
          </Link>
        </div>
      </div>

      <div className={`${neoCard} p-5 space-y-4`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-gray-900">
              Orders ID: #{orderId}
            </p>
            <div className="mt-1 flex items-center gap-2 text-sm text-indigo-600 cursor-pointer">
              <FiCalendar />
              Mon, Jan 28, 2022, 8:40AM
            </div>
            <p className="text-xs text-indigo-600 mt-1">Pending</p>
          </div>
          <div className="flex items-center gap-2">
            <button className={`px-3 py-2 text-sm rounded-lg ${neoRaised}`}>
              Change Status
            </button>
            <button className={`px-3 py-2 text-sm rounded-lg ${neoRaised}`}>
              <FiSave className="inline-block mr-1" />
              Save
            </button>
            <button className={`px-3 py-2 text-sm rounded-lg ${neoRaised}`}>
              <FiPrinter />
            </button>
          </div>
        </div>

        <div className="grid gap-3 lg:grid-cols-3">
          <DetailCard title="Customer" actionLabel="View Profile">
            <p className="text-sm font-semibold">Jane Cooper</p>
            <p className="text-xs text-gray-500">tim.jennings@example.com</p>
            <p className="text-xs text-gray-500">Phone: +099 856 245</p>
          </DetailCard>
          <DetailCard title="Order Info" actionLabel="Download Info">
            <p className="text-sm text-gray-700">Shipping: Next express</p>
            <p className="text-sm text-gray-700">Pay method: Paypal</p>
            <p className="text-sm text-gray-700">Status: Pending</p>
          </DetailCard>
          <DetailCard title="Deliver to" actionLabel="View profile">
            <p className="text-sm text-gray-700">Santa Ana, Illinois 85486</p>
            <p className="text-sm text-gray-700">2972 Westheimer Rd.</p>
            <p className="text-sm text-gray-700">Block 9A</p>
          </DetailCard>
        </div>

        <div className="grid gap-3 lg:grid-cols-[1.5fr_1fr]">
          <DetailCard title="Payment info">
            <p className="text-sm text-gray-700">Master Card **** **** 6557</p>
            <p className="text-sm text-gray-700">
              Business name: Fox Market LLC
            </p>
            <p className="text-sm text-gray-700">Phone: +0985 6578 52</p>
          </DetailCard>
          <DetailCard title="Notes">
            <textarea
              className={`w-full h-20 rounded-xl px-3 py-2 text-sm bg-transparent ${neoInset} outline-none`}
              placeholder="Type some note"
            />
          </DetailCard>
        </div>
      </div>

      <div className={`${neoCard}`}>
        <div
          className={`px-4 py-3 text-sm font-semibold text-gray-700 ${neoRaised}`}
        >
          Products
        </div>
        <div className="grid items-center px-4 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500 border-y border-slate-200 grid-cols-[50px_1.5fr_1fr_1fr_1fr]">
          <div />
          <div>Product Name</div>
          <div>Price</div>
          <div>Quantity</div>
          <div>Total</div>
        </div>
        <div className="divide-y divide-slate-200">
          {products.map((product, idx) => (
            <div
              key={`${product.name}-${idx}`}
              className="grid items-center px-4 py-3 text-sm text-gray-700 grid-cols-[50px_1.5fr_1fr_1fr_1fr]"
            >
              <div>
                <input
                  type="checkbox"
                  className="accent-indigo-500 cursor-pointer"
                />
              </div>
              <div className="flex items-center gap-3">
                <span className="h-10 w-10 rounded-full bg-white" />
                <span className="font-semibold">{product.name}</span>
              </div>
              <div>${product.price.toFixed(2)}</div>
              <div>{product.qty}</div>
              <div className="font-semibold text-gray-900">
                ${product.total.toFixed(2)}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row md:items-end md:justify-end gap-2 px-4 py-4 text-sm text-gray-600">
          <div className="w-full md:w-64 space-y-1">
            <div className="flex items-center justify-between">
              <span>Subtotal:</span>
              <span>$630.44</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Tax(20%):</span>
              <span>$782.01</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Discount:</span>
              <span>$293.01</span>
            </div>
            <div className="flex items-center justify-between font-bold text-gray-900 text-base">
              <span>Total:</span>
              <span>310,000</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Status:</span>
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${neoRaised}`}
              >
                Pending
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-start">
        <Link
          href="/orders"
          className="text-sm text-gray-600 flex items-center gap-2 px-3 py-2 rounded-lg hover:text-indigo-600"
        >
          ← Back to Orders List
        </Link>
      </div>
    </section>
  );
};

export default OrderDetailsPage;
