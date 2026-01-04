import React from 'react';
import { Bell, Search, Calendar } from 'lucide-react';

const Header = ({ title, user }) => {
    return (
        <header className="flex items-center justify-between py-6 px-8 bg-background/50 backdrop-blur-sm sticky top-0 z-10 border-b border-white/5">
            <div>
                <h2 className="text-2xl font-bold text-white tracking-tight">{title}</h2>
                <p className="text-sm text-text-secondary mt-1">Welcome back, {user}.</p>
            </div>

            <div className="flex items-center space-x-4">
                {/* Date Filter */}
                <div className="hidden md:flex items-center px-4 py-2 bg-input rounded-full border border-white/5 text-sm text-text-secondary">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>Jan 01 - Jan 14, 2026</span>
                </div>

                {/* Action Buttons */}
                <button className="p-2.5 bg-input rounded-full text-text-secondary hover:text-white transition-colors relative">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-2 right-2.5 w-2 h-2 bg-danger rounded-full border-2 border-input"></span>
                </button>
                <button className="p-2.5 bg-input rounded-full text-text-secondary hover:text-white transition-colors">
                    <Search className="w-5 h-5" />
                </button>

                {/* User Avatar */}
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-600 border-2 border-input overflow-hidden ml-2">
                    <img src="https://ui-avatars.com/api/?name=Alexander&background=0D8ABC&color=fff" alt="User" />
                </div>
            </div>
        </header>
    );
};

export default Header;
