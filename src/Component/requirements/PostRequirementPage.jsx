"use client";

import { useState } from "react";
import { Send, ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

const categories = [
  "Web Development", "Mobile Apps", "UI/UX Design", "Content Writing",
  "Digital Marketing", "Data & Analytics", "Data Entry",
  "Consulting & Advisory", "Operations & Admin Support", "Other",
];
const field =
  "mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-800 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15 dark:border-slate-600 dark:bg-darkBackground dark:text-white";
const area =
  "mt-1.5 min-h-[88px] w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-800 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15 dark:border-slate-600 dark:bg-darkBackground dark:text-white";
const label = "block text-xs font-bold text-slate-700 dark:text-slate-200";
const initialForm = {
  title: "", category: "Web Development", projectType: "Defined project (fixed scope)",
  visibility: "Private", location: "India", summary: "", scope: "",
  deliverables: "", qualifications: "", capabilities: "", responseDeadline: "",
  completionTarget: "", minBudget: "", maxBudget: "",
  commercialStructure: "Fixed price", advance: "0",
};

export default function PostRequirementPage() {
  const router = useRouter();
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");


  const update = (key) => (event) => setForm((old) => ({ ...old, [key]: event.target.value }));

  const submit = (event) => {
    event.preventDefault();
    if (!form.title.trim() || !form.category || !form.summary.trim()) {
      setError("Please complete the requirement title, category and summary.");
      return;
    }
    if (form.minBudget && form.maxBudget && Number(form.minBudget) > Number(form.maxBudget)) {
      setError("Minimum budget cannot be greater than maximum budget.");
      return;
    }
    const requirement = {
      id: `REQ-${Date.now()}`,
      ...form,
      description: form.summary,
      timeline: form.completionTarget,
      deadline: form.responseDeadline,
      responses: 0,
      status: "Pending review",
      createdAt: new Date().toISOString(),
    };
    try {
      const saved = JSON.parse(localStorage.getItem("freevance_client_requirements") || "[]");
      const requirements = Array.isArray(saved) ? saved : [];
      localStorage.setItem("freevance_client_requirements", JSON.stringify([requirement, ...requirements]));
    } catch {
      localStorage.setItem("freevance_client_requirements", JSON.stringify([requirement]));
    }
    setForm(initialForm);
    setError("");
    router.back();
  };

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8 text-darkBlue dark:bg-darkBackground dark:text-white sm:px-6">
      <div className="mx-auto max-w-[900px]">
        <button type="button" onClick={() => router.back()} className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-primary dark:text-slate-300"><ArrowLeft size={17}/> Back to dashboard</button>
        <div className="rounded-[24px] border border-slate-100 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-darkBackground sm:p-8">
        <h1 id="post-requirement-title" className="pr-10 text-xl font-bold text-darkBlue dark:text-white">Post a Requirement</h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Share the details of the work so qualified providers can understand your needs.</p>

        <form onSubmit={submit} className="mt-5 space-y-6">
          <section>
            <h3 className="mb-3 text-sm font-bold text-darkBlue dark:text-blue-300">1 · Requirement</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className={`${label} sm:col-span-2`}>Requirement title <span className="text-primary">*</span>
                <input required value={form.title} onChange={update("title")} placeholder="e.g. Accessibility audit for our community website" className={field} />
              </label>
              <label className={label}>Category <span className="text-primary">*</span>
                <select value={form.category} onChange={update("category")} className={field}>{categories.map((item) => <option key={item}>{item}</option>)}</select>
              </label>
              <label className={label}>Project / service type
                <select value={form.projectType} onChange={update("projectType")} className={field}>
                  {["Defined project (fixed scope)", "Ongoing engagement", "Specialist assistance", "Advisory / consulting", "Multi-provider project"].map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label className={label}>Public / Private
                <select value={form.visibility} onChange={update("visibility")} className={field}><option>Private</option><option>Public</option></select>
              </label>
              <label className={label}>Location (or “Remote”)
                <input value={form.location} onChange={update("location")} placeholder="India / Remote" className={field} />
              </label>
            </div>
          </section>

          <section>
            <h3 className="mb-3 text-sm font-bold text-darkBlue dark:text-blue-300">2 · Scope</h3>
            <div className="space-y-3">
              <label className={label}>Summary <span className="text-primary">*</span>
                <textarea required value={form.summary} onChange={update("summary")} rows={3} placeholder="What do you need completed, and why?" className={area} />
              </label>
              <label className={label}>Detailed scope of work (optional)
                <textarea value={form.scope} onChange={update("scope")} rows={3} placeholder="Activities, boundaries, constraints, standards to follow..." className={area} />
              </label>
              <label className={label}>Required deliverables (one per line)
                <textarea value={form.deliverables} onChange={update("deliverables")} rows={3} placeholder={"Audit report\nRemediated templates"} className={area} />
              </label>
              <label className={label}>Required qualifications
                <textarea value={form.qualifications} onChange={update("qualifications")} rows={2} placeholder="Experience, certifications or registrations needed" className={area} />
              </label>
              <label className={label}>Capabilities / skills needed (comma separated)
                <input value={form.capabilities} onChange={update("capabilities")} placeholder="React, SEO, Figma" className={field} />
              </label>
            </div>
          </section>

          <section>
            <h3 className="mb-3 text-sm font-bold text-darkBlue dark:text-blue-300">3 · Timeline and commercial terms</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className={label}>Response deadline
                <input type="date" value={form.responseDeadline} onChange={update("responseDeadline")} className={field} />
              </label>
              <label className={label}>Project completion target
                <input type="date" value={form.completionTarget} onChange={update("completionTarget")} className={field} />
              </label>
              <label className={label}>Minimum budget (USD)
                <input type="number" min="10" value={form.minBudget} onChange={update("minBudget")} placeholder="e.g. 500" className={field} />
              </label>
              <label className={label}>Maximum budget (USD)
                <input type="number" min="10" value={form.maxBudget} onChange={update("maxBudget")} placeholder="e.g. 1500" className={field} />
              </label>
              <label className={label}>Commercial structure
                <select value={form.commercialStructure} onChange={update("commercialStructure")} className={field}>
                  {["Fixed price", "Hourly", "Retainer", "Milestone based", "To be discussed"].map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label className={label}>Advance on start (%)
                <input type="number" min="0" max="100" value={form.advance} onChange={update("advance")} className={field} />
              </label>
            </div>
          </section>

          {/* <section>
            <h3 className="mb-3 text-sm font-bold text-darkBlue dark:text-blue-300">4 · Provider preferences</h3>
            <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">You can add preferred provider type, experience level, language, references and attachments in the next iteration. These fields are not shown in the supplied recording's visible form section.</p>
          </section> */}

          {error && <p role="alert" className="text-sm font-semibold text-red-600">{error}</p>}
          <div className="flex flex-col-reverse gap-2 border-t border-slate-100 pt-4 dark:border-slate-700 sm:flex-row sm:items-center sm:justify-end">
            {/* <p className="text-[11px] text-slate-400">Demo UI: this requirement is saved in this browser only; it is not sent to a server.</p> */}
            <div className="flex gap-2">
              <button type="button" onClick={() => router.back()} className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold dark:border-slate-600">Cancel</button>
              <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-white btn-style"><Send size={15} /> Submit Requirement</button>
            </div>
          </div>
        </form>
      </div>
    </div>
    </main>
  );
}
