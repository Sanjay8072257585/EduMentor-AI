import React, { useState } from 'react';
import { Card } from '../components/common/Card';
import { Avatar } from '../components/common/Avatar';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { User, Mail, Shield, Save } from 'lucide-react';

export const Profile = () => {
  const { user, updateProfile } = useAuth();
  const { addToast } = useNotification();
  const [name, setName] = useState(user?.name || 'Alex Rivera');
  const [role, setRole] = useState(user?.role || 'Computer Science Student');
  const [loading, setLoading] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateProfile({ name, role });
      addToast('Profile updated successfully!', 'success');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto">
      {/* Banner & Avatar Header */}
      <Card className="relative overflow-hidden p-0 border border-white/10">
        <div
          className="h-36 w-full bg-cover bg-center"
          style={{ backgroundImage: `url(${user?.banner})` }}
        />
        <div className="p-6 pt-0 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 -mt-10 relative z-10">
          <div className="flex items-end gap-4">
            <Avatar src={user?.avatar} name={user?.name} size="xl" className="ring-4 ring-slate-900" />
            <div className="flex flex-col">
              <h1 className="text-xl font-bold text-white">{user?.name}</h1>
              <p className="text-xs text-slate-400">{user?.role}</p>
            </div>
          </div>
          <Badge variant="accent">{user?.tier}</Badge>
        </div>
      </Card>

      {/* Edit Profile Form */}
      <Card>
        <form onSubmit={handleSave} className="flex flex-col gap-4">
          <h2 className="text-base font-bold text-white">Personal Information</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Full Name"
              icon={User}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <Input
              label="Role / Specialization"
              icon={Shield}
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            />
          </div>
          <Input
            label="Email Address"
            icon={Mail}
            value={user?.email}
            disabled
            helperText="Email is managed by your SSO authentication provider."
          />
          <div className="flex justify-end pt-2">
            <Button type="submit" variant="primary" isLoading={loading} icon={Save}>
              Save Profile Changes
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};
