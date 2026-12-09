import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { ROUTES } from '../constants/routes';
import { Mail, Lock, Sparkles, Cpu, LogIn } from 'lucide-react';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const Login = () => {
  const { login, loading } = useAuth();
  const { addToast } = useNotification();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: 'alex.rivera@stanford.edu',
      password: 'password123',
    },
  });

  const onSubmit = async (data) => {
    try {
      await login(data.email, data.password);
      addToast('Welcome back, Alex! Redirecting to Dashboard...', 'success');
      navigate(ROUTES.DASHBOARD);
    } catch (err) {
      addToast(err.message || 'Login failed. Please check credentials.', 'error');
    }
  };

  const handleDemoLogin = () => {
    setValue('email', 'alex.rivera@stanford.edu');
    setValue('password', 'password123');
    handleSubmit(onSubmit)();
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative">
      <div className="w-full max-w-md">
        <Card className="flex flex-col gap-6 p-8 border border-white/15 bg-slate-900/90 shadow-2xl">
          <div className="flex flex-col items-center text-center gap-2">
            <Link to={ROUTES.HOME} className="flex items-center gap-2 mb-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-emerald-400 p-0.5 shadow-lg">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <Cpu className="w-5 h-5 text-blue-400" />
                </div>
              </div>
            </Link>
            <h1 className="text-2xl font-extrabold text-white">Sign In to EduMentor AI</h1>
            <p className="text-xs text-slate-400">Access your personalized AI workspace</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <Input
              label="Email Address"
              icon={Mail}
              type="email"
              placeholder="alex@stanford.edu"
              error={errors.email?.message}
              {...register('email')}
            />

            <Input
              label="Password"
              icon={Lock}
              type="password"
              placeholder="••••••••"
              error={errors.password?.message}
              {...register('password')}
            />

            <div className="flex justify-end">
              <Link
                to={ROUTES.FORGOT_PASSWORD}
                className="text-xs text-blue-400 hover:text-blue-300 transition-colors font-medium"
              >
                Forgot password?
              </Link>
            </div>

            <Button type="submit" variant="primary" size="lg" isLoading={loading} icon={LogIn}>
              Sign In
            </Button>

            <Button
              type="button"
              variant="accent"
              size="md"
              onClick={handleDemoLogin}
              icon={Sparkles}
            >
              1-Click Demo Login
            </Button>
          </form>

          <div className="text-center text-xs text-slate-400 pt-2 border-t border-white/10">
            Don't have an account?{' '}
            <Link to={ROUTES.SIGNUP} className="text-blue-400 font-bold hover:text-blue-300">
              Sign Up Free
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};
