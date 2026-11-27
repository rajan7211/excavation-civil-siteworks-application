import { useEffect, useState } from 'react';
import type { FC, FormEvent } from 'react';
import {
  Plus,
  Trash2,
  CheckCircle2,
  XCircle,
  X,
  MapPin,
} from 'lucide-react';
import {
  getAdminProjects,
  createProject,
  updateProject,
  deleteProject,
} from '../../services/api';
import type { Project } from '../../types';

export const AdminProjectsPage: FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    category: 'Civil',
    location: '',
    client: '',
    completionDate: '',
    description: '',
    coverImage: '',
    featured: false,
    isPublished: true,
    order: 0,
  });
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchProjects = () => {
    setLoading(true);
    getAdminProjects()
      .then((data) => setProjects(data))
      .catch((err) => console.error('Failed to load projects:', err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const openCreateModal = () => {
    setEditingProject(null);
    setFormData({
      title: '',
      slug: '',
      category: 'Civil',
      location: '',
      client: '',
      completionDate: '2025',
      description: '',
      coverImage: 'https://images.unsplash.com/photo-1541888946425-d0fbb1861571?auto=format&fit=crop&w=1000&q=80',
      featured: false,
      isPublished: true,
      order: projects.length + 1,
    });
    setErrorMsg('');
    setModalOpen(true);
  };

  const openEditModal = (proj: Project) => {
    setEditingProject(proj);
    setFormData({
      title: proj.title,
      slug: proj.slug,
      category: proj.category,
      location: proj.location,
      client: proj.client || '',
      completionDate: proj.completionDate || '',
      description: proj.description,
      coverImage: proj.coverImage || '',
      featured: proj.featured,
      isPublished: proj.isPublished ?? true,
      order: proj.order,
    });
    setErrorMsg('');
    setModalOpen(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg('');

    try {
      if (editingProject) {
        const updated = await updateProject(editingProject.id, formData);
        setProjects((prev) =>
          prev.map((p) => (p.id === editingProject.id ? updated : p)),
        );
      } else {
        const created = await createProject(formData);
        setProjects((prev) => [...prev, created]);
      }
      setModalOpen(false);
    } catch (err: any) {
      setErrorMsg(err.response?.data?.message || 'Failed to save project.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to archive project '${title}'?`)) return;
    try {
      await deleteProject(id);
      setProjects((prev) => prev.filter((p) => p.id !== id));
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to delete project.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-800 pb-5">
        <div>
          <span className="text-amber-500 text-[11px] font-bold uppercase tracking-widest">
            Portfolio Management
          </span>
          <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mt-1">
            Featured Projects & Siteworks
          </h1>
        </div>

        <button
          onClick={openCreateModal}
          className="btn-ecs-primary text-xs uppercase tracking-wider py-2.5 px-4 font-bold flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add New Project
        </button>
      </div>

      {/* Projects Table */}
      <div className="bg-[#1a1614] border border-[#2e2621] overflow-hidden">
        {loading ? (
          <div className="py-16 text-center text-xs uppercase tracking-widest text-neutral-400 font-bold">
            Loading Projects...
          </div>
        ) : projects.length === 0 ? (
          <div className="py-16 text-center text-neutral-400 text-sm">
            No projects added yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-neutral-800 bg-[#161210] text-neutral-400 font-bold uppercase tracking-wider text-[11px]">
                  <th className="py-3 px-4">Project</th>
                  <th className="py-3 px-4">Sector</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4">Client</th>
                  <th className="py-3 px-4">Featured</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Order</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800/60">
                {projects.map((proj) => (
                  <tr key={proj.id} className="hover:bg-neutral-800/40 transition-colors">
                    <td className="py-3.5 px-4 flex items-center gap-3">
                      {proj.coverImage && (
                        <img
                          src={proj.coverImage}
                          alt=""
                          className="w-10 h-8 object-cover bg-neutral-900 border border-neutral-700 shrink-0"
                        />
                      )}
                      <div>
                        <span className="font-bold text-white block text-sm">{proj.title}</span>
                        <span className="text-[11px] text-neutral-500 font-mono">
                          {proj.slug}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="bg-[#261f1c] text-neutral-300 px-2 py-0.5 border border-neutral-700 text-[10px] uppercase font-bold">
                        {proj.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-neutral-400 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-amber-500" />
                      {proj.location}
                    </td>
                    <td className="py-3.5 px-4 text-neutral-400">
                      {proj.client || 'Confidential'}
                    </td>
                    <td className="py-3.5 px-4">
                      {proj.featured ? (
                        <span className="text-amber-400 font-bold">Yes</span>
                      ) : (
                        <span className="text-neutral-500">No</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      {proj.isPublished ? (
                        <span className="text-emerald-400 font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Published
                        </span>
                      ) : (
                        <span className="text-neutral-500 flex items-center gap-1">
                          <XCircle className="w-3.5 h-3.5" /> Draft
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-neutral-300">{proj.order}</td>
                    <td className="py-3.5 px-4 text-right space-x-2">
                      <button
                        onClick={() => openEditModal(proj)}
                        className="px-2.5 py-1 bg-[#251e1b] hover:bg-neutral-700 text-[10px] font-bold uppercase tracking-wider text-neutral-300 border border-neutral-700 cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(proj.id, proj.title)}
                        className="p-1 text-neutral-500 hover:text-red-400 transition-colors cursor-pointer"
                        title="Archive project"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Project Create/Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-[#1a1614] border border-[#382d27] w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl relative">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 text-neutral-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <span className="text-amber-500 text-[10px] font-bold uppercase tracking-widest">
                {editingProject ? 'Modify Project Case Study' : 'New Project'}
              </span>
              <h2 className="text-xl sm:text-2xl font-black uppercase text-white mt-1">
                {editingProject ? `Edit: ${editingProject.title}` : 'Add Sitework Case Study'}
              </h2>
            </div>

            {errorMsg && (
              <div className="bg-red-950/80 border border-red-800 p-3 text-xs text-red-200">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                    Project Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. Harbor Logistics Hub Sitework"
                    className="w-full bg-[#120f0e] border border-neutral-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                    URL Slug (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.slug}
                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    placeholder="auto-generated-if-empty"
                    className="w-full bg-[#120f0e] border border-neutral-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                    Category Sector
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-[#120f0e] border border-neutral-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="Civil">Civil</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Residential">Residential</option>
                    <option value="Environmental">Environmental</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                    Location *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="e.g. Bremerton, WA"
                    className="w-full bg-[#120f0e] border border-neutral-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                    Client / Developer
                  </label>
                  <input
                    type="text"
                    value={formData.client}
                    onChange={(e) => setFormData({ ...formData, client: e.target.value })}
                    placeholder="e.g. Apex Real Estate"
                    className="w-full bg-[#120f0e] border border-neutral-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                    Completion Timeline / Year
                  </label>
                  <input
                    type="text"
                    value={formData.completionDate}
                    onChange={(e) => setFormData({ ...formData, completionDate: e.target.value })}
                    placeholder="e.g. Fall 2025"
                    className="w-full bg-[#120f0e] border border-neutral-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={formData.order}
                    onChange={(e) =>
                      setFormData({ ...formData, order: parseInt(e.target.value, 10) || 0 })
                    }
                    className="w-full bg-[#120f0e] border border-neutral-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                  Cover Image URL
                </label>
                <input
                  type="text"
                  value={formData.coverImage}
                  onChange={(e) => setFormData({ ...formData, coverImage: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-[#120f0e] border border-neutral-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                  Project Narrative & Execution Details *
                </label>
                <textarea
                  rows={5}
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Earthwork volume (m³), cut/fill challenges, foundation pad specs, utilities installed..."
                  className="w-full bg-[#120f0e] border border-neutral-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-bold uppercase text-neutral-300">
                  <input
                    type="checkbox"
                    checked={formData.featured}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                    className="w-4 h-4 text-amber-500 focus:ring-amber-500 bg-neutral-900 border-neutral-700"
                  />
                  Featured on Homepage
                </label>

                <label className="flex items-center gap-2 cursor-pointer text-xs font-bold uppercase text-neutral-300">
                  <input
                    type="checkbox"
                    checked={formData.isPublished}
                    onChange={(e) => setFormData({ ...formData, isPublished: e.target.checked })}
                    className="w-4 h-4 text-amber-500 focus:ring-amber-500 bg-neutral-900 border-neutral-700"
                  />
                  Published Live
                </label>
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-neutral-800">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 border border-neutral-700 text-neutral-400 hover:text-white text-xs font-bold uppercase"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="btn-ecs-primary text-xs uppercase tracking-wider py-2 px-6 font-bold cursor-pointer"
                >
                  {saving ? 'Saving...' : editingProject ? 'Update Project' : 'Create Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
