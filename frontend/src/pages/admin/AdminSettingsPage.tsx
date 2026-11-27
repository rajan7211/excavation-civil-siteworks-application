import { useEffect, useState } from 'react';
import type { FC, FormEvent } from 'react';
import {
  Save,
  CheckCircle2,
  AlertCircle,
  Phone,
  Mail,
  MapPin,
  Clock,
} from 'lucide-react';
import {
  getAdminSettings,
  updateAdminSettings,
  getAdminSeo,
  updateAdminSeo,
} from '../../services/api';
import type { PageSEO } from '../../types';

export const AdminSettingsPage: FC = () => {
  const [activeTab, setActiveTab] = useState<'general' | 'seo'>('general');

  // Site Settings state
  const [settings, setSettings] = useState<Record<string, string>>({
    company_name: 'Excavation and Civil Siteworks',
    short_name: 'ECS',
    tagline: 'Your best solution for Excavation and Civil Siteworks',
    sub_tagline: 'Providing Value to our clients through ongoing product and innovation',
    phone: '360.328.8669',
    email: 'theoffice@ecsexcavation.com',
    whatsapp_number: '360.328.8669',
    address: 'P.O. Box 5106, Bremerton, WA 98312',
    business_hours: 'Monday - Friday: 7:00 AM - 5:00 PM',
    google_maps_url: 'https://maps.google.com/?q=Bremerton,+WA',
    copyright: '© 2026 All Rights Reserved ECS',
  });

  // SEO state
  const [seoList, setSeoList] = useState<PageSEO[]>([]);
  const [selectedSeo, setSelectedSeo] = useState<PageSEO | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    Promise.all([getAdminSettings(), getAdminSeo()])
      .then(([settingsData, seoData]) => {
        if (settingsData && settingsData.map) {
          setSettings((prev) => ({ ...prev, ...settingsData.map }));
        }
        if (seoData && seoData.length > 0) {
          setSeoList(seoData);
          setSelectedSeo(seoData[0]);
        }
      })
      .catch((err) => console.error('Failed to load settings:', err))
      .finally(() => setLoading(false));
  }, []);

  const handleSettingsSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccessMsg('');
    setErrorMsg('');

    try {
      await updateAdminSettings(settings);
      setSuccessMsg('Website configuration saved successfully.');
    } catch (err: any) {
      setErrorMsg(err.response?.data?.message || 'Failed to update settings.');
    } finally {
      setSaving(false);
    }
  };

  const handleSeoSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedSeo || !selectedSeo.id) return;

    setSaving(true);
    setSuccessMsg('');
    setErrorMsg('');

    try {
      const updated = await updateAdminSeo(selectedSeo.id, {
        title: selectedSeo.title,
        metaDescription: selectedSeo.metaDescription,
        canonicalUrl: selectedSeo.canonicalUrl,
        keywords: selectedSeo.keywords,
      });
      setSeoList((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
      setSuccessMsg(`SEO for page '${selectedSeo.pageSlug}' updated.`);
    } catch (err: any) {
      setErrorMsg(err.response?.data?.message || 'Failed to update SEO metadata.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="py-20 text-center text-xs uppercase tracking-widest text-neutral-400 font-bold">
        Loading Configuration...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-neutral-800 pb-5">
        <span className="text-amber-500 text-[11px] font-bold uppercase tracking-widest">
          Site Configuration & SEO
        </span>
        <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mt-1">
          Website Settings & Meta Tags
        </h1>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-neutral-800 space-x-2">
        <button
          onClick={() => setActiveTab('general')}
          className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
            activeTab === 'general'
              ? 'bg-amber-500 text-black font-black'
              : 'text-neutral-400 hover:text-white bg-[#1a1614]'
          }`}
        >
          General & Contact Details
        </button>
        <button
          onClick={() => setActiveTab('seo')}
          className={`px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
            activeTab === 'seo'
              ? 'bg-amber-500 text-black font-black'
              : 'text-neutral-400 hover:text-white bg-[#1a1614]'
          }`}
        >
          Search Engine Optimization (SEO)
        </button>
      </div>

      {successMsg && (
        <div className="bg-emerald-950/80 border border-emerald-700 p-3 text-xs text-emerald-200 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="bg-red-950/80 border border-red-800 p-3 text-xs text-red-200 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Tab 1: General Settings */}
      {activeTab === 'general' && (
        <form onSubmit={handleSettingsSubmit} className="space-y-6">
          {/* Identity & Taglines */}
          <div className="bg-[#1a1614] border border-[#2e2621] p-6 space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-white border-b border-neutral-800 pb-2">
              Company Branding & Taglines
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                  Full Company Name
                </label>
                <input
                  type="text"
                  value={settings.company_name || ''}
                  onChange={(e) => setSettings({ ...settings, company_name: e.target.value })}
                  className="w-full bg-[#120f0e] border border-neutral-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                  Brand Abbreviation
                </label>
                <input
                  type="text"
                  value={settings.short_name || ''}
                  onChange={(e) => setSettings({ ...settings, short_name: e.target.value })}
                  className="w-full bg-[#120f0e] border border-neutral-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                  Main Hero Tagline
                </label>
                <input
                  type="text"
                  value={settings.tagline || ''}
                  onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                  className="w-full bg-[#120f0e] border border-neutral-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                  Sub-Tagline Value Proposition
                </label>
                <input
                  type="text"
                  value={settings.sub_tagline || ''}
                  onChange={(e) => setSettings({ ...settings, sub_tagline: e.target.value })}
                  className="w-full bg-[#120f0e] border border-neutral-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div className="bg-[#1a1614] border border-[#2e2621] p-6 space-y-4">
            <h2 className="text-sm font-bold uppercase tracking-wider text-white border-b border-neutral-800 pb-2">
              Communication & Dispatch Hotlines
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1 flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-amber-500" /> Dispatch Phone
                </label>
                <input
                  type="text"
                  value={settings.phone || ''}
                  onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                  className="w-full bg-[#120f0e] border border-neutral-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1 flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-amber-500" /> Office Email
                </label>
                <input
                  type="email"
                  value={settings.email || ''}
                  onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                  className="w-full bg-[#120f0e] border border-neutral-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                  WhatsApp Contact Number
                </label>
                <input
                  type="text"
                  value={settings.whatsapp_number || ''}
                  onChange={(e) => setSettings({ ...settings, whatsapp_number: e.target.value })}
                  className="w-full bg-[#120f0e] border border-neutral-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-500" /> Physical Address / P.O. Box
                </label>
                <input
                  type="text"
                  value={settings.address || ''}
                  onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                  className="w-full bg-[#120f0e] border border-neutral-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-amber-500" /> Working Hours Description
                </label>
                <input
                  type="text"
                  value={settings.business_hours || ''}
                  onChange={(e) => setSettings({ ...settings, business_hours: e.target.value })}
                  className="w-full bg-[#120f0e] border border-neutral-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="btn-ecs-primary text-xs uppercase tracking-wider py-3 px-8 font-bold flex items-center gap-2 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              {saving ? 'Saving...' : 'Save Settings'}
            </button>
          </div>
        </form>
      )}

      {/* Tab 2: SEO Meta Tags */}
      {activeTab === 'seo' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Page Selector Sidebar */}
          <div className="lg:col-span-4 bg-[#1a1614] border border-[#2e2621] p-4 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 block mb-2 px-2">
              Select Page Route
            </span>
            {seoList.map((seo) => (
              <button
                key={seo.id}
                onClick={() => setSelectedSeo(seo)}
                className={`w-full text-left px-3 py-2 text-xs font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                  selectedSeo?.id === seo.id
                    ? 'bg-amber-500 text-black border-amber-500 font-black'
                    : 'bg-[#14100e] text-neutral-300 border-neutral-800 hover:bg-neutral-800'
                }`}
              >
                /{seo.pageSlug}
              </button>
            ))}
          </div>

          {/* SEO Form */}
          {selectedSeo && (
            <div className="lg:col-span-8 bg-[#1a1614] border border-[#2e2621] p-6 space-y-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-white border-b border-neutral-800 pb-2">
                SEO Meta for Route: <span className="text-amber-500 font-mono">/{selectedSeo.pageSlug}</span>
              </h2>

              <form onSubmit={handleSeoSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                    Meta Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={selectedSeo.title}
                    onChange={(e) => setSelectedSeo({ ...selectedSeo, title: e.target.value })}
                    className="w-full bg-[#120f0e] border border-neutral-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                    Meta Description *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={selectedSeo.metaDescription}
                    onChange={(e) =>
                      setSelectedSeo({ ...selectedSeo, metaDescription: e.target.value })
                    }
                    className="w-full bg-[#120f0e] border border-neutral-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1">
                    Target Keywords (Comma Separated)
                  </label>
                  <input
                    type="text"
                    value={selectedSeo.keywords || ''}
                    onChange={(e) => setSelectedSeo({ ...selectedSeo, keywords: e.target.value })}
                    placeholder="excavation, civil contracting, siteworks, Bremerton"
                    className="w-full bg-[#120f0e] border border-neutral-700 px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="submit"
                    disabled={saving}
                    className="btn-ecs-primary text-xs uppercase tracking-wider py-2.5 px-6 font-bold cursor-pointer"
                  >
                    {saving ? 'Updating...' : 'Update Route SEO'}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
