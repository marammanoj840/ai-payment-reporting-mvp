import React, { useEffect, useState } from 'react';
import { getAnalytics, getTransactions, getForecast } from '../api';
import StatsCard from '../components/StatsCard';
import TransactionsTable from '../components/TransactionsTable';
import Chatbot from '../components/Chatbot';
import Layout from '../Layout';
import { Sparkles, ArrowRight } from 'lucide-react';

const Dashboard = () => {
    const [metrics, setMetrics] = useState(null);
    const [insights, setInsights] = useState([]);
    const [transactions, setTransactions] = useState([]);
    const [forecast, setForecast] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const analyticsData = await getAnalytics();
                setMetrics(analyticsData.metrics);
                setInsights(analyticsData.insights);

                const txnData = await getTransactions();
                setTransactions(txnData);

                const forecastData = await getForecast();
                setForecast(forecastData);
            } catch (error) {
                console.error("Failed to fetch data", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center flex-col space-y-4">
                <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                <p className="text-text-secondary text-sm font-medium tracking-wide animate-pulse">Loading FinNexus...</p>
            </div>
        );
    }

    // Mock chart data for visualization
    const mockChartData = forecast?.historical.map(h => ({ date: h.date, amount: h.amount })) || [];

    return (
        <Layout>
            <div className="space-y-8">
                {/* Metrics Row */}
                {metrics && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <StatsCard
                            title="Total Settled"
                            value={`$${metrics.total_amount}`}
                            trend={12.5}
                            chartData={mockChartData}
                            color="success"
                        />
                        <StatsCard
                            title="Daily Average"
                            value={`$${(metrics.total_amount / 30).toFixed(2)}`}
                            trend={4.2}
                            chartData={mockChartData}
                            color="primary"
                        />
                        <StatsCard
                            title="Approval Rate"
                            value={`${metrics.approval_rate}%`}
                            trend={0.8}
                            chartData={mockChartData}
                            color="success"
                        />
                        <StatsCard
                            title="Pending Settlement"
                            value={`$${forecast?.forecast || '0.00'}`}
                            trend={-1.5}
                            chartData={mockChartData}
                            color="danger"
                        />
                    </div>
                )}

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                    {/* Left & Middle Column (Overview) */}
                    <div className="xl:col-span-2 space-y-8">
                        {/* Executive Overview / Insights */}
                        <div className="card-panel p-6 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
                                <Sparkles className="w-48 h-48 text-primary" />
                            </div>
                            <div className="flex items-center space-x-2 mb-6">
                                <Sparkles className="w-5 h-5 text-primary" />
                                <h2 className="text-lg font-bold text-white">Cross-Report Intelligence</h2>
                            </div>

                            <div className="grid gap-4">
                                {insights.map((insight, idx) => (
                                    <div key={idx} className="p-4 bg-white/5 border border-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-default">
                                        <p className="text-gray-300 text-sm leading-relaxed">{insight}</p>
                                    </div>
                                ))}
                                <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
                                    <div className="flex justify-between items-start">
                                        <p className="text-primary-300 text-sm font-medium">"Increased authorization failures in the region have directly reduced cleared transactions."</p>
                                        <span className="px-2 py-1 bg-primary/20 text-primary text-[10px] uppercase font-bold rounded">AI Alert</span>
                                    </div>
                                    <div className="mt-3 flex items-center space-x-4 text-xs text-text-muted">
                                        <span>Confidence: 94%</span>
                                        <span>Source: Real-time Ledger</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Transactions Table Section */}
                        <div>
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-lg font-bold text-white">Recent Settlements</h2>
                                <button className="text-xs text-primary hover:text-primary-dark font-medium flex items-center transition-colors">
                                    View All <ArrowRight className="w-3 h-3 ml-1" />
                                </button>
                            </div>
                            <TransactionsTable transactions={transactions} />
                        </div>
                    </div>

                    {/* Right Column (Chatbot) */}
                    <div className="xl:col-span-1 h-[600px]">
                        <Chatbot />
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Dashboard;
