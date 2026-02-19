"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { 
  FileText, 
  UploadCloud, 
  Trash2, 
  ExternalLink, 
  Database, 
  Search,
  Plus,
  AlertCircle,
  CheckCircle2,
  MoreVertical
} from "lucide-react";

interface Dataset {
  id: string;
  name: string;
  size: string;
  createdAt: string;
  status: "Ready" | "Processing" | "Error";
}

export default function DatasetsPage() {
  const [datasets, setDatasets] = useState<Dataset[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const router = useRouter();

  // Load data
  useEffect(() => {
    const stored = localStorage.getItem("cerdix_datasets");
    if (stored) setDatasets(JSON.parse(stored));
  }, []);

  // Save data
  useEffect(() => {
    localStorage.setItem("cerdix_datasets", JSON.stringify(datasets));
  }, [datasets]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement> | React.DragEvent) => {
    let file: File | undefined;
    
    if ('files' in e.target && e.target.files) {
      file = e.target.files[0];
    } else if ('dataTransfer' in e && e.dataTransfer.files) {
      file = e.dataTransfer.files[0];
    }

    if (!file || !file.name.endsWith('.csv')) {
      alert("Mohon upload file format .CSV");
      return;
    }

    const newDataset: Dataset = {
      id: crypto.randomUUID(),
      name: file.name,
      size: (file.size / 1024).toFixed(1) + " KB",
      createdAt: new Date().toISOString(),
      status: "Ready"
    };

    setDatasets((prev) => [newDataset, ...prev]);
    setIsDragging(false);
  };

  const handleDelete = (id: string) => {
    if(confirm("Hapus dataset ini secara permanen?")) {
      setDatasets((prev) => prev.filter((d) => d.id !== id));
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Data Management</h1>
          <p className="text-slate-500 font-medium mt-1">Kelola dan unggah dataset CSV Anda untuk analisis AI.</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95">
          <Plus size={20} /> Hubungkan API
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side: Upload Area */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <h2 className="text-lg font-black text-slate-900 mb-4 flex items-center gap-2">
              <UploadCloud size={20} className="text-blue-600" /> Upload CSV
            </h2>
            
            <label 
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => { e.preventDefault(); handleFileUpload(e); }}
              className={`group relative flex flex-col items-center justify-center border-2 border-dashed rounded-[2rem] p-10 transition-all cursor-pointer ${
                isDragging ? "border-blue-500 bg-blue-50" : "border-slate-200 hover:border-blue-400 hover:bg-slate-50"
              }`}
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-all ${
                isDragging ? "bg-blue-600 text-white scale-110" : "bg-slate-100 text-slate-400 group-hover:bg-blue-100 group-hover:text-blue-600"
              }`}>
                <UploadCloud size={32} />
              </div>
              
              <div className="text-center">
                <p className="text-sm font-black text-slate-900">Klik atau seret file</p>
                <p className="text-xs font-medium text-slate-400 mt-1">Maksimal 10MB (.csv)</p>
              </div>

              <input
                type="file"
                accept=".csv"
                className="hidden"
                onChange={handleFileUpload}
              />
            </label>

            <div className="mt-6 p-4 bg-blue-50 rounded-2xl border border-blue-100 flex gap-3">
              <AlertCircle size={20} className="text-blue-600 shrink-0" />
              <p className="text-xs text-blue-800 font-medium leading-relaxed">
                Pastikan data Anda memiliki kolom tanggal dan nilai numerik untuk hasil forecast maksimal.
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Dataset Table */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row justify-between items-center gap-4">
              <h2 className="text-xl font-black text-slate-900">Database Anda</h2>
              <div className="relative w-full md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Cari dataset..." 
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              {datasets.length === 0 ? (
                <div className="p-20 text-center">
                  <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Database size={32} className="text-slate-200" />
                  </div>
                  <p className="text-slate-400 font-bold tracking-tight">Belum ada dataset yang diunggah.</p>
                </div>
              ) : (
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50/50">
                      <th className="px-8 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Nama File</th>
                      <th className="px-8 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Status</th>
                      <th className="px-8 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Ukuran</th>
                      <th className="px-8 py-4 text-xs font-black text-slate-400 uppercase tracking-widest text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {datasets.map((dataset) => (
                      <tr 
                        key={dataset.id} 
                        className="group hover:bg-slate-50/50 transition-colors"
                      >
                        <td className="px-8 py-5">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                              <FileText size={20} />
                            </div>
                            <div>
                              <p className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors cursor-pointer" onClick={() => router.push(`/dashboard/datasets/${dataset.id}`)}>
                                {dataset.name}
                              </p>
                              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                                Diunggah {new Date(dataset.createdAt).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-5">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase tracking-wider border border-emerald-100">
                            <CheckCircle2 size={12} /> {dataset.status}
                          </span>
                        </td>
                        <td className="px-8 py-5 text-sm font-bold text-slate-600">
                          {dataset.size}
                        </td>
                        <td className="px-8 py-5">
                          <div className="flex justify-end gap-2">
                            <button 
                              onClick={() => router.push(`/dashboard/datasets/${dataset.id}`)}
                              className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                              title="Buka Detail"
                            >
                              <ExternalLink size={18} />
                            </button>
                            <button 
                              onClick={() => handleDelete(dataset.id)}
                              className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                              title="Hapus"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}