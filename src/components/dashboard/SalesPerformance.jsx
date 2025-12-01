"use client";

import { useState } from "react";
import { FiMoreVertical } from "react-icons/fi";
import LegendDot from "./LegendDot";
import { neoCard, neoInset, neoRaised } from "./neoStyles";

const STATUS_OPTIONS = [
  {
    key: "completed",
    label: "Completed",
    color: "bg-rose-400",
    layers: [
      {
        colors: ["#fecdd3", "#fb7185", "#f43f5e"],
        shape:
          "0% 90%, 8% 72%, 18% 82%, 28% 40%, 38% 68%, 50% 36%, 62% 68%, 75% 32%, 90% 60%, 100% 45%, 100% 100%, 0% 100%",
      },
      {
        colors: ["#ffe4e6", "#fb7185", "#f43f5e"],
        shape:
          "0% 93%, 10% 74%, 22% 78%, 32% 50%, 44% 58%, 56% 38%, 68% 70%, 82% 42%, 94% 64%, 100% 52%, 100% 100%, 0% 100%",
      },
      {
        colors: ["#ffe4e6", "#fda4af", "#fb7185"],
        shape:
          "0% 95%, 12% 80%, 26% 60%, 36% 82%, 48% 48%, 60% 76%, 72% 52%, 86% 74%, 100% 58%, 100% 100%, 0% 100%",
      },
    ],
  },
  {
    key: "pending",
    label: "Pending",
    color: "bg-fuchsia-300",
    layers: [
      {
        colors: ["#f3e8ff", "#e879f9", "#c026d3"],
        shape:
          "0% 88%, 8% 60%, 18% 72%, 28% 42%, 40% 58%, 52% 40%, 64% 66%, 78% 38%, 90% 62%, 100% 46%, 100% 100%, 0% 100%",
      },
      {
        colors: ["#f5d0fe", "#e879f9", "#c026d3"],
        shape:
          "0% 92%, 10% 68%, 22% 76%, 32% 52%, 44% 64%, 56% 42%, 70% 70%, 84% 46%, 94% 66%, 100% 54%, 100% 100%, 0% 100%",
      },
      {
        colors: ["#fae8ff", "#d946ef", "#a21caf"],
        shape:
          "0% 96%, 12% 78%, 26% 60%, 36% 82%, 48% 48%, 60% 78%, 72% 54%, 86% 76%, 100% 62%, 100% 100%, 0% 100%",
      },
    ],
  },
  {
    key: "unpaid",
    label: "Unpaid",
    color: "bg-sky-400",
    layers: [
      {
        colors: ["#e0f2fe", "#38bdf8", "#0ea5e9"],
        shape:
          "0% 86%, 10% 64%, 20% 80%, 32% 50%, 44% 74%, 56% 46%, 68% 78%, 80% 44%, 92% 66%, 100% 52%, 100% 100%, 0% 100%",
      },
      {
        colors: ["#bae6fd", "#22d3ee", "#0891b2"],
        shape:
          "0% 90%, 12% 68%, 24% 74%, 36% 56%, 48% 70%, 60% 50%, 72% 72%, 84% 48%, 96% 70%, 100% 56%, 100% 100%, 0% 100%",
      },
      {
        colors: ["#cffafe", "#38bdf8", "#0284c7"],
        shape:
          "0% 94%, 14% 78%, 28% 60%, 40% 80%, 52% 54%, 64% 76%, 76% 58%, 88% 74%, 100% 60%, 100% 100%, 0% 100%",
      },
    ],
  },
  {
    key: "delivered",
    label: "Delivered",
    color: "bg-purple-400",
    layers: [
      {
        colors: ["#ede9fe", "#a78bfa", "#7c3aed"],
        shape:
          "0% 88%, 8% 70%, 18% 78%, 28% 46%, 40% 66%, 52% 44%, 64% 72%, 76% 48%, 88% 68%, 100% 50%, 100% 100%, 0% 100%",
      },
      {
        colors: ["#ddd6fe", "#a78bfa", "#7c3aed"],
        shape:
          "0% 92%, 12% 74%, 24% 76%, 36% 54%, 48% 68%, 60% 50%, 72% 70%, 84% 52%, 96% 70%, 100% 56%, 100% 100%, 0% 100%",
      },
      {
        colors: ["#c4b5fd", "#8b5cf6", "#6d28d9"],
        shape:
          "0% 96%, 14% 82%, 28% 60%, 40% 84%, 52% 56%, 64% 78%, 76% 58%, 88% 76%, 100% 60%, 100% 100%, 0% 100%",
      },
    ],
  },
];

const SalesArea = ({ layers = STATUS_OPTIONS[0].layers }) => {
  return (
    <div className="relative mt-8 h-72 overflow-hidden rounded-2xl bg-white">
      {layers.map((layer, idx) => (
        <div
          key={idx}
          className="absolute inset-0 transition-[clip-path] duration-700 ease-in-out"
          style={{
            backgroundImage: `linear-gradient(90deg, ${layer.colors.join(
              ", "
            )})`,
            backgroundSize: "200% 200%",
            clipPath: `polygon(${layer.shape})`,
            opacity: 0,
            animation: `areaRise 0.9s ease forwards ${
              idx * 120
            }ms, gradientFlow 8s ease-in-out infinite alternate`,
          }}
        />
      ))}
      <div className="absolute inset-0 rounded-2xl border border-transparent" />
    </div>
  );
};

const SalesPerformance = () => {
  const [activeStatus, setActiveStatus] = useState(STATUS_OPTIONS[0].key);
  const selected =
    STATUS_OPTIONS.find((option) => option.key === activeStatus) ||
    STATUS_OPTIONS[0];

  return (
    <div className={`${neoCard} p-5`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-wide text-gray-400">
            Sales Performance
          </p>
          <div className="mt-2 flex items-center flex-wrap gap-2 text-sm font-medium text-gray-600">
            {STATUS_OPTIONS.map((option) => {
              const isActive = option.key === activeStatus;
              return (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => setActiveStatus(option.key)}
                  aria-pressed={isActive}
                  className={`flex items-center gap-2 rounded-full px-3 py-1 transition text-sm cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 ${
                    isActive
                      ? `${neoInset} text-gray-800`
                      : `${neoRaised} text-gray-600`
                  }`}
                >
                  <LegendDot color={option.color} />
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
        <div className="flex items-center gap-3 text-sm text-gray-500">
          <button
            className={`rounded-full px-3 py-1 ${neoRaised} cursor-pointer`}
          >
            Today&apos;s
          </button>
          <button
            className={`rounded-full px-3 py-1 font-medium text-indigo-600 ${neoInset} cursor-pointer`}
          >
            Monthly
          </button>
          <div className={`p-2 rounded-full cursor-pointer ${neoRaised}`}>
            <FiMoreVertical />
          </div>
        </div>
      </div>
      <SalesArea key={activeStatus} layers={selected.layers} />
      <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
        {[
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ].map((month) => (
          <span key={month}>{month}</span>
        ))}
      </div>
    </div>
  );
};

export default SalesPerformance;
