"use client";

import { CreditCard, Wallet, Clock3, CheckCircle2, ReceiptText, FileText } from "lucide-react";

const cardClass = "rounded-2xl border border-aboutCardBg bg-white p-4 shadow-[0_8px_24px_rgba(20,35,70,.04)] dark:border-slate-700 dark:bg-darkBackground sm:p-5";
const headingClass = "text-xl font-bold text-darkBlue dark:text-white";

const paymentData = {
  client: {
    cards: [
      ["Project Value", "$0.00", "agreed price", Wallet],
      ["Milestone Amount", "$0.00", "all milestones", ReceiptText],
      ["Pending", "$0.00", "not yet funded", Clock3],
      ["Approved", "$0.00", "in hold period", CheckCircle2],
      ["Processing", "$0.00", "being processed", CreditCard],
      ["Paid", "$0.00", "completed", CheckCircle2],
    ],
    note: "Funded and held: $0.00 · Amounts include the Freevance service fee.",
    milestoneAmount: "Amount",
    historyAmount: "Amount",
    documentsNote: "Documents appear after a milestone is funded.",
  },
  provider: {
    title: "Payments & Earnings",
    description: "Review your project value, milestone earnings and payout progress.",
    cards: [
      ["Project Value", "$0.00", "agreed price", Wallet],
      ["Milestone Amount", "$0.00", "all milestones", ReceiptText],
      ["Pending", "$0.00", "not yet funded", Clock3],
      ["Approved", "$0.00", "in hold period", CheckCircle2],
      ["Processing", "$0.00", "being processed", CreditCard],
      ["Paid", "$0.00", "completed", CheckCircle2],
    ],
    note: "Amounts are shown after the Freevance provider fee. Funded and held: $0.00.",
    milestoneAmount: "Your amount",
    historyAmount: "Amount received",
    documentsNote: "Invoices and transaction documents appear here after a milestone is funded.",
  },
};

function EmptyRow({ colSpan }) {
  return <tr className="border-b border-aboutCardBg text-slate-500 dark:border-slate-700 dark:text-slate-400"><td colSpan={colSpan} className="px-3 py-5 text-sm">Nothing here yet.</td></tr>;
}

export default function PaymentsSection({ audience = "provider" }) {
  const isClient = audience === "client";
  const data = paymentData[isClient ? "client" : "provider"];

  return (
    <section className="space-y-5">
      {!isClient && (
        <div>
          <h1 className={headingClass}>{data.title}</h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{data.description}</p>
        </div>
      )}

      <div className={`grid gap-3 ${isClient ? "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6" : "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6"}`}>
        {data.cards.map(([title, value, note, Icon]) => (
          <div key={title} className={cardClass}>
            <div className="flex items-center justify-between gap-2 text-sm text-slate-500 dark:text-slate-400">
              <span>{title}</span><Icon size={18} className="shrink-0 text-primary" />
            </div>
            <p className="mt-2 text-2xl font-bold tracking-tight text-darkBlue dark:text-white">{value}</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{note}</p>
          </div>
        ))}
      </div>

      <p className="text-sm text-slate-600 dark:text-slate-300">{data.note}</p>

      <section className={cardClass}>
        <h2 className="mb-3 text-lg font-bold text-darkBlue dark:text-white">Milestone payments</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] border-collapse text-left text-sm">
            <thead><tr className="border-b border-aboutCardBg text-slate-500 dark:border-slate-700 dark:text-slate-400">
              {["Project", "Milestone", data.milestoneAmount, "Payment status", "Due"].map((heading) => <th key={heading} className="px-3 py-3 font-semibold">{heading}</th>)}
            </tr></thead>
            <tbody><EmptyRow colSpan={5} /></tbody>
          </table>
        </div>
      </section>

      <div className="grid items-start gap-5 lg:grid-cols-2">
        <section className={cardClass}>
          <h2 className="mb-3 text-lg font-bold text-darkBlue dark:text-white">Payment History</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[450px] border-collapse text-left text-sm">
              <thead><tr className="border-b border-aboutCardBg text-slate-500 dark:border-slate-700 dark:text-slate-400">
                {["Date", "Event", "Milestone", data.historyAmount].map((heading) => <th key={heading} className="px-3 py-3 font-semibold">{heading}</th>)}
              </tr></thead>
              <tbody><EmptyRow colSpan={4} /></tbody>
            </table>
          </div>
        </section>

        <section className={cardClass}>
          <div className="flex items-center gap-2"><FileText size={19} className="text-primary"/><h2 className="text-lg font-bold text-darkBlue dark:text-white">Invoices / Transaction Documents</h2></div>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{data.documentsNote}</p>
          {!isClient && (
            <div className="mt-4 rounded-xl border border-dashed border-slate-200 px-4 py-6 text-center text-sm text-slate-400 dark:border-slate-700">
              No documents available yet.
            </div>
          )}
        </section>
      </div>
    </section>
  );
}
