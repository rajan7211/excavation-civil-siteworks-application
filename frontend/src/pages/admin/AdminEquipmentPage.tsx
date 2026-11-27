import { useEffect, useState } from 'react';
import type { FC, FormEvent } from 'react';
import {
  Plus,
  Trash2,
  CheckCircle2,
  Clock,
  Wrench,
  X,
} from 'lucide-react';
import {
  getAdminEquipment,
  createEquipment,
  updateEquipment,
  deleteEquipment,
} from '../../services/api';
import type { Equipment } from '../../types';

export const AdminEquipmentPage: FC = () => {
  const [equipmentList, setEquipmentList] = useState<Equipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Equipment | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    category: 'Excavators',
    description: '',
    image: '',
    availability: 'AVAILABLE' as 'AVAILABLE' | 'IN_USE' | 'MAINTENANCE',
    specEnginePower: '174 HP',
    specOperatingWeight: '22,000 kg',
    specBucketCapacity: '1.2 m³',
    order: 0,
  });
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchEquipment = () => {
    setLoading(true);
    getAdminEquipment()
      .then((data) => setEquipmentList(data))
      .catch((err) => console.error('Failed to load fleet:', err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchEquipment();
  }, []);

  const openCreateModal = () => {
    setEditingItem(null);
    setFormData({
      name: '',
      slug: '',
      category: 'Excavators',
      description: '',
      image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1000&q=80',
      availability: 'AVAILABLE',
      specEnginePower: '180 HP',
      specOperatingWeight: '22,000 kg',
      specBucketCapacity: '1.2 m³',
      order: equipmentList.length + 1,
    });
    setErrorMsg('');
    setModalOpen(true);
  };

  const openEditModal = (item: Equipment) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      slug: item.slug,
      category: item.category,
      description: item.description,
      image: item.image || '',
      availability: item.availability,
      specEnginePower: item.specifications?.EnginePower || item.specifications?.EngineOutput || '',
      specOperatingWeight: item.specifications?.OperatingWeight || '',
      specBucketCapacity: item.specifications?.BucketCapacity || item.specifications?.BladeCapacity || '',
      order: item.order,
    });
    setErrorMsg('');
    setModalOpen(true);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg('');

    const specifications: Record<string, string> = {};
    if (formData.specEnginePower) specifications.EnginePower = formData.specEnginePower;
    if (formData.specOperatingWeight) specifications.OperatingWeight = formData.specOperatingWeight;
    if (formData.specBucketCapacity) specifications.BucketCapacity = formData.specBucketCapacity;

    const payload = {
      name: formData.name,
      slug: formData.slug || undefined,
      category: formData.category,
      description: formData.description,
      image: formData.image || undefined,
      availability: formData.availability,
      specifications,
      order: formData.order,
    };

    try {
      if (editingItem) {
        const updated = await updateEquipment(editingItem.id, payload);
        setEquipmentList((prev) =>
          prev.map((i) => (i.id === editingItem.id ? updated : i)),
        );
      } else {
        const created = await createEquipment(payload);
        setEquipmentList((prev) => [...prev, created]);
      }
      setModalOpen(false);
    } catch (err: any) {
      setErrorMsg(err.response?.data?.message || 'Failed to save machinery.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to archive machine '${name}'?`)) return;
    try {
      await deleteEquipment(id);
      setEquipmentList((prev) => prev.filter((i) => i.id !== id));
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to delete equipment.');
    }
  };

  const getStatusBadge = (availability: string) => {
    switch (availability) {
      case 'AVAILABLE':
        return (
          <span className="bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 flex items-center gap-1 w-max">
            <CheckCircle2 className="w-3 h-3" /> Available
          </span>
        );
      case 'IN_USE':
        return (
          <span className="bg-amber-950 text-amber-400 border border-amber-800 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 flex items-center gap-1 w-max">
            <Clock className="w-3 h-3" /> On-Site Active
          </span>
        );
      case 'MAINTENANCE':
        return (
          <span className="bg-neutral-800 text-neutral-400 border border-neutral-700 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 flex items-center gap-1 w-max">
            <Wrench className="w-3 h-3" /> Maintenance
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-800 pb-5">
        <div>
          <span className="text-amber-500 text-[11px] font-bold uppercase tracking-widest">
            Fleet Operations
          </span>
          <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mt-1">
            Heavy Machinery Fleet
          </h1>
        </div>

        <button
          onClick={openCreateModal}
          className="btn-ecs-primary text-xs uppercase tracking-wider py-2.5 px-4 font-bold flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Machinery
        </button>
      </div>

      {/* Equipment Table */}
      <div className="bg-[#1a1614] border border-[#2e2621] overflow-hidden">
        {loading ? (
          <div className="py-16 text-center text-xs uppercase tracking-widest text-neutral-400 font-bold">
            Loading Machinery Fleet...
          </div>
        ) : equipmentList.length === 0 ? (
          <div className="py-16 text-center text-neutral-400 text-sm">
            No equipment added yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-neutral-800 bg-[#161210] text-neutral-400 font-bold uppercase tracking-wider text-[11px]">
                  <th className="py-3 px-4">Machine Name</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Availability</th>
                  <th className="py-3 px-4">Specifications</th>
                  <th className="py-3 px-4">Order</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800/60">
                {equipmentList.map((item) => (
                  <tr key={item.id} className="hover:bg-neutral-800/40 transition-colors">
                    <td className="py-3.5 px-4 flex items-center gap-3">
                      {item.image && (
                        <img
                          src={item.image}
                          alt=""
                          className="w-10 h-8 object-cover bg-neutral-900 border border-neutral-700 shrink-0"
                        />
                      )}
                      <div>
                        <span className="font-bold text-white block text-sm">{item.name}</span>
                        <span className="text-[11px] text-neutral-500 font-mono">
                          {item.slug}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="bg-[#261f1c] text-neutral-300 px-2 py-0.5 border border-neutral-700 text-[10px] uppercase font-bold">
                        {item.category}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">{getStatusBadge(item.availability)}</td>
                    <td className="py-3.5 px-4 text-neutral-400 font-mono text-[11px]">
                      {item.specifications ? (
                        Object.entries(item.specifications)
                          .slice(0, 2)
                          .map(([k, v]) => `${k}: ${v}`)
                          .join(' | ')
                      ) : (
                        '—'
                      )}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-neutral-300">{item.order}</td>
                    <td className="py-3.5 px-4 text-right space-x-2">
                      <button
                        onClick={() => openEditModal(item)}
                        className="px-2.5 py-1 bg-[#251e1b] hover:bg-neutral-700 text-[10px] font-bold uppercase tracking-wider text-neutral-300 border border-neutral-700 cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(item.id, item.name)}
                        className="p-1 text-neutral-500 hover:text-red-400 transition-colors cursor-pointer"
                        title="Archive machinery"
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

      {/* Equipment Create/Edit Modal */}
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
                {editingItem ? 'Modify Fleet Item' : 'New Fleet Unit'}
              </span>
              <h2 className="text-xl sm:text-2xl font-black uppercase text-white mt-1">
                {editingItem ? `Edit: ${editingItem.name}` : 'Add Heavy Equipment Unit'}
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
                    Machinery Model & Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. CAT 320 Hydraulic Excavator"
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
                    Fleet Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-[#120f0e] border border-neutral-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="Excavators">Excavators</option>
                    <option value="JCB Machines">JCB Machines</option>
                    <option value="Bulldozers">Bulldozers</option>
                    <option value="Dump Trucks">Dump Trucks</option>
                    <option value="Rollers">Rollers</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                    Fleet Availability
                  </label>
                  <select
                    value={formData.availability}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        availability: e.target.value as 'AVAILABLE' | 'IN_USE' | 'MAINTENANCE',
                      })
                    }
                    className="w-full bg-[#120f0e] border border-neutral-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                  >
                    <option value="AVAILABLE">Available for Dispatch</option>
                    <option value="IN_USE">Currently On-Site</option>
                    <option value="MAINTENANCE">Scheduled Maintenance</option>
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
                  Machine Photo URL
                </label>
                <input
                  type="text"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-[#120f0e] border border-neutral-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              {/* Technical Specifications Subform */}
              <div className="bg-[#14100e] border border-neutral-800 p-4 space-y-3">
                <span className="text-[10px] uppercase font-bold tracking-wider text-amber-500 block">
                  Technical Specifications
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] text-neutral-400 mb-1">Engine Output</label>
                    <input
                      type="text"
                      value={formData.specEnginePower}
                      onChange={(e) => setFormData({ ...formData, specEnginePower: e.target.value })}
                      placeholder="e.g. 174 HP"
                      className="w-full bg-[#1c1613] border border-neutral-700 px-2.5 py-1.5 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-neutral-400 mb-1">Operating Weight</label>
                    <input
                      type="text"
                      value={formData.specOperatingWeight}
                      onChange={(e) =>
                        setFormData({ ...formData, specOperatingWeight: e.target.value })
                      }
                      placeholder="e.g. 22,500 kg"
                      className="w-full bg-[#1c1613] border border-neutral-700 px-2.5 py-1.5 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-neutral-400 mb-1">Bucket / Blade</label>
                    <input
                      type="text"
                      value={formData.specBucketCapacity}
                      onChange={(e) =>
                        setFormData({ ...formData, specBucketCapacity: e.target.value })
                      }
                      placeholder="e.g. 1.2 m³"
                      className="w-full bg-[#1c1613] border border-neutral-700 px-2.5 py-1.5 text-xs text-white"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                  Machine Description & Attachments *
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Machine features, hydraulic breaker attachments, GPS laser grading guidance..."
                  className="w-full bg-[#120f0e] border border-neutral-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                />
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
                  {saving ? 'Saving...' : editingItem ? 'Update Machinery' : 'Add Unit to Fleet'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
