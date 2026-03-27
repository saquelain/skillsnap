"use client";

import React, { useState, useMemo } from "react";
import { Search, ChevronRight } from "lucide-react";
import Link from "next/link";

/* ── Types ─────────────────────────────────────────────────────── */
interface EmiPlan {
  amount: number;
  months: number;
  interestSaved: number;
}

interface EmiProvider {
  name: string;
  plans: EmiPlan[];
}

interface EmiCategory {
  label: string;
  providers: EmiProvider[];
  moreCount?: number;
}

/* ── Static data ───────────────────────────────────────────────── */
const DEFAULT_PLANS: EmiPlan[] = [
  { amount: 13333, months: 6,  interestSaved: 1892.5  },
  { amount: 8889,  months: 9,  interestSaved: 3795.59 },
  { amount: 6667,  months: 12, interestSaved: 6041.29 },
];

const EMI_CATEGORIES: EmiCategory[] = [
  {
    label: "Cardless EMI",
    providers: [
      { name: "Bajaj Finserv", plans: DEFAULT_PLANS },
    ],
  },
  {
    label: "Credit card EMI",
    providers: [
      { name: "IDBI Credit Card",                   plans: DEFAULT_PLANS },
      { name: "AU Small Finance Bank Credit Card",  plans: DEFAULT_PLANS },
      { name: "American Express Credit Card",       plans: DEFAULT_PLANS },
      { name: "Citi Bank Credit Card",              plans: DEFAULT_PLANS },
    ],
    moreCount: 15,
  },
  {
    label: "Debit card EMI",
    providers: [
      { name: "HDFC Bank Debit Card",  plans: DEFAULT_PLANS },
      { name: "ICICI Bank Debit Card", plans: DEFAULT_PLANS },
    ],
  },
];

/* ── Component ─────────────────────────────────────────────────── */
export default function EmiOptionsSection({
  enrollHref = "/admission",
}: {
  enrollHref?: string;
}) {
  const [search, setSearch] = useState("");
  const [selectedProvider, setSelectedProvider] = useState<EmiProvider>(
    EMI_CATEGORIES[0].providers[0]
  );
  const [selectedPlanIndex, setSelectedPlanIndex] = useState(0);

  const filteredCategories = useMemo(() => {
    if (!search.trim()) return EMI_CATEGORIES;
    const q = search.toLowerCase();
    return EMI_CATEGORIES.map((cat) => ({
      ...cat,
      providers: cat.providers.filter((p) =>
        p.name.toLowerCase().includes(q)
      ),
    })).filter((cat) => cat.providers.length > 0);
  }, [search]);

  const handleSelect = (provider: EmiProvider) => {
    setSelectedProvider(provider);
    setSelectedPlanIndex(0);
  };

  return (
    <section className="w-full py-16 sm:py-20 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">

        <h2 className="text-2xl sm:text-3xl lg:text-[32px] font-semibold text-black leading-tight lg:leading-[48px]">
          No cost EMI options
        </h2>

        <div className="flex flex-col lg:flex-row">

          {/* ── Left: Bank list ── */}
          <div className="flex-1 bg-[#F8FBFF] rounded-t-3xl lg:rounded-tr-none lg:rounded-l-3xl flex flex-col p-4">

            {/* Search */}
            <div className="p-4">
              <div className="flex items-center gap-3 bg-white border border-[#C2C9CC] rounded-lg px-4 py-3">
                <Search size={20} className="text-gray-600 flex-shrink-0" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search Here..."
                  className="flex-1 bg-transparent outline-none text-base placeholder:text-[#9899B3] text-[#9899B3]"
                />
              </div>
            </div>

            {/* Categories */}
            <div className="flex flex-col">
              {filteredCategories.map((cat) => (
                <div key={cat.label}>
                  {/* Category label */}
                  <div className="px-4 py-[9px]">
                    <span className="text-[#343654] text-base font-normal leading-6">
                      {cat.label}
                    </span>
                  </div>

                  {/* Providers */}
                  {cat.providers.map((provider) => {
                    const isActive = selectedProvider.name === provider.name;
                    return (
                      <button
                        key={provider.name}
                        onClick={() => handleSelect(provider)}
                        className={`w-full flex items-center justify-between px-4 py-[17px] text-left transition-colors ${
                          isActive ? "bg-blue-50" : "hover:bg-gray-50"
                        }`}
                      >
                        <span
                          className={`text-base font-medium leading-6 ${
                            isActive ? "text-[#042F87]" : "text-[#262626]"
                          }`}
                        >
                          {provider.name}
                        </span>
                        <ChevronRight
                          size={16}
                          className={isActive ? "text-[#042F87]" : "text-[#262626]"}
                        />
                      </button>
                    );
                  })}

                  {/* More banks link */}
                  {cat.moreCount && (
                    <div className="px-4 py-[9px]">
                      <button className="text-[#FE6006] text-base font-normal underline leading-6">
                        {cat.moreCount} more banks available
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: EMI plans ── */}
          <div className="flex-1 border border-[#EEEEEE] rounded-b-3xl lg:rounded-bl-none lg:rounded-r-3xl p-8 sm:p-12 flex flex-col gap-8">

            {/* Provider name + description */}
            <div className="flex flex-col gap-4">
              <h3 className="text-[#262626] text-xl font-medium leading-[30px]">
                {selectedProvider.name}
              </h3>
              <p className="text-sm leading-[21px]">
                <span className="text-[#262626]">
                  Pay in any monthly installments from any of the options available for banks. T&amp;C apply.{" "}
                </span>
                <Link href="#" className="text-[#FE6006]">
                  Learn more
                </Link>
              </p>
            </div>

            {/* EMI plan options */}
            <div className="flex flex-col gap-4">
              {selectedProvider.plans.map((plan, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedPlanIndex(i)}
                  className="flex items-center gap-3 py-2 text-left w-full"
                >
                  {/* Custom radio */}
                  <div
                    className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-colors ${
                      selectedPlanIndex === i
                        ? "border-[#042F87]"
                        : "border-[#AFB9BD]"
                    }`}
                  >
                    {selectedPlanIndex === i && (
                      <div className="w-2.5 h-2.5 rounded-full bg-[#042F87]" />
                    )}
                  </div>

                  <div className="flex flex-col">
                    <div className="flex items-baseline gap-1 flex-wrap">
                      <span className="text-[#262626] text-base font-normal">Pay </span>
                      <span className="text-[#262626] text-2xl font-medium leading-9">
                        ₹{plan.amount.toLocaleString("en-IN")}
                      </span>
                      <span className="text-[#262626] text-base font-normal">
                        {" "}x {plan.months} months
                      </span>
                    </div>
                    <span className="text-[#00C9B7] text-base font-normal leading-6">
                      Total interest saved ₹{plan.interestSaved.toLocaleString("en-IN")}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Proceed button + disclaimer */}
            <div className="flex flex-col gap-5">
              <Link
                href={enrollHref}
                className="w-full sm:w-auto inline-block text-center py-3 px-8 bg-[#FE6006] hover:bg-[#d94f00] transition-colors rounded-[10px] text-[#E2E0E5] text-base font-semibold leading-6"
              >
                Proceed &amp; Pay
              </Link>
              <p className="text-[#262626] text-base font-normal leading-6">
                The banks issuing the cards reserve the right to charge Goods and Services Tax (GST) or other applicable taxes on the purchase transactions undertaken on EMI which will be over and above the product price.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
