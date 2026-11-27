import { useEffect, useState } from 'react';
import type { FC } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, MapPin, Building2, Calendar, ChevronRight, Filter } from 'lucide-react';
import { getProjects } from '../services/api';
import type { Project } from '../types';

export const ProjectsPage: FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'All';

  const categories = ['All', 'Civil', 'Commercial', 'Residential', 'Environmental'];

  useEffect(() => {
    setLoading(true);
    getProjects(activeCategory === 'All' ? undefined : activeCategory)
      .then((data) => setProjects(data))
      .catch((err) => console.error('Failed to fetch projects:', err))
      .finally(() => setLoading(false));
  }, [activeCategory]);

  const handleCategoryChange = (cat: string) => {
    if (cat === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: cat });
    }
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Banner */}
      <section className="bg-[#211c19] text-white py-16 lg:py-20 border-b border-[#38312d] relative overflow-hidden">
        <div className="absolute inset-0 ecs-dot-grid opacity-20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-amber-500 font-bold mb-3">
            <Link to="/" className="text-neutral-400 hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
            <span>Portfolio</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white mb-4">
            Featured Projects & Siteworks
          </h1>
          <p className="text-neutral-300 text-sm sm:text-base max-w-2xl font-light leading-relaxed">
            Take a look through our completed civil infrastructure, mass earthmoving, commercial site preparations, and residential developments across the Pacific Northwest and beyond.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="bg-neutral-100 border-b border-neutral-200 sticky top-20 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center overflow-x-auto py-3 gap-2 no-scrollbar">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-500 flex items-center gap-1.5 mr-2 shrink-0">
              <Filter className="w-3.5 h-3.5" /> Filter by Sector:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-none transition-all shrink-0 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-amber-500 text-black shadow-sm font-black'
                    : 'bg-white text-neutral-700 hover:bg-neutral-200 border border-neutral-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Showcase Grid */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="animate-pulse bg-neutral-100 h-96 border border-neutral-200" />
              ))}
            </div>
          ) : projects.length === 0 ? (
            <div className="text-center py-20 bg-neutral-50 border border-neutral-200 p-8">
              <p className="text-neutral-500 text-base font-medium">No projects found in this category.</p>
              <button
                onClick={() => handleCategoryChange('All')}
                className="mt-4 px-6 py-2.5 bg-neutral-900 text-white text-xs font-bold uppercase tracking-wider hover:bg-amber-500 hover:text-black transition-colors"
              >
                View All Projects
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {projects.map((proj) => (
                <article
                  key={proj.id}
                  className="group bg-white border border-neutral-200 hover:border-amber-500 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-lg"
                >
                  <div>
                    {/* Cover Photo */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-neutral-900">
                      <img
                        src={
                          proj.coverImage ||
                          'https://images.unsplash.com/photo-1541888946425-d0fbb18615f8?auto=format&fit=crop&w=900&q=80'
                        }
                        alt={proj.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-sm text-amber-400 text-xs font-bold uppercase tracking-widest px-3 py-1 border border-neutral-700">
                        {proj.category}
                      </div>
                    </div>

                    {/* Metadata & Description */}
                    <div className="p-6 sm:p-8">
                      <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-neutral-500 mb-3">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-amber-600" />
                          {proj.location}
                        </span>
                        {proj.client && (
                          <span className="flex items-center gap-1">
                            <Building2 className="w-3.5 h-3.5 text-amber-600" />
                            {proj.client}
                          </span>
                        )}
                        {proj.completionDate && (
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-amber-600" />
                            {proj.completionDate}
                          </span>
                        )}
                      </div>

                      <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-neutral-900 group-hover:text-amber-600 transition-colors mb-3">
                        {proj.title}
                      </h2>

                      <p className="text-neutral-600 text-sm line-clamp-3 leading-relaxed">
                        {proj.description}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 pt-0 border-t border-neutral-100 flex items-center justify-between mt-auto">
                    <Link
                      to={`/projects/${proj.slug}`}
                      className="inline-flex items-center text-xs font-black uppercase tracking-wider text-neutral-900 group-hover:text-amber-600 transition-colors"
                    >
                      View Case Study
                      <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                      ECS Certified
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#1f1a17] text-white py-16 border-t border-[#38312d]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-500">
            Let's Build Your Site Together
          </span>
          <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
            Planning an upcoming excavation or infrastructure project?
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base font-light">
            Contact our engineering team to discuss grading, mass hauling, utility trenching, or tender bid requests.
          </p>
          <div className="pt-2">
            <Link
              to="/quote"
              className="btn-ecs-primary text-xs uppercase tracking-wider py-3.5 px-8 inline-flex items-center"
            >
              Get a Proposal
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
