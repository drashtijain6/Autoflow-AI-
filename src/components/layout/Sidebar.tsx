import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, Radio, Workflow, AlertTriangle,
  FileSearch, BarChart3, Settings, ChevronLeft, ChevronRight, ShieldCheck, Cpu
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/monitor', icon: Radio, label: 'Live Monitor' },
  { to: '/builder', icon: Workflow, label: 'Workflow Builder' },
  { to: '/alerts', icon: AlertTriangle, label: 'Alerts & Recovery' },
  { to: '/audit', icon: FileSearch, label: 'Audit Trail' },
  { to: '/analytics', icon: BarChart3, label: 'Analytics' },
  { to: '/agents', icon: Cpu, label: 'Agent Activity' },
  { to: '/settings', icon: Settings, label: 'Settings' },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  return (
    <>
    <aside
      className={cn(
        "fixed left-0 top-0 bottom-0 z-40 flex flex-col border-r border-slate-200 bg-white transition-all duration-300",
        "lg:translate-x-0 hidden lg:flex",
        collapsed ? "w-[72px]" : "w-[260px]"
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-slate-200">
        <div className="flex-shrink-0 w-8 h-8 rounded bg-blue-600 flex items-center justify-center">
          <ShieldCheck className="w-4 h-4 text-white" />
        </div>
        {!collapsed && (
          <div>
            <h1 className="font-sans font-bold text-slate-900 text-lg tracking-tight">AutoFlow</h1>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto overflow-x-hidden">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => cn(
              'flex items-center gap-3 px-3 py-2 rounded-md transition-colors relative',
              isActive
                ? 'bg-blue-50 text-blue-700 font-medium'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 font-medium'
            )}
            title={collapsed ? item.label : undefined}
          >
            {({ isActive }) => (
              <>
                <item.icon className={cn(
                  'w-5 h-5 flex-shrink-0',
                  isActive ? 'text-blue-600' : 'text-slate-400'
                )} />
                {!collapsed && (
                  <span className="text-sm whitespace-nowrap">
                    {item.label}
                  </span>
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Collapse toggle */}
      <div className="p-3 border-t border-slate-200 hidden lg:block">
        <button
          onClick={onToggle}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          {!collapsed && (
            <span className="text-xs font-medium">Collapse</span>
          )}
        </button>
      </div>
    </aside>

    {/* Mobile Bottom Navigation */}
    <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden border-t border-slate-200 bg-white px-2 py-2 flex items-center justify-around safe-area-bottom">
      {navItems.slice(0, 5).map((item) => (
        <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => cn(
              'flex flex-col items-center justify-center gap-1 p-2 rounded-md transition-colors flex-1',
              isActive ? 'text-blue-600' : 'text-slate-500'
            )}
          >
            {({ isActive }) => (
              <>
                <item.icon className="w-5 h-5 flex-shrink-0" />
                <span className="text-[9px] font-medium truncate w-full text-center">
                  {item.label}
                </span>
              </>
            )}
        </NavLink>
      ))}
      <NavLink
        to="/settings"
        className={({ isActive }) => cn(
          'flex flex-col items-center justify-center gap-1 p-2 rounded-md transition-colors flex-1',
          isActive ? 'text-blue-600' : 'text-slate-500'
        )}
      >
        <Settings className="w-5 h-5 flex-shrink-0" />
        <span className="text-[9px] font-medium truncate w-full text-center">More</span>
      </NavLink>
    </div>
  </>
  );
}
