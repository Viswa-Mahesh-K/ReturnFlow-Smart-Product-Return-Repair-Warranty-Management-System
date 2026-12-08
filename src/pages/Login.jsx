
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BadgeCheck } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import loginSchema from '../lib/loginSchema';
import api from '../lib/api';
import useAuth from '../lib/useAuth';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { setUser } = useAuth();
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  const submit = async (credentials) => {
    setSubmitting(true);
    setError('');
    try {
      const { data } = await api.post('/api/auth/login', credentials);
      setUser(data);
      navigate(location.state?.from?.pathname || '/dashboard', { replace: true });
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          'Unable to log in. Check that the API is running and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-backdrop flex min-h-screen items-center justify-center px-4 py-10">
      <div className="page-enter w-full max-w-md rounded-3xl border border-white/80 bg-white/90 p-7 shadow-2xl shadow-teal-950/10 backdrop-blur sm:p-9">
        <div className="mb-8 flex items-center justify-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-700 text-white shadow-lg shadow-teal-900/20">
            <BadgeCheck size={24} strokeWidth={2.5} />
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-teal-950">ReturnFlow</h1>
        </div>
        <p className="mb-7 mt-2 text-center text-slate-500">
          Welcome back. Please log in.
        </p>

        {error && (
          <p role="alert" className="mb-4 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}
        <form onSubmit={handleSubmit(submit)} className="space-y-4">
          <div>
            <label htmlFor="login-email" className="mb-1.5 block text-sm font-semibold text-slate-700">
              Email address
            </label>
            <input
              id="login-email"
              type="email"
              placeholder="Enter your email"
              autoComplete="email"
              {...register('email')}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-50"
            />
            {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
          </div>
          <div>
            <label htmlFor="login-password" className="mb-1.5 block text-sm font-semibold text-slate-700">
              Password
            </label>
            <input
              id="login-password"
              type="password"
              placeholder="Enter your password"
              autoComplete="current-password"
              {...register('password')}
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-50"
            />
            {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>}
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="mt-2 w-full rounded-xl bg-teal-700 py-3 font-semibold text-white shadow-lg shadow-teal-900/15 transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? 'Logging in…' : 'Log in'}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-500">
          Don’t have an account?{' '}
          <Link to="/register" className="font-semibold text-teal-700 hover:text-teal-900 hover:underline">
            Register
          </Link>
        </p>
        <p className="mt-6 border-t border-slate-100 pt-5 text-center text-xs text-slate-400">
          Smart Product Return & Warranty Management
        </p>
      </div>
    </div>
  );
};

export default Login;
