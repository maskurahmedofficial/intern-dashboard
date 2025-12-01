"use client";

import { useMemo, useState } from "react";
import { neoCard, neoRaised, neoInset } from "../dashboard/neoStyles";
import { FiCreditCard, FiLock, FiChevronRight, FiTrash2 } from "react-icons/fi";
import { FaCcVisa, FaCcMastercard, FaCcAmex } from "react-icons/fa";

const initialCards = [
  {
    name: "Visa",
    number: "**** **** **** 2648",
    expiry: "08/27",
    primary: true,
  },
  {
    name: "MasterCard",
    number: "**** **** **** 9086",
    expiry: "11/26",
    primary: false,
  },
  {
    name: "Amex",
    number: "**** **** **** 4873",
    expiry: "05/25",
    primary: false,
  },
];

const bankOptions = [
  "Chase",
  "Bank of America",
  "Wells Fargo",
  "Citi",
  "HSBC",
  "Capital One",
];

const cardIcon = (brand = "") => {
  const key = brand.toLowerCase();
  if (key.includes("visa"))
    return <FaCcVisa className="text-indigo-500" size={24} />;
  if (key.includes("master"))
    return <FaCcMastercard className="text-orange-500" size={24} />;
  if (key.includes("amex"))
    return <FaCcAmex className="text-emerald-500" size={24} />;
  return <FiCreditCard className="text-gray-500" size={22} />;
};

const PaymentPanel = () => {
  const [cards, setCards] = useState(initialCards);
  const [newCard, setNewCard] = useState({
    name: "Visa",
    number: "",
    expiry: "",
    primary: false,
  });
  const [payoutBank, setPayoutBank] = useState(bankOptions[0]);

  const canAdd = useMemo(
    () =>
      newCard.number.replace(/\s/g, "").length >= 12 &&
      newCard.expiry.trim().length >= 4,
    [newCard]
  );

  const addCard = () => {
    if (!canAdd) return;
    setCards((prev) => [
      ...prev.map((c) => ({ ...c, primary: false })), // unset current primary
      { ...newCard, number: maskNumber(newCard.number), primary: true },
    ]);
    setNewCard({ name: "Visa", number: "", expiry: "", primary: false });
  };

  const maskNumber = (num) => {
    const digits = num.replace(/\D/g, "");
    const last4 = digits.slice(-4).padStart(4, "*");
    return `**** **** **** ${last4}`;
  };

  const setPrimary = (idx) => {
    setCards((prev) =>
      prev.map((card, i) => ({ ...card, primary: i === idx }))
    );
  };

  const removeCard = (idx) => {
    setCards((prev) => {
      const next = prev.filter((_, i) => i !== idx);
      if (next.length && !next.some((c) => c.primary)) {
        next[0].primary = true;
      }
      return next;
    });
  };

  return (
    <section className="space-y-5 text-gray-800">
      <div>
        <h1 className="text-2xl font-black text-gray-900">Payments</h1>
        <p className="text-sm text-gray-500">
          Manage your cards and billing info
        </p>
      </div>

      <div className={`p-5 ${neoCard} space-y-4`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={`h-10 w-10 rounded-full flex items-center justify-center ${neoRaised}`}
            >
              <FiCreditCard className="text-indigo-500" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">Saved cards</p>
              <p className="text-sm text-gray-500">
                Securely stored with PCI compliance
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <div className="flex items-center gap-2">
              <select
                value={newCard.name}
                onChange={(e) =>
                  setNewCard((c) => ({ ...c, name: e.target.value }))
                }
                className={`rounded-xl px-3 py-2 bg-transparent ${neoInset} outline-none`}
              >
                {["Visa", "MasterCard", "Amex"].map((brand) => (
                  <option key={brand}>{brand}</option>
                ))}
              </select>
              <input
                value={newCard.number}
                onChange={(e) =>
                  setNewCard((c) => ({ ...c, number: e.target.value }))
                }
                placeholder="Card number"
                className={`w-36 sm:w-44 rounded-xl px-3 py-2 bg-transparent ${neoInset} outline-none`}
              />
              <input
                value={newCard.expiry}
                onChange={(e) =>
                  setNewCard((c) => ({ ...c, expiry: e.target.value }))
                }
                placeholder="MM/YY"
                className={`w-20 rounded-xl px-3 py-2 bg-transparent ${neoInset} outline-none`}
              />
            </div>
            <button
              onClick={addCard}
              disabled={!canAdd}
              className="px-3 py-2 rounded-lg bg-indigo-500 text-white text-sm font-semibold disabled:opacity-60 disabled:cursor-not-allowed"
            >
              + Add
            </button>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {cards.map((card, idx) => (
            <div
              key={`${card.name}-${card.number}-${idx}`}
              className={`p-4 rounded-2xl border border-transparent ${neoRaised} flex flex-col gap-3`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {cardIcon(card.name)}
                  <div className="text-sm font-semibold text-gray-900">
                    {card.name}
                  </div>
                </div>
                <span className="text-xs text-gray-500">{card.expiry}</span>
              </div>
              <div className="text-lg font-mono text-gray-800">
                {card.number}
              </div>
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span
                  className={`px-2 py-1 rounded-full ${neoInset} text-gray-700`}
                >
                  {card.primary ? "Primary" : "Secondary"}
                </span>
                <div className="flex items-center gap-2">
                  {!card.primary && (
                    <button
                      onClick={() => setPrimary(idx)}
                      className="text-indigo-600 font-semibold"
                    >
                      Set primary
                    </button>
                  )}
                  <button
                    onClick={() => removeCard(idx)}
                    className="text-rose-500"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={`p-5 ${neoCard} space-y-4`}>
        <div className="flex items-center gap-2 text-gray-900">
          <FiLock className="text-emerald-500" />
          <span className="font-semibold">Payout preference</span>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <label className="flex flex-col gap-2 text-sm text-gray-700">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
              Account name
            </span>
            <input
              className={`rounded-xl px-3 py-2 text-sm bg-transparent ${neoInset} outline-none`}
              placeholder="John Doe"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm text-gray-700">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
              Account number
            </span>
            <input
              className={`rounded-xl px-3 py-2 text-sm bg-transparent ${neoInset} outline-none`}
              placeholder="**** **** 8765"
            />
          </label>
          <label className="flex flex-col gap-2 text-sm text-gray-700">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
              Bank
            </span>
            <div className="relative">
              <select
                value={payoutBank}
                onChange={(e) => setPayoutBank(e.target.value)}
                className={`w-full appearance-none rounded-xl px-3 py-2 pr-8 text-sm bg-transparent ${neoInset} outline-none cursor-pointer`}
              >
                {bankOptions.map((bank) => (
                  <option key={bank}>{bank}</option>
                ))}
              </select>
              <FiChevronRight className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
            </div>
          </label>
          <label className="flex flex-col gap-2 text-sm text-gray-700">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
              Routing number
            </span>
            <input
              className={`rounded-xl px-3 py-2 text-sm bg-transparent ${neoInset} outline-none`}
              placeholder="012345678"
            />
          </label>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button className="px-4 py-2 rounded-lg bg-indigo-500 text-white text-sm font-semibold">
            Save changes
          </button>
          <button
            className={`${neoRaised} px-4 py-2 rounded-lg text-sm text-gray-700`}
          >
            Cancel
          </button>
        </div>
      </div>
    </section>
  );
};

export default PaymentPanel;
