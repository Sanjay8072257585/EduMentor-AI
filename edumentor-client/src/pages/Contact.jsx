import React, { useState } from 'react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { useNotification } from '../context/NotificationContext';
import { Mail, MessageSquare, Send, MapPin, Phone } from 'lucide-react';

export const Contact = () => {
  const { addToast } = useNotification();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      addToast('Thank you! Your message has been received by EduMentor AI support.', 'success');
      setFormData({ name: '', email: '', message: '' });
    }, 600);
  };

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto flex flex-col gap-10 text-slate-100">
      <div className="text-center flex flex-col items-center gap-3">
        <h1 className="text-4xl font-extrabold text-white tracking-tight">
          Get in Touch with <span className="gradient-text">EduMentor AI</span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-300">
          Have questions or custom institutional requests? Our support team responds within 2 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <Card className="flex flex-col gap-4 text-xs">
          <h3 className="text-sm font-bold text-white">Contact Info</h3>
          <div className="flex items-center gap-3 text-slate-300">
            <Mail className="w-4 h-4 text-blue-400 shrink-0" />
            <span>support@edumentor.ai</span>
          </div>
          <div className="flex items-center gap-3 text-slate-300">
            <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>+1 (800) 555-EDUM</span>
          </div>
          <div className="flex items-center gap-3 text-slate-300">
            <MapPin className="w-4 h-4 text-purple-400 shrink-0" />
            <span>Silicon Valley & Stanford, CA</span>
          </div>
        </Card>

        <Card className="md:col-span-2">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              label="Full Name"
              placeholder="Alex Rivera"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
            <Input
              label="Email Address"
              type="email"
              placeholder="alex@stanford.edu"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold uppercase text-slate-300">Message</label>
              <textarea
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="How can we assist your learning journey?"
                className="w-full glass-input rounded-xl p-3 text-xs text-white placeholder-slate-500 border border-white/10"
                required
              />
            </div>
            <Button type="submit" variant="primary" isLoading={loading} icon={Send}>
              Send Message
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};
