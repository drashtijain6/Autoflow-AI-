import { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, User, Bell, Shield, Palette } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SettingItem {
  label: string;
  value: string | boolean;
  type: 'input' | 'select' | 'toggle';
  options?: string[];
}

interface SettingSection {
  title: string;
  icon: React.ElementType;
  items: SettingItem[];
}

const initialSections: SettingSection[] = [
  {
    title: 'Profile',
    icon: User,
    items: [
      { label: 'Display Name', value: 'Sarah Chen', type: 'input' },
      { label: 'Email', value: 'sarah.chen@company.com', type: 'input' },
      { label: 'Role', value: 'Admin', type: 'select', options: ['Admin', 'Manager', 'Viewer'] },
    ],
  },
  {
    title: 'Notifications',
    icon: Bell,
    items: [
      { label: 'Email Notifications', value: true, type: 'toggle' },
      { label: 'Critical Alert Sounds', value: true, type: 'toggle' },
      { label: 'Weekly Summary', value: false, type: 'toggle' },
    ],
  },
  {
    title: 'Security',
    icon: Shield,
    items: [
      { label: 'Two-Factor Authentication', value: true, type: 'toggle' },
      { label: 'Session Timeout', value: '30 minutes', type: 'select', options: ['15 minutes', '30 minutes', '1 hour', '4 hours'] },
    ],
  },
  {
    title: 'Appearance',
    icon: Palette,
    items: [
      { label: 'Theme', value: 'Dark', type: 'select', options: ['Dark', 'Light', 'System'] },
      { label: 'Animations', value: true, type: 'toggle' },
      { label: 'Compact Mode', value: false, type: 'toggle' },
    ],
  },
];

export default function SettingsPage() {
  const [sections, setSections] = useState<SettingSection[]>(initialSections);
  const [saved, setSaved] = useState(false);

  const updateItem = (sectionIndex: number, itemIndex: number, newValue: string | boolean) => {
    setSections(prev => {
      const updated = [...prev];
      updated[sectionIndex] = {
        ...updated[sectionIndex],
        items: updated[sectionIndex].items.map((item, i) =>
          i === itemIndex ? { ...item, value: newValue } : item
        ),
      };
      return updated;
    });
    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-[900px] mx-auto">
      {/* Header */}
      <div>
        <div className="flex items-center justify-between border-b border-slate-200 pb-6 mb-6">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <Settings className="w-5 h-5 text-slate-500" />
              <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">Settings</h1>
            </div>
            <p className="text-slate-500 text-sm mt-1">Manage your account, preferences, and system configuration.</p>
          </div>
          <button
            onClick={handleSave}
            className={cn(
              'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
              saved
                ? 'bg-green-50 text-green-700 border border-green-200'
                : 'btn-primary'
            )}
          >
            {saved ? '✓ Saved' : 'Save Changes'}
          </button>
        </div>
      </div>

      {/* Sections */}
      {sections.map((section, si) => (
        <div
          key={section.title}
          className="card-standard p-6"
        >
          <div>
            <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
              <section.icon className="w-4 h-4 text-slate-500" />
              <h3 className="text-slate-900 text-lg font-semibold">{section.title}</h3>
            </div>
            <div className="space-y-6">
              {section.items.map((item, ii) => (
                <div key={item.label} className="flex items-center justify-between">
                  <span className="text-slate-600 text-sm font-medium">{item.label}</span>
                  {item.type === 'input' ? (
                    <input
                      value={item.value as string}
                      onChange={(e) => updateItem(si, ii, e.target.value)}
                      className="bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all w-60 shadow-sm"
                    />
                  ) : item.type === 'select' ? (
                    <select
                      value={item.value as string}
                      onChange={(e) => updateItem(si, ii, e.target.value)}
                      className="bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 w-40 cursor-pointer shadow-sm"
                    >
                      {(item.options || []).map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  ) : (
                    <button
                      onClick={() => updateItem(si, ii, !(item.value as boolean))}
                      className={cn(
                        'relative w-11 h-6 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2',
                        item.value ? 'bg-blue-600' : 'bg-slate-200'
                      )}
                    >
                      <span
                        className={cn(
                          "absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow tracking-wide transition-transform duration-200",
                          item.value ? 'translate-x-[20px]' : 'translate-x-0'
                        )}
                      />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
