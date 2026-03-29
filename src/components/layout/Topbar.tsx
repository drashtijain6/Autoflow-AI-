import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Bell, Globe, ChevronDown, User, X, Settings, LogOut, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { alerts } from '@/data/mockData';

interface TopbarProps {
  sidebarCollapsed: boolean;
}

export default function Topbar({ sidebarCollapsed }: TopbarProps) {
  const navigate = useNavigate();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showEnvMenu, setShowEnvMenu] = useState(false);
  const [selectedEnv, setSelectedEnv] = useState('Production');
  const [searchValue, setSearchValue] = useState('');
  const [showSearch, setShowSearch] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);
  const envRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setShowNotifications(false);
      if (userRef.current && !userRef.current.contains(e.target as Node)) setShowUserMenu(false);
      if (envRef.current && !envRef.current.contains(e.target as Node)) setShowEnvMenu(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  // Keyboard shortcut for search
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        searchRef.current?.focus();
        setShowSearch(true);
      }
      if (e.key === 'Escape') {
        setShowSearch(false);
        setSearchValue('');
        searchRef.current?.blur();
      }
    }
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, []);

  const searchResults = searchValue.trim().length > 0 ? [
    { label: 'Dashboard', route: '/dashboard', match: 'dashboard command center overview' },
    { label: 'Live Monitor', route: '/monitor', match: 'monitor workflow live pipeline' },
    { label: 'Workflow Builder', route: '/builder', match: 'builder create workflow steps' },
    { label: 'Alerts & Recovery', route: '/alerts', match: 'alerts recovery failures issues' },
    { label: 'Audit Trail', route: '/audit', match: 'audit trail explainability actions' },
    { label: 'Analytics', route: '/analytics', match: 'analytics impact metrics roi' },
    { label: 'Agent Activity', route: '/agents', match: 'agent activity agents ai bots' },
    { label: 'Settings', route: '/settings', match: 'settings profile notifications' },
  ].filter(r => r.match.toLowerCase().includes(searchValue.toLowerCase()) || r.label.toLowerCase().includes(searchValue.toLowerCase())) : [];

  const topAlerts = alerts.slice(0, 4);

  return (
    <header
      className={cn(
        'fixed top-0 right-0 z-30 h-16 border-b border-slate-200 bg-white flex items-center justify-between px-6 transition-all duration-300',
        sidebarCollapsed ? 'left-[72px]' : 'left-[260px]'
      )}
    >
      {/* Search - command bar style */}
      <div className="flex items-center gap-3 flex-1 max-w-md relative">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            ref={searchRef}
            type="text"
            value={searchValue}
            onChange={(e) => { setSearchValue(e.target.value); setShowSearch(true); }}
            onFocus={() => setShowSearch(true)}
            placeholder="Search workflows, agents, actions..."
            className="w-full bg-slate-50 border border-slate-200 rounded-md pl-10 pr-16 py-1.5 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all duration-200"
          />
          {searchValue ? (
            <button
               onClick={() => { setSearchValue(''); setShowSearch(false); }}
               className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded hover:bg-slate-200 transition-colors"
             >
               <X className="w-3.5 h-3.5 text-slate-400" />
             </button>
           ) : (
             <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-slate-400 bg-white px-1.5 py-0.5 rounded border border-slate-200 font-mono">⌘K</kbd>
           )}

          {/* Search Results Dropdown */}
          <AnimatePresence>
            {showSearch && searchResults.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.15 }}
                className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-lg shadow-lg p-2 z-50"
              >
                <div className="relative z-10">
                  {searchResults.map((result) => (
                    <button
                      key={result.route}
                      onClick={() => {
                        navigate(result.route);
                        setSearchValue('');
                        setShowSearch(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg text-sm text-silver-300 hover:bg-accent/10 hover:text-accent-400 transition-colors flex items-center gap-2"
                    >
                      <Search className="w-3.5 h-3.5 text-silver-500" />
                      {result.label}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-3">
        {/* Environment switcher */}
        <div ref={envRef} className="relative">
          <button
            onClick={() => { setShowEnvMenu(!showEnvMenu); setShowNotifications(false); setShowUserMenu(false); }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-slate-200 transition-all duration-200"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{selectedEnv}</span>
            <ChevronDown className={cn('w-3 h-3 transition-transform duration-200', showEnvMenu && 'rotate-180')} />
          </button>
          <AnimatePresence>
            {showEnvMenu && (
              <motion.div
                initial={{ opacity: 0, y: 4, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.97 }}
                transition={{ duration: 0.15 }}
                className="absolute top-full right-0 mt-2 w-44 bg-white border border-slate-200 rounded-lg shadow-lg p-1.5 z-50"
              >
                <div className="relative z-10">
                  {['Production', 'Staging', 'Development'].map((env) => (
                    <button
                      key={env}
                      onClick={() => { setSelectedEnv(env); setShowEnvMenu(false); }}
                      className={cn(
                        'w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors flex items-center gap-2',
                        selectedEnv === env
                          ? 'bg-accent/10 text-accent-400'
                          : 'text-silver-400 hover:bg-white/[0.03] hover:text-silver-200'
                      )}
                    >
                      <span className={cn(
                        'w-1.5 h-1.5 rounded-full',
                        env === 'Production' ? 'bg-emerald' :
                        env === 'Staging' ? 'bg-amber' : 'bg-accent-400'
                      )} />
                      {env}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Notifications */}
        <div ref={notifRef} className="relative">
          <button
            onClick={() => { setShowNotifications(!showNotifications); setShowUserMenu(false); setShowEnvMenu(false); }}
            className="relative p-2 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-all duration-200"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          </button>
          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: 4, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.97 }}
                transition={{ duration: 0.15 }}
                className="absolute top-full right-0 mt-2 w-80 bg-white border border-slate-200 rounded-lg shadow-lg z-50 overflow-hidden"
              >
                <div className="relative z-10">
                  <div className="px-4 py-3 border-b border-border flex items-center justify-between">
                    <h3 className="text-silver-200 text-sm font-semibold">Notifications</h3>
                    <span className="px-1.5 py-0.5 rounded-full bg-ruby/10 text-ruby text-[10px] font-bold">{topAlerts.length}</span>
                  </div>
                  <div className="max-h-72 overflow-y-auto">
                    {topAlerts.map((alert) => (
                      <button
                        key={alert.id}
                        onClick={() => { navigate('/alerts'); setShowNotifications(false); }}
                        className="w-full text-left px-4 py-3 border-b border-border hover:bg-white/[0.02] transition-colors"
                      >
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className={cn(
                            'w-1.5 h-1.5 rounded-full flex-shrink-0',
                            alert.severity === 'critical' ? 'bg-ruby' :
                            alert.severity === 'high' ? 'bg-amber' : 'bg-accent-400'
                          )} />
                          <span className="text-silver-200 text-xs font-medium line-clamp-1">{alert.title}</span>
                        </div>
                        <p className="text-silver-500 text-[11px] line-clamp-1 ml-3.5">{alert.rootCause}</p>
                        <span className="text-silver-600 text-[10px] ml-3.5">{alert.timestamp}</span>
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => { navigate('/alerts'); setShowNotifications(false); }}
                    className="w-full px-4 py-2.5 text-center text-accent-400 text-xs font-medium hover:bg-accent/5 transition-colors"
                  >
                    View all alerts
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* User menu */}
        <div ref={userRef} className="relative">
          <button
            onClick={() => { setShowUserMenu(!showUserMenu); setShowNotifications(false); setShowEnvMenu(false); }}
            className="flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-slate-100 transition-all duration-200"
          >
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
              <User className="w-4 h-4 text-blue-600" />
            </div>
            <div className="text-left hidden lg:block">
              <p className="text-xs font-semibold text-slate-900">Sarah Chen</p>
              <p className="text-[10px] text-slate-500">Admin</p>
            </div>
            <ChevronDown className={cn('w-3 h-3 text-slate-400 hidden lg:block transition-transform duration-200', showUserMenu && 'rotate-180')} />
          </button>
          <AnimatePresence>
            {showUserMenu && (
              <motion.div
                initial={{ opacity: 0, y: 4, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.97 }}
                transition={{ duration: 0.15 }}
                className="absolute top-full right-0 mt-2 w-52 bg-white border border-slate-200 rounded-lg shadow-lg p-1.5 z-50"
              >
                <div className="relative z-10">
                  {/* Profile header */}
                  <div className="px-3 py-2.5 border-b border-border mb-1">
                    <p className="text-silver-200 text-sm font-medium">Sarah Chen</p>
                    <p className="text-silver-500 text-[11px]">sarah.chen@company.com</p>
                  </div>
                  <button
                    onClick={() => { navigate('/settings'); setShowUserMenu(false); }}
                    className="w-full text-left px-3 py-2 rounded-lg text-xs text-silver-400 hover:bg-white/[0.03] hover:text-silver-200 transition-colors flex items-center gap-2"
                  >
                    <Settings className="w-3.5 h-3.5" /> Settings
                  </button>
                  <button
                    onClick={() => { navigate('/audit'); setShowUserMenu(false); }}
                    className="w-full text-left px-3 py-2 rounded-lg text-xs text-silver-400 hover:bg-white/[0.03] hover:text-silver-200 transition-colors flex items-center gap-2"
                  >
                    <HelpCircle className="w-3.5 h-3.5" /> Help & Support
                  </button>
                  <div className="border-t border-border mt-1 pt-1">
                    <button className="w-full text-left px-3 py-2 rounded-lg text-xs text-ruby hover:bg-ruby/5 transition-colors flex items-center gap-2">
                      <LogOut className="w-3.5 h-3.5" /> Sign Out
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
