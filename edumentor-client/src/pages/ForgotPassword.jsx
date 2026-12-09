import React, { useState } from 'react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { useNotification } from '../context/NotificationContext';
import { authService } from '../services/authService';
import { Link } from 'react-router-dom';
import { ROUTES } from '../constants/routes';
import { Mail, ArrowLeft, KeyRound } from 'lucide-react';

export const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const { addToast } = useNotification();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      const res = await authService.forgotPassword(email);
      addToast(res.message, 'success');
    } catch (err) {
      addToast('Error sending reset link.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="flex flex-col gap-6 p-8 border border-white/15 bg-slate-900/90 shadow-2xl">
          <div className="flex flex-col items-center text-center gap-2">
            <div className="p-3 rounded-2xl bg-blue-500/20 text-blue-400 border border-blue-500/30 mb-2">
              <KeyRound className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-extrabold text-white">Reset Password</h1>
            <p className="text-xs text-slate-400">
              Enter your account email to receive a password reset link.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              label="Email Address"
              icon={Mail}
              type="email"
              placeholder="alex@stanford.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Button type="submit" variant="primary" isLoading={loading}>
              Send Reset Link
            </Button>
          </form>

          <div className="text-center pt-2 border-t border-white/10">
            <Link
              to={ROUTES.LOGIN}
              className="text-xs text-slate-400 hover:text-white inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to Sign In
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
};
