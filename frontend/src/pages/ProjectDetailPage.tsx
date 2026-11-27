import { useEffect, useState } from 'react';
import type { FC } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronRight,
  MapPin,
  Building2,
  Calendar,
  Layers,
  ShieldCheck,
  CheckCircle2,
  Phone,
} from 'lucide-react';
import { getProjectBySlug, getProjects } from '../services/api';
import type { Project } from '../types';

export const ProjectDetailPage: FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [project, setProject] = useState<Project | null>(null);
  const [otherProjects, setOtherProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    setError('');

    getProjectBySlug(slug)
      .then((data) => {
        setProject(data);
        if (data.coverImage) {
          setSelectedImage(data.coverImage);
        } else if (data.images && data.images.length > 0) {
          setSelectedImage(data.images[0].url);
        }
      })
      .catch((err) => {
        console.error('Failed to load project:', err);
        setError('Project not found or unavailable.');
      })
      .finally(() => setLoading(false));

    getProjects()
      .then((projects) => setOtherProjects(projects))
      .catch((err) => console.warn('Could not fetch projects:', err));
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center py-24">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent animate-spin rounded-full" />
          <p className="text-neutral-600 text-xs uppercase tracking-widest font-bold">Loading Project Case Study...</p>
        </div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="min-h-screen bg-white py-24 px-4 text-center">
        <div className="max-w-md mx-auto space-y-4">
          <h2 className="text-2xl font-bold uppercase tracking-tight text-neutral-900">Project Not Found</h2>
          <p className="text-neutral-600 text-sm">{error || 'The requested project could not be found.'}</p>
          <div className="pt-4">
            <Link
              to="/projects"
              className="px-6 py-2.5 bg-neutral-900 text-white text-xs font-bold uppercase tracking-wider hover:bg-amber-500 hover:text-black transition-colors"
            >
              Back to Portfolio
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const related = otherProjects.filter((p) => p.id !== project.id).slice(0, 2);

  return (
    <div className="bg-white min-h-screen">
      {/* Header Banner */}
      <section className="bg-[#211c19] text-white py-14 lg:py-18 border-b border-[#38312d] relative overflow-hidden">
        <div className="absolute inset-0 ecs-dot-grid opacity-20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-amber-500 font-bold mb-3">
            <Link to="/" className="text-neutral-400 hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
            <Link to="/projects" className="text-neutral-400 hover:text-white transition-colors">Projects</Link>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
            <span className="text-neutral-200">{project.title}</span>
          </div>

          <div className="inline-block bg-[#2e2621] text-amber-400 text-xs font-bold uppercase tracking-widest px-3 py-1 mb-4 border border-neutral-700">
            {project.category} Sector
          </div>

          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white mb-6">
            {project.title}
          </h1>

          {/* Quick Specifications Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#181412] p-4 sm:p-5 border border-neutral-800 text-xs">
            <div>
              <span className="text-neutral-400 block text-[10px] uppercase font-bold tracking-wider">Location</span>
              <span className="text-white font-semibold flex items-center gap-1 mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                {project.location}
              </span>
            </div>
            <div>
              <span className="text-neutral-400 block text-[10px] uppercase font-bold tracking-wider">Client / Developer</span>
              <span className="text-white font-semibold flex items-center gap-1 mt-0.5">
                <Building2 className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                {project.client || 'Confidential / Commercial'}
              </span>
            </div>
            <div>
              <span className="text-neutral-400 block text-[10px] uppercase font-bold tracking-wider">Timeline / Year</span>
              <span className="text-white font-semibold flex items-center gap-1 mt-0.5">
                <Calendar className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                {project.completionDate || 'Delivered on Schedule'}
              </span>
            </div>
            <div>
              <span className="text-neutral-400 block text-[10px] uppercase font-bold tracking-wider">Scope Category</span>
              <span className="text-white font-semibold flex items-center gap-1 mt-0.5">
                <Layers className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                {project.category}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content & Gallery */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Image Showcase & Gallery */}
            <div className="lg:col-span-8 space-y-8">
              {/* Primary Active Image Display */}
              <div className="aspect-[16/10] overflow-hidden bg-neutral-900 border border-neutral-200 shadow-sm relative">
                <img
                  src={
                    selectedImage ||
                    project.coverImage ||
                    'https://images.unsplash.com/photo-1541888946425-d0fbb18615f8?auto=format&fit=crop&w=1200&q=80'
                  }
                  alt={project.title}
                  className="w-full h-full object-cover transition-all duration-300"
                />
              </div>

              {/* Gallery Thumbnails */}
              {project.images && project.images.length > 0 && (
                <div className="space-y-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                    Job Site Photo Gallery
                  </span>
                  <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                    {project.coverImage && (
                      <button
                        onClick={() => setSelectedImage(project.coverImage || null)}
                        className={`aspect-video overflow-hidden border-2 transition-all cursor-pointer ${
                          selectedImage === project.coverImage ? 'border-amber-500 ring-2 ring-amber-300' : 'border-neutral-200 opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img src={project.coverImage} alt="Cover thumbnail" className="w-full h-full object-cover" />
                      </button>
                    )}
                    {project.images.map((img) => (
                      <button
                        key={img.id}
                        onClick={() => setSelectedImage(img.url)}
                        className={`aspect-video overflow-hidden border-2 transition-all cursor-pointer ${
                          selectedImage === img.url ? 'border-amber-500 ring-2 ring-amber-300' : 'border-neutral-200 opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img src={img.url} alt={img.caption || 'Thumbnail'} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Project Case Study Description */}
              <div className="space-y-6 pt-4">
                <h2 className="text-2xl font-black uppercase tracking-tight text-neutral-900 border-b border-neutral-200 pb-3">
                  Project Overview & Engineering Execution
                </h2>
                <div className="prose prose-neutral max-w-none text-neutral-700 text-sm sm:text-base leading-relaxed space-y-4">
                  {project.description.split('\n\n').map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </div>

              {/* Engineering Highlights */}
              <div className="bg-neutral-50 border border-neutral-200 p-6 sm:p-8 space-y-4">
                <h3 className="text-sm font-black uppercase tracking-wider text-neutral-900 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-amber-500" />
                  Key Sitework Deliverables
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-neutral-700">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Total mass earthwork & precision laser grading</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Underground wet & dry utility trenching</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Soil compaction verified to 98% Standard Proctor</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>Zero lost-time safety incidents during construction</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: CTA & Other Projects */}
            <aside className="lg:col-span-4 space-y-8">
              {/* Proposal Callout */}
              <div className="bg-[#211c19] text-white p-6 sm:p-8 border border-[#38312d] shadow-lg space-y-4">
                <span className="text-[10px] font-bold uppercase tracking-widest text-amber-500">
                  Similar Sitework Requirements?
                </span>
                <h3 className="text-xl font-black uppercase tracking-tight text-white">
                  Have a Project in {project.location || 'Your Region'}?
                </h3>
                <p className="text-neutral-400 text-xs font-light leading-relaxed">
                  We provide competitive tender bids, preliminary earthwork volume takeoffs, and equipment dispatch across the region.
                </p>
                <div className="pt-2 space-y-3">
                  <Link
                    to="/quote"
                    className="w-full btn-ecs-primary text-xs uppercase tracking-wider py-3 flex items-center justify-center font-bold"
                  >
                    Request Tender Bid
                    <ArrowRight className="w-4 h-4 ml-1.5" />
                  </Link>
                  <a
                    href="tel:3603288669"
                    className="w-full inline-flex items-center justify-center text-xs font-bold uppercase tracking-wider text-neutral-300 hover:text-white py-3 border border-neutral-700 hover:border-neutral-500 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-amber-500 mr-2" />
                    Call 360.328.8669
                  </a>
                </div>
              </div>

              {/* Other Projects */}
              {related.length > 0 && (
                <div className="border border-neutral-200 p-6 space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900 border-b border-neutral-200 pb-2">
                    More Featured Projects
                  </h4>
                  <div className="space-y-4">
                    {related.map((rel) => (
                      <Link
                        key={rel.id}
                        to={`/projects/${rel.slug}`}
                        className="group block space-y-2"
                      >
                        <div className="aspect-[16/9] overflow-hidden bg-neutral-900 border border-neutral-200">
                          <img
                            src={
                              rel.coverImage ||
                              'https://images.unsplash.com/photo-1541888946425-d0fbb18615f8?auto=format&fit=crop&w=600&q=80'
                            }
                            alt={rel.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <h5 className="text-xs font-bold uppercase text-neutral-900 group-hover:text-amber-600 transition-colors">
                          {rel.title}
                        </h5>
                        <p className="text-[11px] text-neutral-500 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-amber-600" />
                          {rel.location}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
};
