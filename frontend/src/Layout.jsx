import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';

const Layout = ({ children }) => {
    const [activeTab, setActiveTab] = useState('overview');

    return (
        <div className="min-h-screen bg-background text-text-primary font-sans selection:bg-primary/30">
            <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

            <div className="pl-64 flex flex-col min-h-screen">
                <Header title={activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} user="Alexander" />
                <main className="flex-1 p-8">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default Layout;
