import type { PreviewType } from "../data/portfolio";

interface ProjectPreviewProps {
  type: PreviewType;
  compact?: boolean;
}

export function ProjectPreview({ type, compact = false }: ProjectPreviewProps) {
  const heightClass = compact ? "min-h-[214px]" : "min-h-[248px]";

  if (type === "crm") {
    return (
      <div
        className={`relative overflow-hidden rounded-xl border border-amber-500/25 bg-gradient-to-br from-[#17130E] via-[#121114] to-[#1A140C] p-4 text-neutral-100 shadow-inner ${heightClass}`}
      >
        <div className="mb-3 flex items-center justify-between border-b border-amber-200/10 pb-2.5 text-[11px]">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            <span className="font-mono font-medium tracking-wide text-amber-200">SUPREME POWER · CRM</span>
          </div>
          <span className="rounded-full border border-amber-400/35 bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] text-amber-200">
            PAYHERO M-PESA
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 text-[11px]">
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
            <div className="text-[10px] text-neutral-400">Client Quote</div>
            <div className="mt-1 font-semibold text-white">KES 184,500</div>
            <div className="mt-1 text-[10px] text-amber-300">jsPDF Export</div>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
            <div className="text-[10px] text-neutral-400">Stock Lock</div>
            <div className="mt-1 font-semibold text-white">Reserved</div>
            <div className="mt-1 text-[10px] text-sky-300">Atomic SQL</div>
          </div>
          <div className="rounded-lg border border-emerald-400/30 bg-emerald-500/10 p-2.5">
            <div className="text-[10px] text-emerald-200/80">Settlement</div>
            <div className="mt-1 font-semibold text-emerald-200">Verified Paid</div>
            <div className="mt-1 text-[10px] text-emerald-300">Receipt Sent</div>
          </div>
        </div>

        <div className="mt-3 rounded-lg border border-white/10 bg-black/35 p-2.5 text-[11px]">
          <div className="flex items-center justify-between font-mono text-[10px] text-neutral-400">
            <span>SECURITY &amp; QA PIPELINE</span>
            <span className="text-amber-300">PGLITE TESTS PASS</span>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5 font-mono text-[10px]">
            <span className="rounded bg-amber-500/15 px-2 py-0.5 text-amber-200">Auth.js Owner Scope</span>
            <span className="rounded bg-white/10 px-2 py-0.5 text-neutral-200">Service Bookings</span>
            <span className="rounded bg-white/10 px-2 py-0.5 text-neutral-200">Vercel Blob</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === "afyastock") {
    return (
      <div
        className={`relative overflow-hidden rounded-xl border border-emerald-500/25 bg-gradient-to-br from-[#0B1714] via-[#0D1415] to-[#0A1A15] p-4 text-neutral-100 shadow-inner ${heightClass}`}
      >
        <div className="mb-3 flex items-center justify-between border-b border-emerald-200/10 pb-2.5 text-[11px]">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="font-mono font-medium tracking-wide text-emerald-300">AFYASTOCK · SAAS POS</span>
          </div>
          <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-200">
            OFFLINE PWA
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
            <div className="text-[10px] text-neutral-400">Tenant Branch</div>
            <div className="mt-0.5 text-xs font-semibold text-white">Westlands Hub</div>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
            <div className="text-[10px] text-neutral-400">Catalog Index</div>
            <div className="mt-0.5 text-xs font-semibold text-emerald-300">KEML + Alias</div>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
            <div className="text-[10px] text-neutral-400">Stock Rule</div>
            <div className="mt-0.5 text-xs font-semibold text-teal-300">Strict FEFO</div>
          </div>
        </div>

        <div className="mt-3 space-y-1.5 rounded-lg border border-white/10 bg-black/35 p-2.5 font-mono text-[11px]">
          <div className="flex items-center justify-between text-neutral-400">
            <span>EXPIRY-SORTED BATCHES</span>
            <span>EXP · ON HAND</span>
          </div>
          <div className="flex items-center justify-between rounded bg-emerald-500/15 px-2 py-1 text-emerald-200">
            <span>Amoxicillin 500mg · #B24</span>
            <span>04/27 · 140</span>
          </div>
          <div className="flex items-center justify-between rounded bg-white/[0.04] px-2 py-1 text-neutral-300">
            <span>Delivery Import · OCR/CSV</span>
            <span className="text-emerald-300">Synced</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === "taifacare") {
    return (
      <div
        className={`relative overflow-hidden rounded-xl border border-indigo-500/25 bg-gradient-to-br from-[#0E1124] via-[#101322] to-[#13112B] p-4 text-neutral-100 shadow-inner ${heightClass}`}
      >
        <div className="mb-3 flex items-center justify-between border-b border-indigo-200/10 pb-2.5 text-[11px]">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-indigo-400" />
            <span className="font-mono font-medium tracking-wide text-indigo-200">TAIFACARE · MV3 EXTENSION</span>
          </div>
          <span className="rounded-full border border-rose-400/40 bg-rose-500/15 px-2 py-0.5 font-mono text-[10px] text-rose-200">
            NEWS2 ESCALATION: 5
          </span>
        </div>

        <div className="mb-2.5 flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-2 text-[11px]">
          <div>
            <div className="font-semibold text-white">Shadow DOM Overlay · Ward B</div>
            <div className="text-[10px] text-indigo-200/75">OpenMRS 3.x REST · FHIR R4 Writeback</div>
          </div>
          <span className="rounded bg-indigo-500/25 px-2 py-0.5 font-mono text-[10px] text-indigo-200">
            5-RIGHTS OK
          </span>
        </div>

        <div className="rounded-lg border border-white/10 bg-black/35 p-2.5 font-mono text-[10px]">
          <div className="grid grid-cols-5 gap-1.5 pb-1.5 text-neutral-400">
            <span className="col-span-2">SHIFT eMAR GRID</span>
            <span className="text-center">06:00</span>
            <span className="text-center">14:00</span>
            <span className="text-center">22:00</span>
          </div>
          <div className="grid grid-cols-5 items-center gap-1.5 py-1">
            <span className="col-span-2 truncate text-neutral-200">Ceftriaxone 1g IV</span>
            <span className="rounded bg-emerald-500/20 py-0.5 text-center text-emerald-300">GIVEN</span>
            <span className="rounded bg-amber-500/20 py-0.5 text-center text-amber-300">DUE</span>
            <span className="rounded bg-white/10 py-0.5 text-center text-neutral-400">SCHED</span>
          </div>
          <div className="grid grid-cols-5 items-center gap-1.5 py-1">
            <span className="col-span-2 truncate text-neutral-200">Paracetamol 1g PO</span>
            <span className="rounded bg-emerald-500/20 py-0.5 text-center text-emerald-300">GIVEN</span>
            <span className="rounded bg-emerald-500/20 py-0.5 text-center text-emerald-300">GIVEN</span>
            <span className="rounded bg-white/10 py-0.5 text-center text-neutral-400">SCHED</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-sky-500/25 bg-gradient-to-br from-[#0B1622] via-[#0D1724] to-[#0B1C29] p-4 text-neutral-100 shadow-inner ${heightClass}`}
    >
      <div className="mb-3 flex items-center justify-between border-b border-sky-200/10 pb-2.5 text-[11px]">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-sky-400" />
          <span className="font-mono font-medium tracking-wide text-sky-200">TELEMEDX · LIVE VIDEO</span>
        </div>
        <span className="rounded-full border border-sky-400/35 bg-sky-500/15 px-2 py-0.5 font-mono text-[10px] text-sky-200">
          JITSI MEET ROOM
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5 text-[11px]">
        <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
          <div className="font-mono text-[10px] text-neutral-400">01 · GUIDED TRIAGE</div>
          <div className="mt-1.5 flex flex-wrap gap-1">
            <span className="rounded bg-sky-500/20 px-1.5 py-0.5 text-[10px] text-sky-200">Fever</span>
            <span className="rounded bg-sky-500/20 px-1.5 py-0.5 text-[10px] text-sky-200">Fatigue</span>
          </div>
          <div className="mt-2 text-[10px] text-neutral-300">Match: GP Video Consult</div>
        </div>

        <div className="rounded-lg border border-sky-400/30 bg-sky-500/10 p-2.5">
          <div className="font-mono text-[10px] text-sky-300">02 · LIVE SESSION</div>
          <div className="mt-1.5 font-semibold text-white">Dr. Amina K.</div>
          <div className="mt-0.5 text-[10px] text-neutral-300">Confirmed · 14:30 EAT</div>
          <div className="mt-2 inline-block rounded bg-sky-400 px-2 py-0.5 font-mono text-[10px] font-semibold text-neutral-950">
            Join Video Room
          </div>
        </div>
      </div>

      <div className="mt-2.5 flex items-center justify-between rounded-lg border border-white/10 bg-black/35 px-2.5 py-2 font-mono text-[10px] text-neutral-300">
        <span>Zero App Install · Desktop &amp; Mobile Web</span>
        <span className="text-sky-300">Rating Saved</span>
      </div>
    </div>
  );
}
