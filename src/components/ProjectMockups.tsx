"use client";

import { useState } from "react";
import {
  Check,
  Coffee,
  Database,
  GripVertical,
  KeyRound,
  Link2,
  MapPin,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import { handleRovingTabKeyDown, makeTabId } from "@/lib/tabNavigation";

const FREELANCE_ROLES = ["Client", "Freelancer", "Admin"] as const;
const PORTFOLIO_MODULES = ["milestone", "azure", "memory"] as const;
const PORTFOLIO_MODULE_LABELS: Record<(typeof PORTFOLIO_MODULES)[number], string> = {
  milestone: "Milestone Simulator",
  azure: "Azure Explorer",
  memory: "Memory Game",
};

/**
 * 1. Interactive FreelanceChain Collaboration Platform browser mockup
 * Users can toggle between the three real role-specific workspaces.
 */
export function FreelanceChainMockup() {
  const [role, setRole] = useState<"Client" | "Freelancer" | "Admin">("Client");

  const boardData: Record<
    "Client" | "Freelancer" | "Admin",
    {
      subtitle: string;
      columns: { label: string; tasks: string[] }[];
      meta: string;
    }
  > = {
    Client: {
      subtitle: "Hiring & milestone approval workspace",
      columns: [
        { label: "Active Briefs", tasks: ["Landing Page UI", "API Contract"] },
        { label: "In Review", tasks: ["Checkout Flow v2"] },
        { label: "Approved", tasks: ["Wireframe Deck"] },
      ],
      meta: "Cookie Auth + CSRF Verified",
    },
    Freelancer: {
      subtitle: "Task execution & milestone delivery board",
      columns: [
        { label: "To Do", tasks: ["Mobile Nav Fix", "Form Validation"] },
        { label: "In Progress", tasks: ["Milestone 02 API"] },
        { label: "Submitted", tasks: ["Hero Prototype"] },
      ],
      meta: "Drag-and-drop Kanban enabled",
    },
    Admin: {
      subtitle: "Role governance & platform monitoring",
      columns: [
        { label: "Access Control", tasks: ["Client RBAC", "Freelancer RBAC"] },
        { label: "AI Assisted", tasks: ["Gemini Workflow"] },
        { label: "Health", tasks: ["Vercel + Render"] },
      ],
      meta: "Protected Admin Route",
    },
  };

  const active = boardData[role];

  return (
    <div className="overflow-hidden rounded-xl border border-ink/12 bg-white shadow-[0_24px_55px_-28px_rgba(17,17,16,0.28)]">
      {/* Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-hair bg-surface px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-ink/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink/10" />
        </div>
        <span className="rounded bg-white px-2.5 py-0.5 font-mono text-[10px] text-muted border border-border-hair">
          freelancechain · workspace
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[9.5px] text-whatsapp">
          <ShieldCheck className="h-3 w-3" />
          {role} Role
        </span>
      </div>

      {/* Role Switcher */}
      <div className="flex flex-col gap-3 border-b border-border-hair bg-[#FAFAF8] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[12.5px] font-semibold text-ink">FreelanceChain</p>
          <p className="text-[11px] text-muted">{active.subtitle}</p>
        </div>
        <div
          role="tablist"
          aria-label="Preview FreelanceChain role workspace"
          className="inline-flex rounded-full border border-border-hair bg-surface p-0.5"
        >
          {FREELANCE_ROLES.map((tab) => {
            const isSelected = role === tab;
            return (
              <button
                key={tab}
                id={makeTabId("fc-role", tab)}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="fc-role-panel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setRole(tab)}
                onKeyDown={(e) =>
                  handleRovingTabKeyDown(e, FREELANCE_ROLES, tab, setRole, "fc-role")
                }
                className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-[background-color,color,box-shadow] duration-200 cursor-pointer ${
                  isSelected
                    ? "bg-ink text-canvas shadow-xs"
                    : "text-muted hover:text-ink"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Board Preview */}
      <div
        id="fc-role-panel"
        role="tabpanel"
        aria-labelledby={makeTabId("fc-role", role)}
        className="grid grid-cols-1 gap-2.5 bg-canvas/70 p-4 sm:grid-cols-3"
      >
        {active.columns.map((col, ci) => (
          <div
            key={col.label}
            className="rounded-lg border border-border-hair bg-white p-2.5"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-muted">
                {col.label}
              </span>
              <span className="font-mono text-[9.5px] text-accent">
                {col.tasks.length}
              </span>
            </div>
            <div className="space-y-1.5">
              {col.tasks.map((task) => (
                <div
                  key={task}
                  className={`flex items-center gap-1.5 rounded-md border px-2 py-1.5 text-[11px] font-medium ${
                    ci === 1
                      ? "border-accent/25 bg-accent/[0.04] text-ink"
                      : "border-border-hair bg-canvas/70 text-ink-soft"
                  }`}
                >
                  <GripVertical className="h-3 w-3 shrink-0 text-muted/50" />
                  <span className="truncate">{task}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Footer status bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-hair bg-ink px-4 py-2 text-[10px] font-mono text-canvas/70">
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="h-3 w-3 text-accent-bright" />
          Google Gemini Integration
        </span>
        <span>{active.meta}</span>
      </div>
    </div>
  );
}

/**
 * 2. Interactive Developer Portfolio mockup with 3 switchable browser experiences
 */
export function InteractivePortfolioMockup() {
  const [exp, setExp] = useState<"milestone" | "azure" | "memory">("milestone");

  return (
    <div className="overflow-hidden rounded-xl border border-ink/12 bg-white shadow-[0_20px_45px_-26px_rgba(17,17,16,0.24)]">
      <div className="flex items-center justify-between border-b border-border-hair bg-surface px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-ink/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink/10" />
        </div>
        <span className="font-mono text-[10px] text-muted">
          keyboard-accessible · github pages
        </span>
      </div>

      <div className="border-b border-border-hair bg-[#FAFAF8] px-4 py-2.5">
        <div
          role="tablist"
          aria-label="Preview interactive portfolio modules"
          className="flex flex-wrap gap-1.5"
        >
          {PORTFOLIO_MODULES.map((tabId) => {
            const isSelected = exp === tabId;
            return (
              <button
                key={tabId}
                id={makeTabId("portfolio-mod", tabId)}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="portfolio-mod-panel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setExp(tabId)}
                onKeyDown={(e) =>
                  handleRovingTabKeyDown(
                    e,
                    PORTFOLIO_MODULES,
                    tabId,
                    setExp,
                    "portfolio-mod"
                  )
                }
                className={`rounded-md px-2.5 py-1 text-[10.5px] font-semibold transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-ink text-canvas"
                    : "bg-surface text-muted hover:text-ink"
                }`}
              >
                {PORTFOLIO_MODULE_LABELS[tabId]}
              </button>
            );
          })}
        </div>
      </div>

      <div
        id="portfolio-mod-panel"
        role="tabpanel"
        aria-labelledby={makeTabId("portfolio-mod", exp)}
        className="min-h-[154px] bg-canvas/60 p-4 flex flex-col justify-center"
      >
        {exp === "milestone" && (
          <div className="space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-accent">
              Interactive Delivery Timeline
            </p>
            <div className="grid grid-cols-4 gap-2">
              {["Brief", "Build", "QA", "Launch"].map((s, idx) => (
                <div
                  key={s}
                  className={`rounded-lg border p-2 text-center ${
                    idx < 3
                      ? "border-ink/15 bg-white text-ink"
                      : "border-accent/40 bg-accent/[0.06] text-accent"
                  }`}
                >
                  <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-ink/8 mb-1">
                    <Check className="h-2.5 w-2.5" />
                  </span>
                  <span className="block text-[10px] font-semibold">{s}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {exp === "azure" && (
          <div className="space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-accent">
              Cloud Resource Directory
            </p>
            <div className="grid grid-cols-2 gap-2">
              {["App Service", "SQL Database", "Blob Storage", "Key Vault"].map(
                (item) => (
                  <div
                    key={item}
                    className="flex items-center justify-between rounded-md border border-border-hair bg-white px-2.5 py-2 text-[11px] font-medium text-ink"
                  >
                    <span>{item}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-whatsapp" />
                  </div>
                )
              )}
            </div>
          </div>
        )}

        {exp === "memory" && (
          <div className="space-y-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-accent">
              Browser-Native State Game
            </p>
            <div className="grid grid-cols-4 gap-2">
              {["HTML", "?", "CSS", "?", "?", "JS", "JS", "HTML"].map(
                (tile, i) => (
                  <div
                    key={i}
                    className={`rounded-md py-2.5 text-center font-mono text-[10px] font-semibold border ${
                      tile === "?"
                        ? "border-ink bg-ink text-canvas/60"
                        : "border-accent/35 bg-white text-ink"
                    }`}
                  >
                    {tile}
                  </div>
                )
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * 3. Question Paper Hub relational PostgreSQL schema mockup
 */
export function QuestionPaperHubMockup() {
  return (
    <div className="overflow-hidden rounded-xl border border-border-dark bg-[#141413] text-canvas shadow-[0_20px_45px_-26px_rgba(17,17,16,0.4)]">
      <div className="flex items-center justify-between border-b border-border-dark bg-[#1B1B19] px-4 py-2.5">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-canvas/70">
          <Database className="h-3 w-3 text-accent-bright" />
          postgresql · schema blueprint
        </span>
        <span className="inline-flex items-center gap-1 rounded bg-whatsapp/20 px-2 py-0.5 font-mono text-[9.5px] text-[#7CE0A0]">
          GET /health · 200
        </span>
      </div>

      <div className="space-y-3 p-4 font-mono text-[10.5px]">
        <div className="rounded-lg border border-border-dark bg-[#1B1B19] p-3">
          <div className="flex items-center justify-between text-canvas pb-1.5 border-b border-border-dark">
            <span className="font-semibold">papers</span>
            <span className="text-[9.5px] text-accent-bright">INDEXED</span>
          </div>
          <div className="mt-2 space-y-1 text-canvas/70">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1">
                <KeyRound className="h-2.5 w-2.5 text-accent-bright" /> id
              </span>
              <span>UUID PK</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1">
                <Link2 className="h-2.5 w-2.5 text-canvas/45" /> subject_id
              </span>
              <span>UUID FK</span>
            </div>
            <div className="flex items-center justify-between">
              <span>academic_year</span>
              <span>INT INDEX</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between rounded-lg border border-border-dark bg-[#181816] px-3 py-2 text-canvas/65">
          <span className="inline-flex items-center gap-1.5">
            <Terminal className="h-3 w-3 text-accent-bright" />
            TypeScript + FK Constraints
          </span>
          <span className="text-canvas/45">SQL</span>
        </div>
      </div>
    </div>
  );
}

/**
 * 4. Clearly labeled Concept Demo mockup for local hospitality businesses
 */
export function ConceptCafeMockup() {
  return (
    <div className="overflow-hidden rounded-xl border border-ink/12 bg-[#1D1815] text-[#F6F1E9] shadow-[0_24px_55px_-28px_rgba(17,17,16,0.35)]">
      <div className="flex items-center justify-between border-b border-[#342B26] px-4 py-2.5">
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#F6F1E9]/65">
          <Coffee className="h-3 w-3 text-[#E0A976]" />
          CONCEPT DEMO · NOT A REAL CLIENT
        </span>
        <span className="font-mono text-[9.5px] text-[#E0A976]">
          LOCAL BUSINESS UI
        </span>
      </div>
      <div className="grid gap-4 p-5 sm:grid-cols-12 sm:items-center">
        <div className="sm:col-span-7">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#E0A976]">
            Small-Batch Roastery
          </p>
          <p className="mt-2 font-serif text-[30px] leading-[1.02] text-[#F6F1E9]">
            Slow morning pours, <em className="text-[#E0A976]">roasted</em> fresh daily.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-[#F6F1E9] px-3.5 py-1.5 text-[10.5px] font-semibold text-[#1D1815]">
              View Menu
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#4A3D36] px-3 py-1.5 text-[10.5px] text-[#F6F1E9]/85">
              <MapPin className="h-3 w-3 text-[#E0A976]" />
              Visit Café
            </span>
          </div>
        </div>
        <div className="space-y-2 rounded-lg border border-[#342B26] bg-[#26201C] p-3.5 sm:col-span-5">
          {[
            { name: "Filter Kaapi", price: "₹180" },
            { name: "Cold Brew Tonic", price: "₹240" },
            { name: "Sourdough Toast", price: "₹290" },
          ].map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between border-b border-[#342B26] pb-1.5 last:border-none last:pb-0 text-[11px]"
            >
              <span className="text-[#F6F1E9]/85">{item.name}</span>
              <span className="font-mono text-[#E0A976]">{item.price}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
