"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  LayoutDashboard, ClipboardList, MessageSquare, FolderKanban, Wallet,
  Flag, PackageCheck, FileText, Bell, LifeBuoy, ChevronDown,
  Plus, Search, CalendarDays, Clock3, CheckCircle2, Circle,
  ArrowUpRight, X, Send, Filter, Eye, Pencil, Ban, BriefcaseBusiness, Hand, Phone, Mail, MapPin
} from "lucide-react";
import { getCurrentUser, updateUser, logoutUser } from "@/lib/demoAuth";
import PaymentsSection from "@/Component/dashboard/PaymentsSection.jsx";
import MessageSection from "@/Component/dashboard/MessageSection.jsx";

const mainTabs = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "requirements", label: "My Requirements", icon: ClipboardList },
  { id: "responses", label: "Responses", icon: MessageSquare },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "messages", label: "Messages", icon: MessageSquare },
  { id: "payments", label: "Payments", icon: Wallet },
];
const moreTabs = [
  { id: "milestones", label: "Milestones" },
  { id: "deliverables", label: "Deliverables" },
  { id: "documents", label: "Documents" },
  { id: "notifications", label: "Notifications" },
  { id: "support", label: "Support" },
];

const demoRequirements = [];
const statusStyles = {
  "Open for responses": "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300",
  "Pending review": "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300",
  "In progress": "bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300",
  Completed: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
  Cancelled: "bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300",
};
const field = "mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-800 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15 dark:border-slate-600 dark:bg-darkBackground dark:text-white";
const label = "block text-xs font-bold text-slate-700 dark:text-slate-200";

function Stat({ title, value, note, icon: Icon, tone = "text-primary" }) {
  return <div className="rounded-2xl border border-aboutCardBg bg-white p-4 shadow-[0_6px_20px_rgba(20,35,70,.045)] dark:border-slate-700 dark:bg-darkBackground sm:p-5">
    <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500 dark:text-slate-400 sm:text-sm"><span>{title}</span><Icon size={18} className={tone}/></div>
    <p className="mt-2 text-3xl font-bold tracking-tight text-darkBlue dark:text-white">{value}</p>
    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{note}</p>
  </div>;
}
function Empty({ title, description, action, onAction }) {
  return <div className="rounded-2xl border border-dashed border-slate-200 bg-white px-5 py-10 text-center dark:border-slate-700 dark:bg-darkBackground">
    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-primary dark:bg-red-950/30"><ClipboardList size={22}/></div>
    <h3 className="font-bold text-darkBlue dark:text-white">{title}</h3>
    <p className="mx-auto mt-1 max-w-md text-sm text-slate-500 dark:text-slate-400">{description}</p>
    {action && <button onClick={onAction} className="mt-4 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(252,48,48,.2)] btn-style">{action}</button>}
  </div>;
}

export default function ClientDashboard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [user, setUser] = useState(null);
  const [tab, setTab] = useState("overview");
  const [profileForm, setProfileForm] = useState({
    name: "", country: "", company: "", organizationType: "Individual",
  });
  const [profileSaved, setProfileSaved] = useState(false);
  const [profileError, setProfileError] = useState("");
  const [moreOpen, setMoreOpen] = useState(false);
  const [showPostModal, setShowPostModal] = useState(false);
  const [requirements, setRequirements] = useState(demoRequirements);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [form, setForm] = useState({
    title: "", category: "", description: "", minBudget: "", maxBudget: "",
    timeline: "", location: "Remote", deadline: "",
  });
  const [formError, setFormError] = useState("");
  const [supportTopic, setSupportTopic] = useState("Requirement or opportunity");
  const [supportMessage, setSupportMessage] = useState("");
  const [supportSent, setSupportSent] = useState(false);

  useEffect(() => {
    const current = getCurrentUser();
    if (!current || current.role !== "client") {
      router.replace("/");
      return;
    }
    setUser(current);
    setProfileForm({
      name: current.name || "",
      country: current.country || "",
      company: current.company || "",
      organizationType: current.organizationType || "Individual",
    });
  }, [router]);

  // Keep the visible dashboard section in sync with Navbar query-string navigation.
  useEffect(() => {
    const requestedTab = searchParams.get("tab");
    if (requestedTab) {
      setTab(requestedTab);
      setMoreOpen(false);
    } else {
      setTab("overview");
    }
  }, [searchParams]);

  const firstName = user?.name?.trim()?.split(/\s+/)[0] || "there";
  const openCount = requirements.filter((r) => r.status === "Open for responses").length;
  const responseCount = requirements.reduce((n, r) => n + r.responses, 0);
  const activeCount = requirements.filter((r) => r.status === "In progress").length;
  const filteredRequirements = useMemo(() => requirements.filter((r) => {
    const matchesText = `${r.title} ${r.category} ${r.description}`.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "All" || r.status === statusFilter;
    return matchesText && matchesStatus;
  }), [requirements, search, statusFilter]);

  const selectTab = (id) => {
    setMoreOpen(false);

    if (id === "support") {
      router.push("/support");
      return;
    }

    setTab(id);
    if (id === "profile") router.replace("/client/dashboard?tab=profile");
    else router.replace("/client/dashboard");
  };

  const updateProfileField = (key) => (e) => {
    setProfileForm((old) => ({ ...old, [key]: e.target.value }));
    setProfileSaved(false);
    setProfileError("");
  };

  const saveClientProfile = (e) => {
    e.preventDefault();
    if (!user) return;
    try {
      const updates = {
        name: profileForm.name.trim(),
        country: profileForm.country.trim(),
        company: profileForm.company.trim(),
        organizationType: profileForm.organizationType,
      };
      const updated = updateUser(user.id, updates);
      if (!updated) throw new Error("Profile could not be updated.");
      setUser(updated);
      setProfileSaved(true);
      window.dispatchEvent(new Event("freevance-auth-change"));
    } catch {
      setProfileError("Unable to save your profile. Please try again.");
    }
  };
  const updateForm = (key) => (e) => setForm((old) => ({ ...old, [key]: e.target.value }));
  const submitRequirement = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.category || !form.description.trim()) {
      setFormError("Please complete the requirement title, category and description.");
      return;
    }
    const next = {
      id: `REQ-${Date.now()}`,
      ...form,
      responses: 0,
      status: "Pending review",
      createdAt: new Date().toISOString(),
    };
    setRequirements((old) => [next, ...old]);
    setForm({ title: "", category: "", description: "", minBudget: "", maxBudget: "", timeline: "", location: "Remote", deadline: "" });
    setFormError("");
    setShowPostModal(false);
    setTab("requirements");
  };
  const logout = () => {
    logoutUser();
    window.dispatchEvent(new Event("freevance-auth-change"));
    router.push("/");
  };

  if (!user) return <main className="min-h-[70vh] bg-slate-100 dark:bg-darkBackground"/>;

  const activeMore = moreTabs.some((x) => x.id === tab);
  const requirementList = filteredRequirements.length ? (
    <div className="space-y-3">
      {filteredRequirements.map((r) => (
        <article key={r.id} className="rounded-2xl border border-aboutCardBg bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-darkBackground sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="font-bold text-darkBlue dark:text-white">{r.title}</h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{r.category} · {r.location} · {r.minBudget || "Budget not set"}{r.maxBudget ? ` – ${r.maxBudget}` : ""}</p>
            </div>
            <span className={`rounded-full px-3 py-1 text-[11px] font-bold ${statusStyles[r.status] || statusStyles["Pending review"]}`}>{r.status}</span>
          </div>
          <p className="mt-3 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">{r.description}</p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 dark:border-slate-700">
            <div className="flex flex-wrap gap-4 text-xs text-slate-500 dark:text-slate-400"><span className="inline-flex items-center gap-1"><MessageSquare size={14}/>{r.responses} responses</span><span className="inline-flex items-center gap-1"><CalendarDays size={14}/>{new Date(r.createdAt).toLocaleDateString()}</span></div>
            <div className="flex gap-2"><button type="button" onClick={() => {}} className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold dark:border-slate-600"><Eye size={13}/> View</button><button type="button" onClick={() => {}} className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold dark:border-slate-600"><Pencil size={13}/> Edit</button></div>
          </div>
        </article>
      ))}
    </div>
  ) : <Empty title="No requirements yet." description="Describe what you need and Freevance will help you find qualified providers." action="Post a Requirement" onAction={() => setShowPostModal(true)}/>;

  return <main className="min-h-screen bg-slate-100 pb-16 text-darkBlue dark:bg-darkBackground dark:text-white">
    <div className="mx-auto max-w-[1180px] px-4 py-7 sm:px-6 lg:py-9">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div><h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Hi, {firstName} <Hand size={22} className="ml-1 inline-block text-primary" /></h1><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Client dashboard</p></div>
        <button onClick={() => setShowPostModal(true)} className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(252,48,48,.25)] transition hover:-translate-y-0.5 hover:brightness-95"><Plus size={17}/> Post a Requirement</button>
      </div>

    
<div className="relative z-40 mb-5">
  <div className="flex flex-wrap gap-2">
    {mainTabs.map(({ id, label: tabLabel }) => (
      <button
        key={id}
        type="button"
        onClick={() => selectTab(id)}
        className={`rounded-full border px-4 py-2.5 text-sm font-semibold transition ${
          tab === id
            ? "border-darkBlue bg-darkBackground text-white"
            : "border-aboutCardBg bg-white text-slate-700 hover:border-primary dark:border-slate-700 dark:bg-darkBackground dark:text-slate-200"
        }`}
      >
        {tabLabel}
      </button>
    ))}

    {/* More dropdown */}
    <div className="relative">
      <button
        type="button"
        onClick={() => setMoreOpen((prev) => !prev)}
        aria-expanded={moreOpen}
        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition ${
          activeMore
            ? "border-darkBlue bg-darkBackground text-white"
            : "border-aboutCardBg bg-white text-slate-700 dark:border-slate-700 dark:bg-darkBackground dark:text-slate-200"
        }`}
      >
        {activeMore ? moreTabs.find((item) => item.id === tab)?.label : "More"}
        <ChevronDown
          size={15}
          className={`transition-transform duration-200 ${
            moreOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {moreOpen && (
        <div className="absolute left-0 top-12 z-[100] w-72 rounded-[22px] border border-slate-100 bg-white p-3 shadow-[0_15px_35px_rgba(20,35,70,0.12)] dark:border-slate-700 dark:bg-darkBackground">
          {moreTabs.map(({ id, label: tabLabel }) => (
            <button
              key={id}
              type="button"
              onClick={() => selectTab(id)}
              className={`flex w-full items-center rounded-xl px-4 py-3.5 text-left text-base font-semibold transition-colors ${
                tab === id
                  ? "bg-blue-50 text-darkBlue dark:bg-slate-800 dark:text-white"
                  : "text-darkBlue hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"
              }`}
            >
              {tabLabel}
            </button>
          ))}
        </div>
      )}
    </div>
  </div>
</div>


      {tab === "profile" && (
        <section className="mx-auto max-w-[700px]">
          <div className="mb-6 flex items-center justify-between gap-4">
            <h2 className="text-3xl font-bold tracking-tight text-darkBlue dark:text-white">Profile</h2>
            <button type="button" onClick={logout} className="rounded-full border border-primary/30 bg-white px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-red-50 dark:bg-darkBackground dark:hover:bg-red-950/20">
              Log out
            </button>
          </div>
          <form onSubmit={saveClientProfile} className="space-y-4 rounded-[22px] border border-aboutCardBg bg-white p-5 shadow-[0_12px_35px_rgba(20,35,70,.06)] dark:border-slate-700 dark:bg-darkBackground sm:p-6">
            <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">
              {user.email} · <strong className="text-darkBlue dark:text-white">Client</strong> · {user.status || "active"}
            </p>
            <label className="block text-sm font-semibold text-darkBlue dark:text-slate-200">
              Full name or contact person
              <input name="name" value={profileForm.name} onChange={updateProfileField("name")} required className="mt-2 h-14 w-full rounded-2xl border border-aboutCardBg bg-white px-4 text-base font-normal text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10 dark:border-slate-600 dark:bg-slate-900 dark:text-white" />
            </label>
            <label className="block text-sm font-semibold text-darkBlue dark:text-slate-200">
              Country
              <input name="country" value={profileForm.country} onChange={updateProfileField("country")} className="mt-2 h-14 w-full rounded-2xl border border-aboutCardBg bg-white px-4 text-base font-normal text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10 dark:border-slate-600 dark:bg-slate-900 dark:text-white" />
            </label>
            <label className="block text-sm font-semibold text-darkBlue dark:text-slate-200">
              Organization (optional)
              <input name="company" value={profileForm.company} onChange={updateProfileField("company")} className="mt-2 h-14 w-full rounded-2xl border border-aboutCardBg bg-white px-4 text-base font-normal text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10 dark:border-slate-600 dark:bg-slate-900 dark:text-white" />
            </label>
            <label className="block text-sm font-semibold text-darkBlue dark:text-slate-200">
              Organization type
              <select name="organizationType" value={profileForm.organizationType} onChange={updateProfileField("organizationType")} className="mt-2 h-14 w-full rounded-2xl border border-aboutCardBg bg-white px-4 text-base font-normal text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10 dark:border-slate-600 dark:bg-slate-900 dark:text-white">
                <option value="Individual">Individual</option>
                <option value="Private organization">Private organization</option>
                <option value="Government / public sector">Government / public sector</option>
              </select>
            </label>
            {profileError && <p role="alert" className="text-sm font-semibold text-red-600">{profileError}</p>}
            {profileSaved && <p role="status" className="text-sm font-semibold text-emerald-600">Profile updated successfully.</p>}
            <button type="submit" className="btn-style min-h-12 w-full mx-auto rounded-full bg-primary px-5 py-3 text-lg font-bold text-white shadow-[0_8px_20px_rgba(252,48,48,.2)]">
              Save
            </button>
          </form>
        </section>
      )}

      {tab === "overview" && <>
        <div className="grid grid-cols-2 gap-3 xl:grid-cols-4 sm:gap-4">
          <Stat title="Needs your action" value="0" note="all clear" icon={Bell} tone="text-amber-500"/>
          <Stat title="Open requirements" value={openCount} note="waiting for responses" icon={ClipboardList}/>
          <Stat title="Responses to review" value={responseCount} note={responseCount ? "compare and choose" : "none yet"} icon={MessageSquare} tone="text-violet-500"/>
          <Stat title="Projects in progress" value={activeCount} note="0 completed" icon={BriefcaseBusiness} tone="text-orange-500"/>
        </div>
        <section className="mt-4 rounded-2xl border border-aboutCardBg bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-darkBackground sm:p-5">
          <h2 className="text-base font-bold">What to do next</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Start here: describe what you need and we will find qualified providers.</p>
          <button onClick={() => setShowPostModal(true)} className="mt-3 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-xs font-bold text-white"><Plus size={14}/> Post a Requirement</button>
        </section>
        <section className="mt-4 rounded-2xl border border-aboutCardBg bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-darkBackground sm:p-5">
          <div className="flex items-center justify-between gap-3"><h2 className="text-base font-bold">My requirements and projects</h2><button onClick={() => selectTab("requirements")} className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold dark:border-slate-700">View all</button></div>
          <div className="mt-3">{requirements.length ? requirementList : <p className="text-sm text-slate-500 dark:text-slate-400">Nothing yet. Post your first requirement. It takes about 5 minutes.</p>}</div>
        </section>
      </>}

      {tab === "requirements" && <>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-xl font-bold">My Requirements</h2><p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Manage requirements and review incoming responses.</p></div><button onClick={() => setShowPostModal(true)} className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-bold text-white"><Plus size={16}/> Post a Requirement</button></div>
        <div className="mb-4 grid gap-2 sm:grid-cols-[1fr_210px]"><div className="relative"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/><input value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Search requirements..." className={`${field} mt-0 pl-9`}/></div><select value={statusFilter} onChange={(e)=>setStatusFilter(e.target.value)} className={`${field} mt-0`}><option>All</option>{Object.keys(statusStyles).map((x)=><option key={x}>{x}</option>)}</select></div>
        {requirementList}
      </>}

      {tab === "responses" && <Empty title="No responses to review yet." description="When providers respond to your open requirements, you can compare their approach, pricing and timelines here." action="View my requirements" onAction={() => selectTab("requirements")}/>}
      {tab === "projects" && <Empty title="No active projects yet." description="Once you select a provider, your project workspace and delivery progress will appear here." action="View my requirements" onAction={() => selectTab("requirements")}/>}
      {tab === "messages" && <MessageSection audience="client" />}
      {tab === "payments" && <PaymentsSection audience="client" />}
      {tab === "milestones" && (
        <section>
          <h2 className="mb-4 text-xl font-bold text-darkBlue dark:text-white">Milestones</h2>
          <div className="overflow-x-auto rounded-2xl border border-aboutCardBg bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-darkBackground sm:p-5">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead><tr className="border-b border-aboutCardBg text-slate-500 dark:border-slate-700 dark:text-slate-400">
                {["Project", "Milestone", "Responsible", "Due", "Required deliverable", "Amount", "Status"].map((heading) => <th key={heading} className="px-3 py-3 font-semibold">{heading}</th>)}
              </tr></thead>
              <tbody><tr className="border-b border-aboutCardBg dark:border-slate-700"><td colSpan={7} className="px-3 py-5 text-sm text-slate-500 dark:text-slate-400">Nothing here yet.</td></tr></tbody>
            </table>
          </div>
        </section>
      )}

      {tab === "deliverables" && (
        <section className="space-y-6">
          <div>
            <h2 className="mb-3 text-xl font-bold text-darkBlue dark:text-white">Awaiting your review (0)</h2>
            <div className="flex min-h-[108px] items-center justify-center rounded-2xl border border-aboutCardBg bg-white px-5 py-8 text-center text-sm text-slate-500 shadow-sm dark:border-slate-700 dark:bg-darkBackground dark:text-slate-400">
              No deliverables are waiting for review.
            </div>
          </div>
          <div>
            <h2 className="mb-3 text-xl font-bold text-darkBlue dark:text-white">Deliverable history</h2>
            <div className="flex min-h-[108px] items-center justify-center rounded-2xl border border-aboutCardBg bg-white px-5 py-8 text-center text-sm text-slate-500 shadow-sm dark:border-slate-700 dark:bg-darkBackground dark:text-slate-400">
              No completed deliverables yet.
            </div>
          </div>
        </section>
      )}

      {tab === "documents" && (
        <section>
          <h2 className="mb-4 text-xl font-bold text-darkBlue dark:text-white">Project documents</h2>
          <div className="overflow-x-auto rounded-2xl border border-aboutCardBg bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-darkBackground sm:p-5">
            <table className="w-full min-w-[620px] border-collapse text-left text-sm">
              <thead><tr className="border-b border-aboutCardBg text-slate-500 dark:border-slate-700 dark:text-slate-400">
                {["Document", "Type", "Project", "Added by", "Date"].map((heading) => <th key={heading} className="px-3 py-3 font-semibold">{heading}</th>)}
              </tr></thead>
              <tbody><tr className="border-b border-aboutCardBg dark:border-slate-700"><td colSpan={5} className="px-3 py-5 text-sm text-slate-500 dark:text-slate-400">Nothing here yet.</td></tr></tbody>
            </table>
          </div>
        </section>
      )}

      {tab === "notifications" && (
        <section>
          <h2 className="mb-4 text-xl font-bold text-darkBlue dark:text-white">Notifications</h2>
          <div className="rounded-2xl border border-aboutCardBg bg-white px-5 py-7 text-sm text-slate-500 shadow-sm dark:border-slate-700 dark:bg-darkBackground dark:text-slate-400">
            Nothing yet.
          </div>
        </section>
      )}

      {tab === "support" && (
        <section className="grid items-start gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-aboutCardBg bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-darkBackground sm:p-6">
            <h2 className="text-xl font-bold text-darkBlue dark:text-white">Contact the Freevance team</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">Questions about a requirement, a payment or an issue? Send us a message and we will reply within one business day.</p>
            <form className="mt-5 space-y-4" onSubmit={(e) => { e.preventDefault(); if (!supportMessage.trim()) return; setSupportSent(true); setSupportMessage(""); }}>
              <label className={label}>Topic
                <select value={supportTopic} onChange={(e) => setSupportTopic(e.target.value)} className={field}>
                  {["Requirement or opportunity", "Payment", "Project issue", "Account or profile", "Other"].map((topic) => <option key={topic}>{topic}</option>)}
                </select>
              </label>
              <label className={label}>Message
                <textarea rows={5} value={supportMessage} onChange={(e) => { setSupportMessage(e.target.value); setSupportSent(false); }} placeholder="How can we help?" className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-800 outline-none focus:border-primary dark:border-slate-600 dark:bg-darkBackground dark:text-white"/>
              </label>
              {supportSent && <p role="status" className="text-sm font-semibold text-emerald-600">Your message has been prepared.</p>}
              <button type="submit" className="btn-style min-h-12 w-full rounded-full bg-primary px-5 py-3 text-sm font-bold text-white">Send message</button>
              <p className="text-xs text-slate-400">Demo UI: messages are not sent to Freevance yet.</p>
            </form>
          </div>

          <div className="rounded-2xl border border-aboutCardBg bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-darkBackground sm:p-6">
            <h2 className="text-xl font-bold text-darkBlue dark:text-white">Other ways to reach us</h2>
            <div className="mt-4 space-y-4 text-sm text-slate-700 dark:text-slate-200">
              <div className="flex items-center justify-between gap-3"><span className="inline-flex items-center gap-2"><Phone size={15} className="text-primary"/> Phone</span><strong>1-833-374-7366</strong></div>
              <div className="flex items-center justify-between gap-3"><span className="inline-flex items-center gap-2"><Mail size={15} className="text-primary"/> Email</span><strong>support@freevance.com</strong></div>
              <div className="flex items-center justify-between gap-3"><span className="inline-flex items-center gap-2"><MapPin size={15} className="text-primary"/> Address</span><strong className="text-right">PO Box 1084, Columbia, SC 29202</strong></div>
            </div>
            <div className="mt-5 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm leading-6 text-blue-900 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-200">
              Have a problem with a specific project? Open the project workspace and choose <strong>Raise an Issue</strong>. Records stay with the project.
            </div>
            <h3 className="mb-3 mt-5 text-lg font-bold text-darkBlue dark:text-white">Common questions</h3>
            <div className="space-y-3">
              <details className="rounded-xl border border-aboutCardBg px-4 py-4 dark:border-slate-700">
                <summary className="cursor-pointer font-semibold text-darkBlue dark:text-white">When is a milestone paid?</summary>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">Milestone payments are handled according to the agreed project terms after the required work is reviewed and approved.</p>
              </details>
              <details className="rounded-xl border border-aboutCardBg px-4 py-4 dark:border-slate-700">
                <summary className="cursor-pointer font-semibold text-darkBlue dark:text-white">How do I request a revision?</summary>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">Open the relevant project and discuss the requested changes with your provider before approving the deliverable.</p>
              </details>
              <details className="rounded-xl border border-aboutCardBg px-4 py-4 dark:border-slate-700">
                <summary className="cursor-pointer font-semibold text-darkBlue dark:text-white">How do I change my profile?</summary>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">Open your dashboard menu and select My profile to edit your client details.</p>
              </details>
            </div>
          </div>
        </section>
      )}
    </div>

    {showPostModal && <div className="fixed inset-0 z-[200] flex items-center justify-center bg-darkBackground/65 px-3 py-5 backdrop-blur-sm" onMouseDown={(e)=>{if(e.target===e.currentTarget)setShowPostModal(false);}}>
      <div role="dialog" aria-modal="true" aria-labelledby="post-requirement-title" className="relative max-h-[92vh] w-full max-w-[680px] overflow-y-auto rounded-[24px] bg-white p-5 shadow-2xl dark:border dark:border-slate-700 dark:bg-darkBackground sm:p-7">
        <button onClick={()=>setShowPostModal(false)} aria-label="Close" className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-200"><X size={18}/></button>
        <h2 id="post-requirement-title" className="pr-10 text-xl font-bold">Post a Requirement</h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Tell us what you need. Add the key details to help identify suitable providers.</p>
        <form onSubmit={submitRequirement} className="mt-5 space-y-4">
          <label className={label}>Requirement title<input required value={form.title} onChange={updateForm("title")} placeholder="e.g. Build a responsive business website" className={field}/></label>
          <label className={label}>Main service category<select required value={form.category} onChange={updateForm("category")} className={field}><option value="">Select a category</option>{["Mobile Apps","Web Development","UI/UX Design","Content Writing","Digital Marketing","Data & Analytics","Data Entry","Consulting & Advisory","Operations & Admin Support","Other"].map((v)=><option key={v}>{v}</option>)}</select></label>
          <label className={label}>Describe your requirement<textarea required rows={4} value={form.description} onChange={updateForm("description")} placeholder="Describe the work, expected outcomes and important details..." className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-800 outline-none focus:border-primary dark:border-slate-600 dark:bg-darkBackground dark:text-white"/></label>
          <div className="grid gap-3 sm:grid-cols-2"><label className={label}>Minimum budget<input type="number" min="0" value={form.minBudget} onChange={updateForm("minBudget")} placeholder="e.g. 500" className={field}/></label><label className={label}>Maximum budget<input type="number" min="0" value={form.maxBudget} onChange={updateForm("maxBudget")} placeholder="e.g. 1500" className={field}/></label></div>
          <div className="grid gap-3 sm:grid-cols-2"><label className={label}>Expected timeline<input value={form.timeline} onChange={updateForm("timeline")} placeholder="e.g. 4–6 weeks" className={field}/></label><label className={label}>Work arrangement<select value={form.location} onChange={updateForm("location")} className={field}><option>Remote</option><option>On-site</option><option>Hybrid</option></select></label></div>
          <label className={label}>Response deadline (optional)<input type="date" value={form.deadline} onChange={updateForm("deadline")} className={field}/></label>
          {formError && <p role="alert" className="text-sm font-semibold text-red-600">{formError}</p>}
          <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end"><button type="button" onClick={()=>setShowPostModal(false)} className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold dark:border-slate-600">Cancel</button><button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-bold text-white btn-style"><Send size={15}/> Submit Requirement</button></div>
          <p className="text-[11px] text-slate-400">Demo UI: this form stores the requirement in component state only; it is not submitted to Freevance or saved across refreshes.</p>
        </form>
      </div>
    </div>}
  </main>;
}
