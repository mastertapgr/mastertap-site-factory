"use client";

import React, { useState, useEffect } from "react";
import { 
  BarChart3, 
  ExternalLink, 
  Folders, 
  Plus, 
  Search, 
  Settings2, 
  Zap, 
  Globe, 
  Clock, 
  MoreVertical,
  ArrowRight,
  Trash2,
  Loader2
} from "lucide-react";
import Link from "next/link";

export default function MasterDashboard() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = () => {
    fetch('/api/projects')
      .then(res => res.json())
      .then(data => {
        setProjects(data.projects || []);
        setLoading(false);
      });
  };

  const handleDelete = async (id) => {
    if (!window.confirm(`Είσαι σίγουρος ότι θέλεις να διαγράψεις το project "${id}";\nΟ φάκελος θα διαγραφεί οριστικά από τον υπολογιστή σου.`)) return;

    try {
      const res = await fetch(`/api/projects/delete?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        loadProjects();
      } else {
        alert(`Σφάλμα: ${data.error}`);
      }
    } catch (error) {
      alert("Αποτυχία διαγραφής.");
    }
  };

  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F8F9FB] flex">
      {/* Sidebar */}
      <aside className="w-20 md:w-64 bg-white border-r border-black/5 flex flex-col p-6 fixed h-screen z-20">
        <div className="flex items-center gap-3 px-2 mb-12">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
            <Zap className="w-6 h-6 fill-current" />
          </div>
          <span className="font-black text-xl tracking-tighter hidden md:block italic">MASTERTAP</span>
        </div>

        <nav className="flex-1 space-y-2">
          <Link href="/"><NavItem icon={<Folders />} label="Projects" active={true} /></Link>
          <NavItem icon={<BarChart3 />} label="Analytics" />
          <Link href="/templates"><NavItem icon={<Globe />} label="Templates" /></Link>
          <NavItem icon={<Settings2 />} label="Settings" />
        </nav>

        <div className="pt-6 border-t border-black/5">
          <div className="bg-primary/5 rounded-2xl p-4 hidden md:block">
            <p className="text-[10px] font-black uppercase tracking-wider text-primary opacity-60">Factory Status</p>
            <p className="text-sm font-bold mt-1">Ready for Generation</p>
            <div className="w-full bg-black/5 h-1.5 rounded-full mt-3 overflow-hidden">
              <div className="bg-primary w-full h-full" />
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-20 md:ml-64 p-8 md:p-16">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-16">
          <div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-[#0F172A]">Command Center</h1>
            <p className="text-muted-foreground mt-2 font-medium">Manage and deploy your high-conversion site fleet.</p>
          </div>
          
          <Link href="/create" className="bg-primary text-white px-8 py-5 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-3 shadow-xl shadow-primary/25 hover:translate-y-[-2px] transition-all active:scale-95">
            <Plus className="w-5 h-5" />
            Create New Site
          </Link>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <StatCard label="Active Sites" value={projects.length} trend="+12% this month" />
          <StatCard label="Total Conversions" value="1,248" trend="+8% vs AI goal" />
          <StatCard label="Avg. Response Time" value="45ms" trend="Optimal Speed" />
        </div>

        {/* Projects Section */}
        <div className="bg-white rounded-[2.5rem] border border-black/5 p-8 md:p-12 shadow-sm">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-2xl font-black tracking-tight">Your Projects</h2>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search sites..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-[#F8F9FB] border-0 rounded-xl py-3 pl-12 pr-6 outline-none focus:ring-2 focus:ring-primary/20 w-64 text-sm font-medium transition-all"
              />
            </div>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 opacity-20">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
              <p className="mt-4 font-black text-xs uppercase tracking-widest">Scanning Filesystem...</p>
            </div>
          ) : filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredProjects.map((p) => (
                <ProjectCard key={p.id} project={p} onDelete={() => handleDelete(p.id)} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 border-2 border-dashed border-black/5 rounded-[2rem]">
              <Folders className="w-12 h-12 mx-auto mb-4 opacity-10" />
              <p className="font-bold text-muted-foreground">No projects found matching your search.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active = false }) {
  return (
    <div className={`
      flex items-center gap-4 px-4 py-4 rounded-xl cursor-pointer transition-all
      ${active ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-muted-foreground hover:bg-black/5 hover:text-black'}
    `}>
      {React.cloneElement(icon, { className: "w-5 h-5" })}
      <span className="font-bold text-sm hidden md:block">{label}</span>
    </div>
  );
}

function StatCard({ label, value, trend }) {
  return (
    <div className="bg-white p-8 rounded-[2rem] border border-black/5 shadow-sm">
      <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground opacity-50">{label}</p>
      <div className="flex items-end justify-between mt-3">
        <p className="text-3xl font-black tracking-tighter">{value}</p>
        <p className="text-[10px] font-bold text-primary bg-primary/10 px-2 py-1 rounded-lg uppercase tracking-wider">{trend}</p>
      </div>
    </div>
  );
}

function ProjectCard({ project, onDelete }) {
  return (
    <div className="group bg-[#F8F9FB] hover:bg-white border border-transparent hover:border-black/5 p-6 rounded-[2rem] transition-all hover:shadow-2xl hover:shadow-black/5 relative overflow-hidden">
      <div className="flex items-start justify-between relative z-10">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm text-primary">
            <Globe className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-lg font-black tracking-tight group-hover:text-primary transition-colors capitalize">{project.name}</h3>
            <div className="flex items-center gap-3 mt-1 opacity-50">
              <div className="flex items-center gap-1 text-[10px] font-bold">
                <Clock className="w-3 h-3" />
                {new Date(project.createdAt).toLocaleDateString('el-GR')}
              </div>
              <div className="w-1 h-1 bg-black/20 rounded-full" />
              <div className="text-[10px] font-bold uppercase tracking-widest">v1.2.4</div>
            </div>
          </div>
        </div>
        <button className="text-muted-foreground hover:bg-black/5 p-2 rounded-xl transition-all">
          <MoreVertical className="w-5 h-5" />
        </button>
      </div>

      <div className="mt-8 flex items-center gap-3 relative z-10">
        <Link 
          href={`/admin?project=${project.id}`} 
          className="flex-1 bg-white border border-black/5 text-black py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 hover:bg-black hover:text-white transition-all active:scale-95"
        >
          <Settings2 className="w-4 h-4" />
          Configurator
        </Link>
        {project.id !== 'juliakoz' && (
          <button 
            onClick={onDelete}
            className="w-12 h-12 bg-white border border-black/5 text-red-500 rounded-xl flex items-center justify-center hover:bg-red-500 hover:text-white hover:border-red-500 transition-all active:scale-95"
            title="Delete Project"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      <ArrowRight className="absolute -bottom-4 -right-4 w-24 h-24 text-primary opacity-[0.02] -rotate-45 group-hover:scale-110 transition-transform" />
    </div>
  );
}
