import type { PreviewType } from "../data/portfolio";

interface ProjectPreviewProps {
  type: PreviewType;
  compact?: boolean;
}

export function ProjectPreview({ type, compact = false }: ProjectPreviewProps) {
  const heightClass = compact ? "min-h-[214px]" : "min-h-[252px]";

  if (type === "crm") {
    return (
      <div
        className={`relative overflow-hidden rounded-xl border border-amber-400/30 bg-linear-to-br from-[#23140A] via-[#150E1B] to-[#27111A] p-4 text-neutral-100 shadow-inner ${heightClass}`}
      >
        <div aria-hidden className="pointer-events-none absolute -top-12 -right-10 h-32 w-32 rounded-full bg-orange-500/25 blur-2xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-rose-500/20 blur-2xl" />

        <div className="relative mb-3 flex items-center justify-between border-b border-amber-300/15 pb-2.5 text-[11px]">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-linear-to-r from-amber-300 to-orange-500 shadow-sm shadow-amber-400/60" />
            <span className="font-mono font-bold tracking-wide text-amber-200">SUPREME POWER · CRM</span>
          </div>
          <span className="rounded-full bg-linear-to-r from-amber-300 to-orange-400 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-orange-950">
            PAYHERO M-PESA
          </span>
        </div>

        <div className="relative grid grid-cols-3 gap-2 text-[11px]">
          <div className="rounded-xl border border-amber-300/20 bg-amber-500/10 p-2.5">
            <div className="text-[10px] text-amber-200/80">Client Quote</div>
            <div className="mt-1 font-bold text-white">KES 184,500</div>
            <div className="mt-1 font-mono text-[10px] text-amber-300">jsPDF Export</div>
          </div>
          <div className="rounded-xl border border-sky-400/25 bg-sky-500/10 p-2.5">
            <div className="text-[10px] text-sky-200/80">Stock Lock</div>
            <div className="mt-1 font-bold text-white">Reserved</div>
            <div className="mt-1 font-mono text-[10px] text-cyan-300">Atomic SQL</div>
          </div>
          <div className="rounded-xl border border-emerald-400/35 bg-emerald-500/15 p-2.5">
            <div className="text-[10px] text-emerald-200/80">Settlement</div>
            <div className="mt-1 font-bold text-lime-300">Verified Paid</div>
            <div className="mt-1 font-mono text-[10px] text-emerald-200">Receipt Sent</div>
          </div>
        </div>

        <div className="relative mt-3 rounded-xl border border-white/10 bg-black/35 p-2.5 text-[11px]">
          <div className="flex items-center justify-between font-mono text-[10px] text-amber-100/75">
            <span>SECURITY &amp; QA PIPELINE</span>
            <span className="font-bold text-lime-300">PGLITE TESTS PASS ✓</span>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5 font-mono text-[10px]">
            <span className="rounded-full bg-orange-500/25 px-2 py-0.5 font-semibold text-amber-200">Auth.js Owner Scope</span>
            <span className="rounded-full bg-rose-500/25 px-2 py-0.5 font-semibold text-rose-200">Service Bookings</span>
            <span className="rounded-full bg-amber-400/20 px-2 py-0.5 font-semibold text-amber-100">Vercel Blob</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === "afyastock") {
    return (
      <div
        className={`relative overflow-hidden rounded-xl border border-emerald-400/30 bg-linear-to-br from-[#071D17] via-[#0B1721] to-[#0E2215] p-4 text-neutral-100 shadow-inner ${heightClass}`}
      >
        <div aria-hidden className="pointer-events-none absolute -top-12 -right-10 h-32 w-32 rounded-full bg-emerald-400/25 blur-2xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-lime-400/20 blur-2xl" />

        <div className="relative mb-3 flex items-center justify-between border-b border-emerald-300/15 pb-2.5 text-[11px]">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-linear-to-r from-lime-300 to-emerald-400 shadow-sm shadow-emerald-400/60" />
            <span className="font-mono font-bold tracking-wide text-emerald-200">AFYASTOCK · SAAS POS</span>
          </div>
          <span className="rounded-full bg-linear-to-r from-lime-300 to-emerald-400 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-emerald-950">
            OFFLINE PWA
          </span>
        </div>

        <div className="relative grid grid-cols-3 gap-2">
          <div className="rounded-xl border border-emerald-400/20 bg-emerald-500/10 p-2.5">
            <div className="text-[10px] text-emerald-200/75">Tenant Branch</div>
            <div className="mt-0.5 text-xs font-bold text-white">Westlands Hub</div>
          </div>
          <div className="rounded-xl border border-teal-400/25 bg-teal-500/10 p-2.5">
            <div className="text-[10px] text-teal-200/75">Catalog Index</div>
            <div className="mt-0.5 text-xs font-bold text-cyan-300">KEML + Alias</div>
          </div>
          <div className="rounded-xl border border-lime-400/30 bg-lime-400/15 p-2.5">
            <div className="text-[10px] text-lime-200/80">Stock Rule</div>
            <div className="mt-0.5 text-xs font-bold text-lime-300">Strict FEFO</div>
          </div>
        </div>

        <div className="relative mt-3 space-y-1.5 rounded-xl border border-white/10 bg-black/35 p-2.5 font-mono text-[11px]">
          <div className="flex items-center justify-between text-[10px] text-emerald-200/70">
            <span>EXPIRY-SORTED BATCHES</span>
            <span>EXP · ON HAND</span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-emerald-400/20 px-2.5 py-1 text-emerald-100">
            <span>Amoxicillin 500mg · #B24</span>
            <span className="font-bold text-lime-300">04/27 · 140</span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-teal-400/10 px-2.5 py-1 text-neutral-200">
            <span>Delivery Import · OCR/CSV</span>
            <span className="font-bold text-emerald-300">Synced ✓</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === "taifacare") {
    return (
      <div
        className={`relative overflow-hidden rounded-xl border border-violet-400/35 bg-linear-to-br from-[#131033] via-[#170F2E] to-[#261136] p-4 text-neutral-100 shadow-inner ${heightClass}`}
      >
        <div aria-hidden className="pointer-events-none absolute -top-12 -right-10 h-32 w-32 rounded-full bg-fuchsia-500/25 blur-2xl" />
        <div aria-hidden className="pointer-events-none absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-indigo-500/25 blur-2xl" />

        <div className="relative mb-3 flex items-center justify-between border-b border-violet-300/15 pb-2.5 text-[11px]">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-linear-to-r from-indigo-400 to-fuchsia-400 shadow-sm shadow-fuchsia-400/60" />
            <span className="font-mono font-bold tracking-wide text-violet-200">TAIFACARE · MV3 EXTENSION</span>
          </div>
          <span className="rounded-full bg-linear-to-r from-rose-500 to-pink-500 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-white">
            NEWS2: 5
          </span>
        </div>

        <div className="relative mb-2.5 flex items-center justify-between rounded-xl border border-violet-400/25 bg-violet-500/15 px-2.5 py-2 text-[11px]">
          <div>
            <div className="font-bold text-white">Shadow DOM Overlay · Ward B</div>
            <div className="text-[10px] text-fuchsia-200/80">OpenMRS 3.x REST · FHIR R4 Writeback</div>
          </div>
          <span className="rounded-full bg-linear-to-r from-indigo-400 to-fuchsia-400 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-slate-950">
            5-RIGHTS OK
          </span>
        </div>

        <div className="relative rounded-xl border border-white/10 bg-black/35 p-2.5 font-mono text-[10px]">
          <div className="grid grid-cols-5 gap-1.5 pb-1.5 text-violet-200/70">
            <span className="col-span-2">SHIFT eMAR GRID</span>
            <span className="text-center">06:00</span>
            <span className="text-center">14:00</span>
            <span className="text-center">22:00</span>
          </div>
          <div className="grid grid-cols-5 items-center gap-1.5 py-1">
            <span className="col-span-2 truncate text-white">Ceftriaxone 1g IV</span>
            <span className="rounded-md bg-emerald-400/25 py-0.5 text-center font-bold text-lime-300">GIVEN</span>
            <span className="rounded-md bg-amber-400/30 py-0.5 text-center font-bold text-amber-200">DUE</span>
            <span className="rounded-md bg-white/10 py-0.5 text-center text-violet-200/70">SCHED</span>
          </div>
          <div className="grid grid-cols-5 items-center gap-1.5 py-1">
            <span className="col-span-2 truncate text-white">Paracetamol 1g PO</span>
            <span className="rounded-md bg-emerald-400/25 py-0.5 text-center font-bold text-lime-300">GIVEN</span>
            <span className="rounded-md bg-emerald-400/25 py-0.5 text-center font-bold text-lime-300">GIVEN</span>
            <span className="rounded-md bg-white/10 py-0.5 text-center text-violet-200/70">SCHED</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-sky-400/35 bg-linear-to-br from-[#07182B] via-[#0B1730] to-[#082438] p-4 text-neutral-100 shadow-inner ${heightClass}`}
    >
      <div aria-hidden className="pointer-events-none absolute -top-12 -right-10 h-32 w-32 rounded-full bg-cyan-400/25 blur-2xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-blue-500/25 blur-2xl" />

      <div className="relative mb-3 flex items-center justify-between border-b border-sky-300/15 pb-2.5 text-[11px]">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-linear-to-r from-cyan-300 to-sky-400 shadow-sm shadow-cyan-400/60" />
          <span className="font-mono font-bold tracking-wide text-cyan-200">TELEMEDX · LIVE VIDEO</span>
        </div>
        <span className="rounded-full bg-linear-to-r from-cyan-300 to-sky-400 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-blue-950">
          JITSI MEET ROOM
        </span>
      </div>

      <div className="relative grid grid-cols-2 gap-2.5 text-[11px]">
        <div className="rounded-xl border border-sky-400/20 bg-sky-500/10 p-2.5">
          <div className="font-mono text-[10px] text-cyan-200/75">01 · GUIDED TRIAGE</div>
          <div className="mt-1.5 flex flex-wrap gap-1">
            <span className="rounded-full bg-cyan-400/25 px-2 py-0.5 text-[10px] font-semibold text-cyan-100">Fever</span>
            <span className="rounded-full bg-blue-400/25 px-2 py-0.5 text-[10px] font-semibold text-sky-100">Fatigue</span>
          </div>
          <div className="mt-2 text-[10px] text-sky-100/85">Match: GP Video Consult</div>
        </div>

        <div className="rounded-xl border border-cyan-300/35 bg-linear-to-br from-sky-500/20 to-blue-600/20 p-2.5">
          <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-cyan-300">
            <span className="h-1.5 w-1.5 rounded-full bg-lime-300" />
            02 · LIVE SESSION
          </div>
          <div className="mt-1.5 font-bold text-white">Dr. Amina K.</div>
          <div className="mt-0.5 text-[10px] text-sky-100/80">Confirmed · 14:30 EAT</div>
          <div className="mt-2 inline-block rounded-full bg-linear-to-r from-cyan-300 to-sky-400 px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-blue-950">
            Join Video Room
          </div>
        </div>
      </div>

      <div className="relative mt-2.5 flex items-center justify-between rounded-xl border border-white/10 bg-black/35 px-2.5 py-2 font-mono text-[10px] text-sky-100/85">
        <span>Zero App Install · Desktop &amp; Mobile</span>
        <span className="font-bold text-cyan-300">Rating Saved ✓</span>
      </div>
    </div>
  );
}
