import React from 'react';
import { cn } from '../utils/cn';
import { ArrowUpRight, ArrowDownRight, CheckCircle, AlertCircle } from 'lucide-react';
import TrendChart from './TrendChart';

const StatsCard = ({ title, value, subtext, trend, chartData, color = "primary" }) => {
    const isPositive = trend >= 0;
    const isDanger = color === 'danger';
    const isSuccess = color === 'success';

    // Map color prop to hex for chart
    const chartColor = isDanger ? '#EF4444' : isSuccess ? '#10B981' : '#2563EB';

    return (
        <div className="card-panel p-6 flex flex-col justify-between h-[200px] relative overflow-hidden group">
            <div>
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-text-secondary text-sm font-medium">{title}</h3>
                    {/* Status Icon Top Right */}
                    {isSuccess && <CheckCircle className="w-4 h-4 text-success" />}
                    {isDanger && <AlertCircle className="w-4 h-4 text-danger" />}
                </div>
                <p className="text-3xl font-bold font-display tracking-tight text-white mb-1">{value}</p>

                {/* Percentage Pill */}
                {(subtext || trend !== undefined) && (
                    <div className="flex items-center space-x-2 mt-2">
                        {trend !== undefined && (
                            <span className={cn(
                                "flex items-center text-xs font-bold px-1.5 py-0.5 rounded",
                                isPositive ? "text-success bg-success/10" : "text-danger bg-danger/10"
                            )}>
                                {isPositive ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
                                {Math.abs(trend)}%
                            </span>
                        )}
                        <span className="text-xs text-text-muted">vs last month</span>
                    </div>
                )}
            </div>

            {/* Chart Area */}
            {chartData && (
                <div className="absolute bottom-0 left-0 right-0 h-24 opacity-50 group-hover:opacity-100 transition-opacity duration-500">
                    <TrendChart data={chartData} color={chartColor} />
                </div>
            )}
        </div>
    );
};

export default StatsCard;
