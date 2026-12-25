import {
  ArrowRight, Bot, Boxes, Check, ChevronRight, Globe2, Layers3,
  MousePointer2, Play, ShieldCheck, Sparkles, WandSparkles
} from "lucide-react";
import { brand } from "@/lib/brand";

const categories = [
  { icon: Boxes, name: "Business websites", detail: "Polished sites for brands, teams and independent businesses." },
  { icon: Layers3, name: "Online stores", detail: "Product catalogues, carts and checkout-ready foundations." },
  { icon: MousePointer2, name: "Booking platforms", detail: "Service listings, appointment flows and customer requests." },
  { icon: Bot, name: "Web applications", detail: "Dashboards and practical tools built around real workflows." },
];
const steps = [
  ["01", "Describe your idea", "Tell the AI what you need. It asks focused questions before building."],
  ["02", "Create and customise", "Start from a template or generate a new site, then edit visually or with AI."],
  ["03", "Preview and refine", "Review responsive layouts and improve the details before publishing."],
  ["04", "Publish your website", "Launch on a platform subdomain and connect your own domain when ready."],
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <a href="#" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-violet-300/20 bg-violet-400/10 text-violet-200"><Layers3 size={20}/></span>
          <span className="text-lg font-semibold tracking-tight">{brand.name}<span className="text-violet-300">.</span></span>
        </a>
        <nav className="hidden items-center gap-8 text-sm text-slate-400 md:flex">
          <a href="#features" className="hover:text-white">Platform</a><a href="#templates" className="hover:text-white">Templates</a><a href="#how-it-works" className="hover:text-white">How it works</a>
        </nav>
        <a href="#get-started" className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-violet-100">Get started <ArrowRight className="ml-1 inline" size={15}/></a>
      </header>

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 pb-24 pt-16 lg:grid-cols-[1.05fr_.95fr] lg:pt-24">
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-400/10 px-4 py-2 text-xs text-violet-200"><Sparkles size={14}/> AI website creation, made practical</div>
          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.06] tracking-[-.055em] sm:text-6xl lg:text-7xl">Your next website starts with an <span className="bg-gradient-to-r from-violet-300 via-fuchsia-200 to-indigo-300 bg-clip-text text-transparent">idea.</span></h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">Create functional websites with AI, customise every detail visually, and publish when you are ready — without starting from a blank screen.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a id="get-started" href="#templates" className="rounded-full bg-violet-500 px-6 py-3.5 text-sm font-semibold shadow-lg shadow-violet-950/50 transition hover:bg-violet-400">Start creating <ArrowRight className="ml-2 inline" size={16}/></a>
            <a href="#how-it-works" className="rounded-full border border-white/15 px-6 py-3.5 text-sm font-medium text-slate-200 transition hover:bg-white/5"><Play className="mr-2 inline" size={14}/> See how it works</a>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-xs text-slate-500"><span className="flex items-center gap-2"><ShieldCheck size={15} className="text-violet-300"/> Built for real projects</span><span className="flex items-center gap-2"><Globe2 size={15} className="text-violet-300"/> Ready for a global audience</span></div>
        </div>
        <div className="relative">
          <div className="absolute -inset-8 rounded-[2.5rem] bg-violet-600/15 blur-3xl"/>
          <div className="relative rounded-[2rem] border border-white/10 bg-[#111321]/90 p-3 shadow-2xl shadow-black/50">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3"><div className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-rose-400/80"/><i className="h-2.5 w-2.5 rounded-full bg-amber-300/80"/><i className="h-2.5 w-2.5 rounded-full bg-emerald-300/80"/></div><span className="text-[11px] text-slate-500">Your project / editor</span><span className="rounded-md bg-violet-400/10 px-2 py-1 text-[10px] text-violet-200">Preview</span></div>
            <div className="grid min-h-[390px] grid-cols-[112px_1fr] gap-3 p-3">
              <aside className="space-y-2 border-r border-white/10 pr-3"><div className="mb-4 text-[10px] font-semibold uppercase tracking-widest text-slate-500">Pages</div>{["Home","About","Services","Contact"].map((p,i)=><div key={p} className={`rounded-lg px-2 py-2 text-[11px] ${i===0?"bg-violet-400/15 text-violet-200":"text-slate-500"}`}>{p}</div>)}<div className="mb-2 mt-7 text-[10px] font-semibold uppercase tracking-widest text-slate-500">Design</div><div className="rounded-lg border border-white/10 p-2 text-[10px] text-slate-400">Typography</div><div className="rounded-lg border border-white/10 p-2 text-[10px] text-slate-400">Colours</div></aside>
              <div className="overflow-hidden rounded-xl bg-[#f4f0e9] text-[#171717]"><div className="flex items-center justify-between px-4 py-3 text-[9px] font-semibold"><span>STUDIO NORTH</span><span>WORK　 ABOUT　 CONTACT</span></div><div className="px-5 pb-5 pt-9"><div className="text-[8px] uppercase tracking-[.25em] text-[#887c6e]">Independent creative studio</div><div className="mt-3 max-w-[240px] text-3xl font-semibold leading-[1.05] tracking-tight">Make room for <span className="italic">better</span> ideas.</div><p className="mt-3 max-w-[210px] text-[9px] leading-4 text-[#6b655e]">A considered digital home for brands with something to say.</p><div className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#20201e] px-3 py-2 text-[8px] text-white">Explore our work <ArrowRight size={10}/></div><div className="mt-7 grid grid-cols-2 gap-2"><div className="h-24 rounded-lg bg-gradient-to-br from-[#d4c2a8] to-[#927f6a]"/><div className="h-24 rounded-lg bg-gradient-to-br from-[#b3b5a5] to-[#656c5c]"/></div></div></div>
            </div>
            <div className="absolute -bottom-5 -left-5 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#191b2c] px-4 py-3 shadow-xl"><span className="grid h-9 w-9 place-items-center rounded-xl bg-violet-400/15 text-violet-200"><WandSparkles size={17}/></span><span><span className="block text-xs font-medium">AI assistant</span><span className="block text-[10px] text-slate-500">Make the hero more minimal</span></span></div>
          </div>
        </div>
      </section>

      <section id="features" className="border-y border-white/8 bg-white/[.02]"><div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 sm:grid-cols-3">{[["AI-assisted creation","Describe the outcome. Refine it in conversation."],["Visual control","Select, move and style elements on the canvas."],["One-click publishing","Move from preview to a live website when ready."]].map(([title,desc])=><div key={title} className="flex gap-4"><span className="mt-1 text-violet-300"><Sparkles size={18}/></span><div><h3 className="text-sm font-semibold">{title}</h3><p className="mt-1 text-xs leading-5 text-slate-500">{desc}</p></div></div>)}</div></section>

      <section id="templates" className="mx-auto max-w-7xl px-6 py-24"><div className="flex flex-wrap items-end justify-between gap-6"><div><p className="text-xs font-semibold uppercase tracking-[.25em] text-violet-300">Start with a foundation</p><h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">A website for the work you do.</h2></div><a href="#get-started" className="text-sm text-violet-200 hover:text-white">Explore templates <ChevronRight className="ml-1 inline" size={15}/></a></div><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{categories.map(({icon:Icon,name,detail})=><article key={name} className="group rounded-2xl border border-white/10 bg-white/[.025] p-6 transition hover:-translate-y-1 hover:border-violet-300/30 hover:bg-violet-400/[.06]"><span className="grid h-11 w-11 place-items-center rounded-xl bg-violet-400/10 text-violet-200"><Icon size={20}/></span><h3 className="mt-6 font-semibold">{name}</h3><p className="mt-2 min-h-10 text-xs leading-5 text-slate-500">{detail}</p><div className="mt-5 text-xs text-violet-200">Explore category <ArrowRight className="ml-1 inline" size={13}/></div></article>)}</div></section>

      <section id="how-it-works" className="mx-auto max-w-7xl px-6 pb-24"><div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-violet-500/10 via-[#111321] to-[#111321] p-8 sm:p-12"><div className="max-w-2xl"><p className="text-xs font-semibold uppercase tracking-[.25em] text-violet-300">A clearer way to build</p><h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">From first thought to published website.</h2></div><div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{steps.map(([number,title,desc])=><div key={number}><div className="text-sm font-semibold text-violet-300">{number}</div><h3 className="mt-4 font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{desc}</p></div>)}</div></div></section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-xs text-slate-600">{brand.name} is a working project codename. Brand clearance is pending. © {new Date().getFullYear()}.</footer>
    </main>
  );
}