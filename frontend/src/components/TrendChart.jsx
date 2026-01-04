import React from 'react';
import { AreaChart, Area, ResponsiveContainer, Tooltip, XAxis } from 'recharts';

const TrendChart = ({ data, color = "#2563EB" }) => {
    if (!data || data.length === 0) return null;

    return (
        <div className="h-full w-full">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                    <defs>
                        <linearGradient id={`gradient-${color}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                            <stop offset="95%" stopColor={color} stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <Tooltip
                        contentStyle={{ backgroundColor: '#151A23', borderColor: '#374151', color: '#F9FAFB', borderRadius: '8px' }}
                        itemStyle={{ color: '#F9FAFB' }}
                        cursor={{ stroke: 'rgba(255,255,255,0.1)' }}
                    />
                    <XAxis dataKey="date" hide={true} />
                    <Area
                        type="monotone"
                        dataKey="amount"
                        stroke={color}
                        strokeWidth={3}
                        fillOpacity={1}
                        fill={`url(#gradient-${color})`}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export default TrendChart;
