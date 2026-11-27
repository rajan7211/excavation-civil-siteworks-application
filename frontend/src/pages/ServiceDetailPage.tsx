import { useEffect, useState } from 'react';
import type { FC, FormEvent } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  CheckCircle2,
  Phone,
  ChevronRight,
  HardHat,
} from 'lucide-react';
import { getServiceBySlug, getServices, submitEnquiry } from '../services/api';
import type { Service } from '../types';

export const ServiceDetailPage: FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [service, setService] = useState<Service | null>(null);
  const [allServices, setAllServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Sidebar fast quote state
  const [quoteForm, setQuoteForm] = useState({
    name: '',
    phone: '',
    email: '',
    location: '',
    estimatedArea: '',
    message: '',
  });
  const [quoteLoading, setQuoteLoading] = useState(false);
  const [quoteSuccess, setQuoteSuccess] = useState('');
  const [quoteError, setQuoteError] = useState('');

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    setError('');

    getServiceBySlug(slug)
      .then((data) => {
        setService(data);
      })
      .catch((err) => {
        console.error('Failed to load service:', err);
        setError('Service not found or unavailable.');
      })
      .finally(() => setLoading(false));

    getServices()
      .then((services) => {
        setAllServices(services);
      })
      .catch((err) => console.warn('Could not fetch all services:', err));
  }, [slug]);

  const handleQuoteSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!service) return;

    setQuoteLoading(true);
    setQuoteError('');
    setQuoteSuccess('');

    try {
      const res = await submitEnquiry({
        name: quoteForm.name,
        phone: quoteForm.phone,
        email: quoteForm.email,
        location: quoteForm.location,
        serviceRequired: service.title,
        estimatedArea: quoteForm.estimatedArea,
        message: quoteForm.message || `Requesting formal quotation for ${service.title} scope.`,
      });
      setQuoteSuccess(res.message || 'Quotation request submitted successfully!');
      setQuoteForm({
        name: '',
        phone: '',
        email: '',
        location: '',
        estimatedArea: '',
        message: '',
      });
    } catch (err: any) {
      setQuoteError(err.response?.data?.message || 'Failed to submit quote request. Please call 360.328.8669.');
    } finally {
      setQuoteLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center py-24">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent animate-spin rounded-full" />
          <p className="text-neutral-600 text-xs uppercase tracking-widest font-bold">Loading Service Specification...</p>
        </div>
      </div>
    );
  }

  if (error || !service) {
    return (
      <div className="min-h-screen bg-white py-24 px-4 text-center">
        <div className="max-w-md mx-auto space-y-4">
          <h2 className="text-2xl font-bold uppercase tracking-tight text-neutral-900">Service Not Found</h2>
          <p className="text-neutral-600 text-sm">{error || 'The requested service scope does not exist.'}</p>
          <div className="pt-4 flex justify-center gap-4">
            <Link
              to="/services"
              className="px-6 py-2.5 bg-neutral-900 text-white text-xs font-bold uppercase tracking-wider hover:bg-amber-500 hover:text-black transition-colors"
            >
              Back to All Services
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const relatedServices = allServices.filter((s) => s.id !== service.id).slice(0, 3);

  // Key execution points
  const capabilities = [
    'Laser & GPS 3D Grade Control Accuracy to ±0.25 inches',
    'Certified heavy equipment operators & OSHA-compliant site crew',
    'Soil stabilization, compaction testing, and moisture conditioning',
    'Comprehensive cut & fill volumetric earthwork calculations',
    'Full compliance with regional Northwest environmental & erosion bylaws',
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Header */}
      <section className="bg-[#211c19] text-white py-14 lg:py-18 border-b border-[#38312d] relative overflow-hidden">
        <div className="absolute inset-0 ecs-dot-grid opacity-20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-amber-500 font-bold mb-3">
            <Link to="/" className="text-neutral-400 hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
            <Link to="/services" className="text-neutral-400 hover:text-white transition-colors">Services</Link>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
            <span className="text-neutral-200">{service.title}</span>
          </div>

          <div className="inline-block bg-[#2e2621] text-amber-400 text-xs font-bold uppercase tracking-widest px-3 py-1 mb-4 border border-neutral-700">
            {service.category || 'Civil Earthmoving'}
          </div>

          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white mb-4">
            {service.title}
          </h1>

          <p className="text-neutral-300 text-sm sm:text-base max-w-3xl font-light leading-relaxed">
            {service.shortDescription || 'Professional precision sitework, excavation engineering, and heavy machinery support.'}
          </p>
        </div>
      </section>

      {/* Main Detail Content Grid */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Content Column */}
            <div className="lg:col-span-8 space-y-10">
              {/* Cover Image */}
              <div className="aspect-[16/9] overflow-hidden bg-neutral-900 border border-neutral-200 shadow-sm relative">
                <img
                  src={
                    service.coverImage ||
                    'https://images.unsplash.com/photo-1541888946425-d0fbb18615f8?auto=format&fit=crop&w=1200&q=80'
                  }
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Service Description */}
              <div className="space-y-6">
                <h2 className="text-2xl font-black uppercase tracking-tight text-neutral-900 border-b border-neutral-200 pb-3">
                  Scope of Work & Capabilities
                </h2>
                <div className="prose prose-neutral max-w-none text-neutral-700 text-sm sm:text-base leading-relaxed space-y-4">
                  {service.description.split('\n\n').map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Key Capabilities Bullet Points */}
              <div className="bg-neutral-50 border border-neutral-200 p-6 sm:p-8 space-y-4">
                <h3 className="text-sm font-black uppercase tracking-wider text-neutral-900 flex items-center gap-2">
                  <HardHat className="w-4 h-4 text-amber-500" />
                  Engineering Standards & Execution Guarantees
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {capabilities.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-neutral-700 font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Gallery Images (if available) */}
              {service.galleryImages && service.galleryImages.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold uppercase tracking-tight text-neutral-900">
                    Job Site Gallery
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {service.galleryImages.map((imgUrl, i) => (
                      <div key={i} className="aspect-[4/3] overflow-hidden bg-neutral-900 border border-neutral-200 group">
                        <img
                          src={imgUrl}
                          alt={`${service.title} photo ${i + 1}`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Sidebar: Quick Bid Request & Hotline */}
            <aside className="lg:col-span-4 space-y-8">
              {/* Request a Quote Card */}
              <div className="bg-[#211c19] text-white p-6 sm:p-8 border border-[#38312d] shadow-lg relative">
                <div className="absolute top-0 right-0 w-16 h-16 ecs-dot-grid opacity-20 pointer-events-none" />
                <h3 className="text-lg font-black uppercase tracking-tight text-white mb-2">
                  Request a Bid for this Scope
                </h3>
                <p className="text-neutral-400 text-xs font-light mb-6">
                  Fill in your project requirements for an engineered estimate and rapid site consultation.
                </p>

                {quoteSuccess ? (
                  <div className="bg-emerald-950 border border-emerald-700 p-4 text-emerald-200 text-xs space-y-2">
                    <p className="font-bold flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      {quoteSuccess}
                    </p>
                    <p className="text-[11px] text-emerald-300">
                      Our dispatch engineer will review your site specifications and contact you shortly.
                    </p>
                    <button
                      onClick={() => setQuoteSuccess('')}
                      className="text-[11px] underline font-bold mt-2 hover:text-white"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleQuoteSubmit} className="space-y-4 text-left">
                    {quoteError && (
                      <div className="bg-red-950/80 border border-red-800 p-3 text-red-200 text-xs">
                        {quoteError}
                      </div>
                    )}

                    <div>
                      <label className="block text-[11px] uppercase tracking-wider font-bold text-neutral-400 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={quoteForm.name}
                        onChange={(e) => setQuoteForm({ ...quoteForm, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full bg-[#171412] border border-neutral-700 px-3 py-2 text-white text-xs focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-wider font-bold text-neutral-400 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={quoteForm.phone}
                        onChange={(e) => setQuoteForm({ ...quoteForm, phone: e.target.value })}
                        placeholder="360.328.8669"
                        className="w-full bg-[#171412] border border-neutral-700 px-3 py-2 text-white text-xs focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-wider font-bold text-neutral-400 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={quoteForm.email}
                        onChange={(e) => setQuoteForm({ ...quoteForm, email: e.target.value })}
                        placeholder="project@domain.com"
                        className="w-full bg-[#171412] border border-neutral-700 px-3 py-2 text-white text-xs focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] uppercase tracking-wider font-bold text-neutral-400 mb-1">
                          Site Location
                        </label>
                        <input
                          type="text"
                          value={quoteForm.location}
                          onChange={(e) => setQuoteForm({ ...quoteForm, location: e.target.value })}
                          placeholder="e.g. Seattle, WA"
                          className="w-full bg-[#171412] border border-neutral-700 px-3 py-2 text-white text-xs focus:outline-none focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] uppercase tracking-wider font-bold text-neutral-400 mb-1">
                          Est. Area
                        </label>
                        <input
                          type="text"
                          value={quoteForm.estimatedArea}
                          onChange={(e) => setQuoteForm({ ...quoteForm, estimatedArea: e.target.value })}
                          placeholder="e.g. 5,000 sq ft"
                          className="w-full bg-[#171412] border border-neutral-700 px-3 py-2 text-white text-xs focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-wider font-bold text-neutral-400 mb-1">
                        Project Details / Notes
                      </label>
                      <textarea
                        rows={3}
                        value={quoteForm.message}
                        onChange={(e) => setQuoteForm({ ...quoteForm, message: e.target.value })}
                        placeholder="Detail site conditions, start timeline, depth, or haul requirements..."
                        className="w-full bg-[#171412] border border-neutral-700 px-3 py-2 text-white text-xs focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={quoteLoading}
                      className="w-full btn-ecs-primary text-xs uppercase tracking-wider py-3 flex items-center justify-center font-bold"
                    >
                      {quoteLoading ? 'Transmitting Request...' : 'Submit Quote Request'}
                    </button>
                  </form>
                )}
              </div>

              {/* Direct Dispatch Contact Box */}
              <div className="bg-neutral-100 border border-neutral-300 p-6 space-y-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700">Immediate Response</span>
                <h4 className="text-base font-black uppercase tracking-tight text-neutral-900">
                  Speak Directly With Our Field Dispatch
                </h4>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  Have an active site tender or need immediate machine operator mobilization?
                </p>
                <a
                  href="tel:3603288669"
                  className="flex items-center gap-2 text-base font-black text-neutral-900 hover:text-amber-600 transition-colors pt-1"
                >
                  <Phone className="w-5 h-5 text-amber-500" />
                  360.328.8669
                </a>
              </div>

              {/* Other Services Navigation List */}
              {relatedServices.length > 0 && (
                <div className="border border-neutral-200 p-6 space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-200 pb-2">
                    Other Specialized Services
                  </h4>
                  <ul className="space-y-3">
                    {relatedServices.map((rel) => (
                      <li key={rel.id}>
                        <Link
                          to={`/services/${rel.slug}`}
                          className="group flex items-center justify-between text-xs font-bold text-neutral-700 hover:text-amber-600 transition-colors"
                        >
                          <span>{rel.title}</span>
                          <ChevronRight className="w-3.5 h-3.5 text-neutral-400 group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
};
