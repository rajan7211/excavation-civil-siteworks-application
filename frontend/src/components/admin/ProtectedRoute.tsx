import type { FC, ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import type { UserRole } from '../../types';

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles?: UserRole[];
}

export const ProtectedRoute: FC<ProtectedRouteProps> = ({ children, allowedRoles }) => {
  const { user, loading, isAuthenticated } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#171412] flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent animate-spin rounded-full" />
          <p className="text-neutral-400 text-xs uppercase tracking-widest font-bold">
            Verifying Admin Credentials...
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/admin/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <div className="min-h-screen bg-neutral-900 text-white flex items-center justify-center p-4">
        <div className="bg-neutral-800 border border-neutral-700 p-8 max-w-md text-center space-y-4">
          <h2 className="text-xl font-bold uppercase tracking-tight text-red-500">Access Denied</h2>
          <p className="text-neutral-300 text-sm">
            Your account role (<span className="text-amber-400 font-mono font-bold">{user.role}</span>) does not have sufficient permissions to view this section.
          </p>
          <a
            href="/admin"
            className="inline-block px-4 py-2 bg-neutral-700 hover:bg-neutral-600 text-xs font-bold uppercase tracking-wider text-white"
          >
            Back to Dashboard
          </a>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
