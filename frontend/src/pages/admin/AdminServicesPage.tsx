import { useEffect, useState } from 'react';
import type { FC, FormEvent } from 'react';
import {
  Plus,
  Trash2,
  CheckCircle2,
  XCircle,
  X,
} from 'lucide-react';
import {
  getAdminServices,
  createService,
  updateService,
  deleteService,
} from '../../services/api';
import type { Service } from '../../types';

export const AdminServicesPage: FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    category: 'Residential',
    shortDescription: '',
    description: '',
    coverImage: '',
    featured: false,
    isPublished: true,
    order: 0,
  });
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchServices = () => {
    setLoading(true);
    getAdminServices()
      .then((data) => setServices(data))
      .catch((err) => console.error('Failed to load services:', err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const openCreateModal = () => {
    setEditingService(null);
    setFormData({
      title: '',
      slug: '',
      category: 'Residential',
      shortDescription: '',
      description: '',
      coverImage: 'https://images.unsplash.com/photo-1541888946425-d0fbb1861571?auto=format&fit=crop&w=1000&q=80',
      featured: false,
      isPublished: true,
      order: services.length + 1,
    });
    setErrorMsg('');
    setModalOpen(true);
  };

  const openEditModal = (service: Service) => {
    setEditingService(service);
    setFormData({
      title: service.title,
      slug: service.slug,
      category: service.category || 'General',
      shortDescription: service.shortDescription || '',
      description: service.description,
      coverImage: service.coverImage || '',
      featured: service.featured,
      isPublished: service.isPublished ?? true,
      order: service.order,
    });
    setErrorMsg('');
    setModalOpen(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg('');

    try {
      if (editingService) {
        const updated = await updateService(editingService.id, formData);
        setServices((prev) =>
          prev.map((s) => (s.id === editingService.id ? updated : s)),
        );
      } else {
        const created = await createService(formData);
        setServices((prev) => [...prev, created]);
      }
      setModalOpen(false);
    } catch (err: any) {
      setErrorMsg(err.response?.data?.message || 'Failed to save service.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to archive service '${title}'?`)) return;
    try {
      await deleteService(id);
      setServices((prev) => prev.filter((s) => s.id !== id));
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to delete service.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-800 pb-5">
        <div>
          <span className="text-amber-500 text-[11px] font-bold uppercase tracking-widest">
            Service Catalog Management
          </span>
          <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mt-1">
            Civil & Earthmoving Services
          </h1>
        </div>

        <button
          onClick={openCreateModal}
          className="btn-ecs-primary text-xs uppercase tracking-wider py-2.5 px-4 font-bold flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add New Service
        </button>
      </div>

      {/* Services Table */}
      <div className="bg-[#1a1614] border border-[#2e2621] overflow-hidden">
        {loading ? (
          <div className="py-16 text-center text-xs uppercase tracking-widest text-neutral-400 font-bold">
            Loading Services...
          </div>
        ) : services.length === 0 ? (
          <div className="py-16 text-center text-neutral-400 text-sm">
            No services configured yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-neutral-800 bg-[#161210] text-neutral-400 font-bold uppercase tracking-wider text-[11px]">
                  <th className="py-3 px-4">Service</th>
                  <th className="py-3 px-4">Sector</th>
                  <th className="py-3 px-4">Slug</th>
                  <th className="py-3 px-4">Featured</th>
                  <th className="py-3 px-4">Published</th>
                  <th className="py-3 px-4">Order</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800/60">
                {services.map((svc) => (
                  <tr key={svc.id} className="hover:bg-neutral-800/40 transition-colors">
                    <td className="py-3.5 px-4 flex items-center gap-3">
                      {svc.coverImage && (
                        <img
                          src={svc.coverImage}
                          alt=""
                          className="w-10 h-8 object-cover bg-neutral-900 border border-neutral-700 shrink-0"
                        />
                      )}
                      <div>
                        <span className="font-bold text-white block text-sm">{svc.title}</span>
                        <span className="text-[11px] text-neutral-500 line-clamp-1">
                          {svc.shortDescription}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="bg-[#261f1c] text-neutral-300 px-2 py-0.5 border border-neutral-700 text-[10px] uppercase font-bold">
                        {svc.category || 'General'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-[11px] text-neutral-400">
                      {svc.slug}
                    </td>
                    <td className="py-3.5 px-4">
                      {svc.featured ? (
                        <span className="text-amber-400 font-bold">Yes</span>
                      ) : (
                        <span className="text-neutral-500">No</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      {svc.isPublished ? (
                        <span className="text-emerald-400 font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Published
                        </span>
                      ) : (
                        <span className="text-neutral-500 flex items-center gap-1">
                          <XCircle className="w-3.5 h-3.5" /> Draft
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-neutral-300">{svc.order}</td>
                    <td className="py-3.5 px-4 text-right space-x-2">
                      <button
                        onClick={() => openEditModal(svc)}
                        className="px-2.5 py-1 bg-[#251e1b] hover:bg-neutral-700 text-[10px] font-bold uppercase tracking-wider text-neutral-300 border border-neutral-700 cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(svc.id, svc.title)}
                        className="p-1 text-neutral-500 hover:text-red-400 transition-colors cursor-pointer"
                        title="Archive service"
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

      {/* Service Create/Edit Modal */}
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
                {editingService ? 'Modify Service' : 'New Capability'}
              </span>
              <h2 className="text-xl sm:text-2xl font-black uppercase text-white mt-1">
                {editingService ? `Edit: ${editingService.title}` : 'Add Service Offering'}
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
                    Service Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. Mass Earthmoving & Laser Grading"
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                    Sector Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-[#120f0e] border border-neutral-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Civil">Civil</option>
                    <option value="Environmental">Environmental</option>
                    <option value="Foundation">Foundation</option>
                    <option value="Site Prep">Site Prep</option>
                  </select>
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
                  Short Description
                </label>
                <input
                  type="text"
                  value={formData.shortDescription}
                  onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                  placeholder="Summary for cards and previews..."
                  className="w-full bg-[#120f0e] border border-neutral-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                  Detailed Scope of Work *
                </label>
                <textarea
                  rows={5}
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Full scope specifications, engineering compliance details, equipment types used..."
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
                  {saving ? 'Saving...' : editingService ? 'Update Service' : 'Create Service'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
