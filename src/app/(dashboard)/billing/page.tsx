"use client";

import Topbar from "@/components/dashboard/Topbar";
import { Check, Zap } from "lucide-react";
import { useState } from "react";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for getting started",
    current: true,
    features: [
      "1 project",
      "Basic analytics",
      "1 team member",
      "Community support",
      "7-day data retention",
    ],
    unavailable: [
      "Custom domains",
      "Advanced reports",
      "Priority support",
    ],
    cta: "Current Plan",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "per month",
    description: "For growing teams and businesses",
    current: false,
    features: [
      "Unlimited projects",
      "Advanced analytics",
      "5 team members",
      "Priority support",
      "90-day data retention",
      "Custom domains",
      "Advanced reports",
    ],
    unavailable: [
      "White-label",
    ],
    cta: "Upgrade to Pro",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "$99",
    period: "per month",
    description: "For large scale operations",
    current: false,
    features: [
      "Unlimited projects",
      "Full analytics suite",
      "Unlimited team members",
      "24/7 dedicated support",
      "365-day data retention",
      "Custom domains",
      "Advanced reports",
      "White-label",
    ],
    unavailable: [],
    cta: "Contact Sales",
    highlighted: false,
  },
];

export default function BillingPage() {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  function handleUpgrade(planName: string) {
    if (planName === "Free") return;
    setLoadingPlan(planName);
    // Stripe integration goes here in production
    setTimeout(() => setLoadingPlan(null), 1500);
  }

  return (
    <div className="flex flex-col min-h-full">
      <Topbar title="Billing" />

      <div className="flex-1 p-6">

        {/* Header */}
        <div className="mb-8">
          <h3 className="text-white font-semibold text-lg">
            Choose your plan
          </h3>
          <p className="text-zinc-500 text-sm mt-1">
            Upgrade or downgrade at any time. No hidden fees.
          </p>
        </div>

        {/* Plans grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative bg-[#111111] border rounded-2xl p-6 flex flex-col ${
                plan.highlighted
                  ? "border-violet-500 shadow-lg shadow-violet-500/10"
                  : "border-zinc-800"
              }`}
            >
              {/* Popular badge */}
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-violet-600 text-white text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                    <Zap size={10} />
                    Most Popular
                  </span>
                </div>
              )}

              {/* Plan name + price */}
              <div className="mb-6">
                <h4 className="text-white font-semibold text-lg mb-1">
                  {plan.name}
                </h4>
                <p className="text-zinc-500 text-sm mb-4">
                  {plan.description}
                </p>
                <div className="flex items-end gap-1">
                  <span className="text-white text-4xl font-bold">
                    {plan.price}
                  </span>
                  <span className="text-zinc-500 text-sm mb-1">
                    /{plan.period}
                  </span>
                </div>
              </div>

              {/* Features list */}
              <ul className="space-y-3 flex-1 mb-6">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5">
                    <div className="w-4 h-4 rounded-full bg-violet-600/20 flex items-center justify-center flex-shrink-0">
                      <Check size={10} className="text-violet-400" />
                    </div>
                    <span className="text-zinc-300 text-sm">{feature}</span>
                  </li>
                ))}
                {plan.unavailable.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5 opacity-40">
                    <div className="w-4 h-4 rounded-full bg-zinc-700 flex items-center justify-center flex-shrink-0">
                      <Check size={10} className="text-zinc-500" />
                    </div>
                    <span className="text-zinc-500 text-sm line-through">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA button */}
              <button
                onClick={() => handleUpgrade(plan.name)}
                disabled={plan.current || loadingPlan === plan.name}
                className={`w-full py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  plan.current
                    ? "bg-zinc-800 text-zinc-500 cursor-default"
                    : plan.highlighted
                    ? "bg-violet-600 hover:bg-violet-500 text-white"
                    : "bg-zinc-800 hover:bg-zinc-700 text-white border border-zinc-700"
                } disabled:opacity-60 disabled:cursor-not-allowed`}
              >
                {loadingPlan === plan.name ? "Processing..." : plan.cta}
              </button>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <p className="text-zinc-600 text-xs mt-8">
          All plans include SSL security, 99.9% uptime SLA, and GDPR compliance.
          Cancel anytime.
        </p>

      </div>
    </div>
  );
}