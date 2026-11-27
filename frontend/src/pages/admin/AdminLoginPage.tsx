import { useState } from 'react';
import type { FC, FormEvent } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { Lock, Mail, AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const AdminLoginPage: FC = () => {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('admin@ecs.com');
  const [password, setPassword] = useState('Admin@12345');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await login(email, password);
      navigate('/admin');
    } catch (err: any) {
      setError(
        err.response?.data?.message ||
          'Authentication failed. Please verify your email and password.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#14100e] text-white flex flex-col justify-center items-center px-4 relative overflow-hidden">
      {/* Background Dot Matrix */}
      <div className="absolute inset-0 ecs-dot-grid opacity-15 pointer-events-none" />

      <div className="w-full max-w-md relative z-10 space-y-8">
        {/* Brand Banner */}
        <div className="text-center space-y-3">
          <div className="inline-block border-2 border-white px-4 py-2 bg-[#1f1916]">
            <span className="text-3xl font-black tracking-widest text-white">ECS</span>
          </div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-white">
            Siteworks Control Console
          </h1>
          <p className="text-xs text-neutral-400 font-light">
            Authorized Personnel & Project Estimators Only
          </p>
        </div>

        {/* Login Box */}
        <div className="bg-[#211a17] border border-[#382d27] p-8 shadow-2xl relative">
          {error && (
            <div className="mb-6 bg-red-950/80 border border-red-800 p-3.5 text-xs text-red-200 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-300 mb-1">
                Admin Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@ecs.com"
                  className="w-full bg-[#120f0d] border border-neutral-700 pl-10 pr-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                />
                <Mail className="w-4 h-4 text-neutral-500 absolute left-3.5 top-3" />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-300 mb-1">
                Security Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-[#120f0d] border border-neutral-700 pl-10 pr-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                />
                <Lock className="w-4 h-4 text-neutral-500 absolute left-3.5 top-3" />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full btn-ecs-primary text-xs uppercase tracking-wider py-3.5 flex items-center justify-center font-bold cursor-pointer"
              >
                {loading ? (
                  'Verifying Credentials...'
                ) : (
                  <>
                    Sign In to Console
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Quick Credential Hint */}
          <div className="mt-6 pt-4 border-t border-neutral-800 text-[11px] text-neutral-400 space-y-1">
            <div className="flex items-center gap-1.5 text-amber-500 font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Initial Super Admin Credentials:</span>
            </div>
            <p className="font-mono text-neutral-300">
              admin@ecs.com / Admin@12345
            </p>
          </div>
        </div>

        <div className="text-center">
          <a
            href="/"
            className="text-xs font-bold uppercase tracking-wider text-neutral-500 hover:text-white transition-colors"
          >
            ← Return to Public Website
          </a>
        </div>
      </div>
    </div>
  );
};
