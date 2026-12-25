import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowUpRight, Globe2, Layers3, Plus, Sparkles } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { createProject } from "./actions";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/dashboard");
  const { data: projects, error } = await supabase.from("projects").select("id,name,slug,status,updated_at").order("updated_at", { ascending: false });
  const displayName = user.user_metadata?.full_name || user.email?.split("@")[0] || "there";

  return <main className="min-h-screen">
    <header className="border-b border-white/10 bg-black/20"><div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5"><Link href="/" className="flex items-center gap-2 font-semibold"><span className="grid h-9 w-9 place-items-center rounded-xl bg-violet-400/10 text-violet-200"><Layers3 size={18}/></span>SiteVault</Link><div className="flex items-center gap-4 text-sm"><span className="hidden text-slate-400 sm:block">{user.email}</span><form action="/auth/signout" method="post"><button className="text-slate-300 hover:text-white">Sign out</button></form></div></div></header>
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="flex flex-wrap items-end justify-between gap-5"><div><p className="text-sm text-violet-300">Your workspace</p><h1 className="mt-2 text-3xl font-semibold tracking-tight">Welcome, {displayName}</h1><p className="mt-2 text-slate-400">Your websites and projects, all in one place.</p></div><a href="#new-project" className="rounded-xl bg-violet-500 px-5 py-3 text-sm font-semibold hover:bg-violet-400"><Plus className="mr-2 inline" size={16}/>New website</a></div>
      <div className="mt-9 grid gap-4 sm:grid-cols-3"><Stat label="Your websites" value={String(projects?.length ?? 0)} icon={<Globe2 size={18}/>} /><Stat label="Published websites" value={String(projects?.filter(p=>p.status==="published").length ?? 0)} icon={<ArrowUpRight size={18}/>} /><Stat label="Workspace" value="Active" icon={<Sparkles size={18}/>} /></div>
      <section className="mt-12"><div className="flex items-center justify-between"><h2 className="text-xl font-semibold">Your projects</h2><span className="text-xs text-slate-500">Recently updated</span></div>
        {error && <p className="mt-5 text-sm text-rose-300">Could not load projects: {error.message}</p>}
        {!error && projects?.length===0 && <div className="mt-5 rounded-2xl border border-dashed border-white/15 bg-white/[.02] px-6 py-14 text-center"><div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-violet-400/10 text-violet-200"><Layers3/></div><h3 className="mt-4 font-semibold">Your first website starts here</h3><p className="mt-2 text-sm text-slate-400">Create a project to start shaping your next website.</p></div>}
        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{projects?.map(project=><article key={project.id} className="rounded-2xl border border-white/10 bg-white/[.025] p-5"><div className="flex items-center justify-between"><span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-400/10 text-violet-200"><Globe2 size={18}/></span><span className="rounded-full bg-white/5 px-3 py-1 text-xs capitalize text-slate-300">{project.status}</span></div><h3 className="mt-5 font-semibold">{project.name}</h3><p className="mt-1 text-xs text-slate-500">{project.slug}</p><p className="mt-4 text-xs text-slate-400">Updated {new Date(project.updated_at).toLocaleDateString()}</p></article>)}</div>
      </section>
      <section id="new-project" className="mt-12 rounded-2xl border border-violet-300/15 bg-violet-400/[.05] p-6"><div className="flex items-center gap-3"><Plus className="text-violet-300"/><div><h2 className="font-semibold">Create a website project</h2><p className="mt-1 text-sm text-slate-400">Start with a blank project. AI design tools are coming next.</p></div></div><form action={createProject} className="mt-6 grid gap-3 md:grid-cols-[1fr_1.5fr_auto]"><input required minLength={2} maxLength={80} name="name" placeholder="Website or business name" className="rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm outline-none focus:border-violet-400"/><input name="description" maxLength={300} placeholder="What will this website do? (optional)" className="rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm outline-none focus:border-violet-400"/><button className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-violet-100">Create project</button></form></section>
    </div>
  </main>;
}

function Stat({label,value,icon}:{label:string;value:string;icon:React.ReactNode}) {
  return <div className="rounded-2xl border border-white/10 bg-white/[.025] p-5"><div className="flex items-center justify-between text-slate-400"><span className="text-sm">{label}</span><span className="text-violet-300">{icon}</span></div><div className="mt-4 text-2xl font-semibold">{value}</div></div>;
}
