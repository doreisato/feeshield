"use client";

import { useMemo, useState } from "react";

type RiskLevel = "critical" | "high" | "elevated" | "low";

function evaluateRisk(input: {
  currentBalance: number;
  upcomingBills7d: number;
  closestBillAmount: number;
  daysUntilClosestBill: number;
  daysUntilPayday: number;
}): RiskLevel {
  const {
    currentBalance,
    upcomingBills7d,
    closestBillAmount,
    daysUntilClosestBill,
    daysUntilPayday,
  } = input;

  if (
    daysUntilClosestBill < daysUntilPayday &&
    currentBalance < closestBillAmount
  ) {
    return "critical";
  }

  if (currentBalance < upcomingBills7d) {
    return "high";
  }

  if (currentBalance < upcomingBills7d * 1.2) {
    return "elevated";
  }

  return "low";
}

export default function Home() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    currentBalance: "",
    upcomingBills7d: "",
    closestBillAmount: "",
    daysUntilClosestBill: "",
    daysUntilPayday: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const parsed = useMemo(() => {
    return {
      currentBalance: Number(form.currentBalance),
      upcomingBills7d: Number(form.upcomingBills7d),
      closestBillAmount: Number(form.closestBillAmount),
      daysUntilClosestBill: Number(form.daysUntilClosestBill),
      daysUntilPayday: Number(form.daysUntilPayday),
    };
  }, [form]);

  const risk = useMemo(() => evaluateRisk(parsed), [parsed]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const nextErrors: Record<string, string> = {};

    for (const [key, value] of Object.entries(form)) {
      if (value === "" || Number.isNaN(Number(value)) || Number(value) < 0) {
        nextErrors[key] = "Enter a valid number (0 or higher).";
      }
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) setSubmitted(true);
  };

  const setField = (key: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const plan = {
    critical: [
      "Move the due date for your closest bill to after payday.",
      "Set minimum-payment autopay to avoid late fees while you adjust dates.",
      "Call the provider now and request a one-time grace extension.",
    ],
    high: [
      "Prioritize bills due in the next 7 days before optional spending.",
      "Enable reminders 3 days before each due date.",
      "Split larger bills into weekly payments if your provider allows it.",
    ],
    elevated: [
      "Keep a small buffer before non-essential spending this week.",
      "Align one major bill due date with your payday window.",
      "Review autopay settings to prevent missed due dates.",
    ],
    low: [
      "Your next-week fee risk is currently low.",
      "Keep due-date reminders active.",
      "Re-check when bill dates or income timing changes.",
    ],
  } as const;

  return (
    <main className="min-h-screen bg-black text-white flex flex-col">
      <div className="flex-1 max-w-[640px] mx-auto px-5 py-12 w-full">
        <p className="text-xs tracking-[0.2em] uppercase text-neutral-500 mb-3">FeeShield</p>
        <h1 className="text-4xl font-semibold leading-tight mb-3">Avoid Late Fees</h1>
        <p className="text-neutral-400 mb-8">
          Enter five numbers. Get a clear risk level and next-step plan in seconds.
        </p>

        <form onSubmit={onSubmit} className="space-y-5" noValidate>
          <Field
            id="currentBalance"
            label="Current Balance"
            value={form.currentBalance}
            onChange={(v) => setField("currentBalance", v)}
            error={errors.currentBalance}
            autoFocus
          />

          <Field
            id="upcomingBills7d"
            label="Total Bills Due in Next 7 Days"
            value={form.upcomingBills7d}
            onChange={(v) => setField("upcomingBills7d", v)}
            error={errors.upcomingBills7d}
          />

          <Field
            id="closestBillAmount"
            label="Closest Bill Amount"
            value={form.closestBillAmount}
            onChange={(v) => setField("closestBillAmount", v)}
            error={errors.closestBillAmount}
          />

          <Field
            id="daysUntilClosestBill"
            label="Days Until Closest Bill"
            value={form.daysUntilClosestBill}
            onChange={(v) => setField("daysUntilClosestBill", v)}
            error={errors.daysUntilClosestBill}
          />

          <Field
            id="daysUntilPayday"
            label="Days Until Payday"
            value={form.daysUntilPayday}
            onChange={(v) => setField("daysUntilPayday", v)}
            error={errors.daysUntilPayday}
          />

          <button
            type="submit"
            className="w-full h-12 bg-white text-black font-medium rounded-md focus:outline-none focus:ring-2 focus:ring-white"
          >
            Generate Plan
          </button>

          <p className="text-xs text-[#888888] leading-relaxed">
            Informational tool only. Not financial or legal advice. Results are estimates and do not guarantee bill payment outcomes.
          </p>
        </form>

        {submitted && (
          <section className="mt-8 border border-neutral-800 rounded-md p-5">
            <p className="text-xs tracking-[0.16em] uppercase text-neutral-500 mb-2">Risk Level</p>
            <h2 className="text-2xl font-semibold mb-4">{risk.toUpperCase()}</h2>
            <ul className="space-y-2 text-sm text-neutral-300 list-disc pl-5">
              {plan[risk].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <footer className="border-t border-neutral-900 py-6 text-center text-xs text-neutral-600">
        Built by{" "}
        <a
          href="https://infinite-machines-production.up.railway.app"
          className="text-neutral-500 hover:text-white"
        >
          Infinite Machines
        </a>
      </footer>
    </main>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  autoFocus = false,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  autoFocus?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm text-neutral-300 mb-2">
        {label}
      </label>
      <input
        id={id}
        type="number"
        min="0"
        inputMode="decimal"
        autoFocus={autoFocus}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={(e) => {
          if (e.target.value !== "" && Number(e.target.value) < 0) onChange("0");
        }}
        className={`w-full h-12 px-3 rounded-md bg-black border text-white focus:outline-none focus:ring-2 focus:ring-white touch-manipulation ${
          error ? "border-white" : "border-neutral-700"
        }`}
      />
      {error && <p className="mt-2 text-xs text-neutral-300 border-l-2 border-white pl-2">{error}</p>}
    </div>
  );
}
