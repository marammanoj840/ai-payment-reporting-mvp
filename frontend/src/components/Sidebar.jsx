import React from 'react';
import { LayoutDashboard, CreditCard, Settings, RefreshCw, Bot, PieChart } from 'lucide-react';
import { cn } from '../utils/cn';

const SidebarItem = ({ icon: Icon, label, active, onClick }) => (
    <button
        onClick={onClick}
        className={cn(
            "w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group",
            active
                ? "bg-primary/10 text-primary border-r-2 border-primary rounded-r-none"
                : "text-text-secondary hover:text-white hover:bg-white/5"
        )}
    >
        <Icon className={cn("w-5 h-5", active ? "text-primary" : "text-text-secondary group-hover:text-white")} />
        <span className="font-medium text-sm">{label}</span>
    </button>
);

const Sidebar = ({ activeTab, setActiveTab }) => {
    return (
        <div className="w-64 min-h-screen bg-background border-r border-white/5 flex flex-col fixed left-0 top-0 z-20">
            {/* Brand */}
            <div className="p-6 flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                    <div className="w-4 h-4 bg-white/20 rounded-full" />
                </div>
                <div>
                    <h1 className="text-xl font-bold font-display tracking-tight text-white">FinNexus</h1>
                    <p className="text-xs text-text-muted">Enterprise Analytics</p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 space-y-2 mt-4">
                <p className="px-4 text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">Main Menu</p>
                <SidebarItem
                    icon={LayoutDashboard}
                    label="Overview"
                    active={activeTab === 'overview'}
                    onClick={() => setActiveTab('overview')}
                />
                <SidebarItem
                    icon={RefreshCw}
                    label="Authorization"
                    active={activeTab === 'auth'}
                    onClick={() => setActiveTab('auth')}
                />
                <SidebarItem
                    icon={CreditCard}
                    label="Settlement"
                    active={activeTab === 'settlement'}
                    onClick={() => setActiveTab('settlement')}
                />
                <SidebarItem
                    icon={Bot}
                    label="AI Insights"
                    active={activeTab === 'ai'}
                    onClick={() => setActiveTab('ai')}
                />
                <SidebarItem
                    icon={PieChart}
                    label="Wallet & Cards"
                    active={activeTab === 'wallet'}
                    onClick={() => setActiveTab('wallet')}
                />
            </nav>

            {/* Bottom Actions */}
            <div className="p-4 border-t border-white/5 space-y-2">
                <SidebarItem icon={Settings} label="Settings" />
            </div>
        </div>
    );
};

export default Sidebar;
