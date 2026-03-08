"use client";

import { useState } from "react";

export default function Home() {
  const [step, setStep] = useState<"form" | "results">("form");

  const [formData, setFormData] = useState({
    payFreq: "biweekly",
    rentDue: 1,
    utilDue: 15,
    ccDue: 21,
    autoPay: "none",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("results");
  };

  if (step === "results") {
    return (
      <main className="min-h-screen bg-[#0A0A0A] text-white flex flex-col">
        <div className="flex-1 max-w-[640px] mx-auto px-6 py-12 w-full">
          <button
            onClick={() => setStep("form")}
            className="text-neutral-500 hover:text-white mb-10 text-sm font-medium transition-colors duration-150"
          >
            ← Back
          </button>

          <h1 className="text-3xl font-semibold text-white mb-3">
            Your Fee Defense Plan
          </h1>
          <p className="text-neutral-400 text-lg mb-8">
            Based on your cycle, here are the highest risk zones for late fees.
          </p>

          <div className="space-y-6">
            <div className="border border-neutral-800 rounded-lg p-6">
              <h3 className="text-emerald-400 font-medium text-sm tracking-wide uppercase mb-2">High Risk: Rent & Utilities</h3>
              <p className="text-neutral-300 text-sm mb-4">
                Since you pay rent on the 1st and utilities on the {formData.utilDue}th without full autopay, you face a critical cash gap mid-month.
              </p>
              <ul className="text-sm text-neutral-400 space-y-2 list-disc pl-4">
                <li>Call your utility provider to shift the due date to the 5th (aligning with your rent cycle).</li>
                <li>Set calendar alerts 3 days before the {formData.utilDue}th.</li>
              </ul>
            </div>

            <div className="border border-neutral-800 rounded-lg p-6">
              <h3 className="text-emerald-400 font-medium text-sm tracking-wide uppercase mb-2">Credit Card Trap</h3>
              <p className="text-neutral-300 text-sm mb-4">
                Your credit card is due on the {formData.ccDue}th. Missing this triggers a standard $35-$40 fee and interest hikes.
              </p>
              <ul className="text-sm text-neutral-400 space-y-2 list-disc pl-4">
                <li>Set up "minimum payment" autopay immediately to guarantee no late fees.</li>
                <li>Manually pay the remainder based on your {formData.payFreq} paycheck.</li>
              </ul>
            </div>
          </div>

          <div className="mt-16 p-4 border border-neutral-900 rounded bg-neutral-900/30 text-xs text-neutral-500 leading-relaxed">
            Disclaimer: This tool provides general informational guidance only and does not constitute financial or legal advice. Late fees and terms vary by provider. Always verify with your institutions.
          </div>
        </div>

        <footer className="border-t border-neutral-900 py-6 text-center text-xs text-neutral-600">
          Built by{" "}
          <a href="https://infinite-machines-production.up.railway.app" className="text-neutral-500 hover:text-white transition-colors duration-150">
            Infinite Machines
          </a>
        </footer>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0A0A0A] text-white flex flex-col">
      <div className="flex-1 max-w-[640px] mx-auto px-6 py-20 w-full">
        <p className="text-sm text-neutral-500 uppercase tracking-widest mb-4">FeeShield</p>
        <h1 className="text-4xl font-semibold text-white mb-4 leading-tight">
          Stop donating your money<br />to late fees.
        </h1>
        <p className="text-neutral-400 text-lg max-w-md leading-relaxed mb-12">
          Enter your basic billing rhythm. We identify your highest risk points for overdrafts and late fees, and give you a defensive action plan.
        </p>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <label className="block text-sm font-medium text-neutral-300 mb-2">
              Paycheck Frequency
            </label>
            <select
              value={formData.payFreq}
              onChange={(e) => setFormData({ ...formData, payFreq: e.target.value })}
              className="w-full px-4 py-3 rounded-lg bg-neutral-900 border border-neutral-800 text-white focus:ring-1 focus:ring-neutral-500 focus:border-neutral-500 outline-none"
            >
              <option value="weekly">Weekly</option>
              <option value="biweekly">Bi-weekly</option>
              <option value="monthly">Monthly</option>
              <option value="irregular">Irregular / Gig</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-neutral-300 mb-2">
                Rent Due Date
              </label>
              <input
                type="number"
                min="1"
                max="31"
                value={formData.rentDue}
                onChange={(e) => setFormData({ ...formData, rentDue: parseInt(e.target.value) })}
                className="w-full px-4 py-3 rounded-lg bg-neutral-900 border border-neutral-800 text-white focus:ring-1 focus:ring-neutral-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-300 mb-2">
                Utilities Due Date
              </label>
              <input
                type="number"
                min="1"
                max="31"
                value={formData.utilDue}
                onChange={(e) => setFormData({ ...formData, utilDue: parseInt(e.target.value) })}
                className="w-full px-4 py-3 rounded-lg bg-neutral-900 border border-neutral-800 text-white focus:ring-1 focus:ring-neutral-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-300 mb-2">
              Primary Credit Card Due Date
            </label>
            <input
              type="number"
              min="1"
              max="31"
              value={formData.ccDue}
              onChange={(e) => setFormData({ ...formData, ccDue: parseInt(e.target.value) })}
              className="w-full px-4 py-3 rounded-lg bg-neutral-900 border border-neutral-800 text-white focus:ring-1 focus:ring-neutral-500 outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-white text-black font-medium rounded-lg hover:bg-neutral-200 transition-colors duration-150"
          >
            Generate Defense Plan
          </button>
        </form>
      </div>

      <footer className="border-t border-neutral-900 py-6 text-center text-xs text-neutral-600">
        Built by{" "}
        <a href="https://infinite-machines-production.up.railway.app" className="text-neutral-500 hover:text-white transition-colors duration-150">
          Infinite Machines
        </a>
      </footer>
    </main>
  );
}
