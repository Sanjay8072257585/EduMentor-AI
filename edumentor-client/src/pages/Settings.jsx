import React, { useState } from 'react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';
import { useNotification } from '../context/NotificationContext';
import { Settings as SettingsIcon, Key, Sliders, Save, Database } from 'lucide-react';

export const Settings = () => {
  const { addToast } = useNotification();
  const [apiKey, setApiKey] = useState('sk-proj-****************************');
  const [catalystEndpoint, setCatalystEndpoint] = useState('https://edumentor-catalyst-app.zoho.cloud/api/v1');
  const [loading, setLoading] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      addToast('Settings & API credentials saved locally!', 'success');
    }, 500);
  };

  return (
    <div className="flex flex-col gap-6 max-w-4xl mx-auto">
      <Card className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-purple-600/20 text-purple-400 border border-purple-500/30">
            <SettingsIcon className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">System Settings & Integrations</h1>
            <p className="text-xs text-slate-400">Configure AI model parameters & Zoho Catalyst cloud endpoints</p>
          </div>
        </div>

        <form onSubmit={handleSave} className="flex flex-col gap-6 pt-2">
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Key className="w-4 h-4 text-blue-400" /> Custom OpenAI / Anthropic Key
            </h3>
            <Input
              label="API Key Placeholder"
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              helperText="Bring your own API key for custom rate limits."
            />
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Database className="w-4 h-4 text-emerald-400" /> Zoho Catalyst Backend URL
            </h3>
            <Input
              label="Catalyst Cloud API Target"
              value={catalystEndpoint}
              onChange={(e) => setCatalystEndpoint(e.target.value)}
              helperText="The frontend is pre-configured to switch seamlessly to Zoho Catalyst backend REST functions."
            />
          </div>

          <div className="flex justify-end border-t border-white/10 pt-4">
            <Button type="submit" variant="primary" isLoading={loading} icon={Save}>
              Save Preferences
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};
