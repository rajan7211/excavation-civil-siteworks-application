import { useEffect, useState } from 'react';
import type { FC } from 'react';
import { Link } from 'react-router-dom';
import {
  Inbox,
  HardHat,
  FolderGit2,
  Truck,
  ArrowRight,
  Activity,
  ChevronRight,
} from 'lucide-react';
import { getDashboardOverview } from '../../services/api';
import type { DashboardOverview } from '../../types';

export const AdminDashboardPage: FC = () => {
  const [data, setData] = useState<DashboardOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getDashboardOverview()
      .then((res) => setData(res))
      .catch((err) => {
        console.error('Failed to load dashboard metrics:', err);
        setError('Failed to fetch dashboard overview metrics.');
      })
      .finally(() => setLoading(false));
  }, []);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'NEW':
        return (
          <span className="bg-red-950 text-red-400 border border-red-800 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5">
            NEW
          </span>
        );
      case 'CONTACTED':
        return (
          <span className="bg-amber-950 text-amber-400 border border-amber-800 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5">
            CONTACTED
          </span>
        );
      case 'QUOTATION_SENT':
        return (
          <span className="bg-blue-950 text-blue-400 border border-blue-800 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5">
            QUOTED
          </span>
        );
      case 'CONVERTED':
        return (
          <span className="bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5">
            CONVERTED
          </span>
        );
      case 'CLOSED':
        return (
          <span className="bg-neutral-800 text-neutral-400 border border-neutral-700 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5">
            CLOSED
          </span>
        );
      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="py-20 flex flex-col items-center justify-center space-y-4">
        <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent animate-spin rounded-full" />
        <p className="text-neutral-400 text-xs uppercase tracking-widest font-bold">
          Assembling Control Console Metrics...
        </p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="p-8 bg-red-950/60 border border-red-800 text-red-200 text-xs">
        {error || 'Unable to load metrics'}
      </div>
    );
  }

  const { metrics, recentEnquiries, recentAuditLogs } = data;

  return (
    <div className="space-y-8">
      {/* Page Title & Top Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-800 pb-5">
        <div>
          <span className="text-amber-500 text-[11px] font-bold uppercase tracking-widest">
            Executive Summary
          </span>
          <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mt-1">
            Operations & Siteworks Overview
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/admin/enquiries"
            className="btn-ecs-primary text-xs uppercase tracking-wider py-2.5 px-4 font-bold"
          >
            Review Enquiries
            <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </Link>
        </div>
      </div>

      {/* Metric Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Enquiries Card */}
        <div className="bg-[#1a1614] border border-[#2e2621] p-5 space-y-3 relative overflow-hidden">
          <div className="flex items-center justify-between text-neutral-400">
            <span className="text-xs font-bold uppercase tracking-wider">Tender Inquiries</span>
            <Inbox className="w-5 h-5 text-amber-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-white">{metrics.enquiries.total}</span>
            {metrics.enquiries.new > 0 && (
              <span className="text-xs font-bold text-red-400 bg-red-950/80 px-2 py-0.5 border border-red-800">
                {metrics.enquiries.new} New
              </span>
            )}
          </div>
          <p className="text-[11px] text-neutral-500">
            {metrics.enquiries.contacted} contacted, {metrics.enquiries.quotationSent} quoted
          </p>
        </div>

        {/* Projects Card */}
        <div className="bg-[#1a1614] border border-[#2e2621] p-5 space-y-3">
          <div className="flex items-center justify-between text-neutral-400">
            <span className="text-xs font-bold uppercase tracking-wider">Sitework Projects</span>
            <FolderGit2 className="w-5 h-5 text-amber-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-white">{metrics.projects.total}</span>
            <span className="text-xs font-bold text-emerald-400">
              {metrics.projects.published} Live
            </span>
          </div>
          <p className="text-[11px] text-neutral-500">Civil, Commercial, Residential, Environmental</p>
        </div>

        {/* Services Card */}
        <div className="bg-[#1a1614] border border-[#2e2621] p-5 space-y-3">
          <div className="flex items-center justify-between text-neutral-400">
            <span className="text-xs font-bold uppercase tracking-wider">Specialized Services</span>
            <HardHat className="w-5 h-5 text-amber-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-white">{metrics.services.total}</span>
            <span className="text-xs font-bold text-emerald-400">
              {metrics.services.published} Active
            </span>
          </div>
          <p className="text-[11px] text-neutral-500">Laser grading, foundation, mass earthmoving</p>
        </div>

        {/* Equipment Fleet Card */}
        <div className="bg-[#1a1614] border border-[#2e2621] p-5 space-y-3">
          <div className="flex items-center justify-between text-neutral-400">
            <span className="text-xs font-bold uppercase tracking-wider">Heavy Fleet</span>
            <Truck className="w-5 h-5 text-amber-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-white">{metrics.equipment.total}</span>
            <span className="text-xs font-bold text-emerald-400">
              {metrics.equipment.available} Ready
            </span>
          </div>
          <p className="text-[11px] text-neutral-500">Excavators, Dozers, Rollers, Dump Trucks</p>
        </div>
      </div>

      {/* Main Two-Column Section: Recent Enquiries & Audit Trail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Recent Enquiries Table */}
        <div className="lg:col-span-8 bg-[#1a1614] border border-[#2e2621] p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
            <div>
              <h2 className="text-base font-bold uppercase tracking-wider text-white">
                Latest Client Enquiries
              </h2>
              <p className="text-xs text-neutral-500">Recent bids and project submissions</p>
            </div>
            <Link
              to="/admin/enquiries"
              className="text-xs font-bold uppercase tracking-wider text-amber-500 hover:text-amber-400 flex items-center gap-1"
            >
              View All
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {recentEnquiries.length === 0 ? (
            <p className="text-neutral-500 text-xs py-8 text-center">No enquiries received yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-neutral-800 text-neutral-400 font-bold uppercase tracking-wider text-[11px]">
                    <th className="py-2.5 pr-4">Client</th>
                    <th className="py-2.5 px-4">Service</th>
                    <th className="py-2.5 px-4">Location</th>
                    <th className="py-2.5 px-4">Status</th>
                    <th className="py-2.5 pl-4 text-right">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-800/60">
                  {recentEnquiries.map((enq) => (
                    <tr key={enq.id} className="hover:bg-neutral-800/40 transition-colors">
                      <td className="py-3.5 pr-4">
                        <Link
                          to={`/admin/enquiries?id=${enq.id}`}
                          className="font-bold text-white hover:text-amber-400 block"
                        >
                          {enq.name}
                        </Link>
                        <span className="text-[11px] text-neutral-500">{enq.phone}</span>
                      </td>
                      <td className="py-3.5 px-4 text-neutral-300">
                        {enq.serviceRequired || 'General'}
                      </td>
                      <td className="py-3.5 px-4 text-neutral-400">{enq.location || '—'}</td>
                      <td className="py-3.5 px-4">{getStatusBadge(enq.status)}</td>
                      <td className="py-3.5 pl-4 text-right text-neutral-500 font-mono text-[11px]">
                        {new Date(enq.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Right Column: System Audit Log */}
        <div className="lg:col-span-4 bg-[#1a1614] border border-[#2e2621] p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-neutral-800 pb-4">
            <Activity className="w-4 h-4 text-amber-500" />
            <h2 className="text-base font-bold uppercase tracking-wider text-white">
              System Audit Trail
            </h2>
          </div>

          <div className="space-y-3.5">
            {recentAuditLogs.map((log) => (
              <div key={log.id} className="text-xs border-b border-neutral-800/50 pb-3 last:border-0">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-mono font-bold text-amber-400">
                    {log.action.replace(/_/g, ' ')}
                  </span>
                  <span className="text-neutral-500 font-mono text-[10px]">
                    {new Date(log.createdAt).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
                <p className="text-neutral-300 mt-1">
                  Entity: <span className="text-white font-semibold">{log.entity}</span>
                </p>
                <span className="text-[10px] text-neutral-500 block mt-0.5">
                  by {log.user?.name || 'System / Public'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
