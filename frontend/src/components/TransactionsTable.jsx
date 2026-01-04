import React from 'react';

const TransactionsTable = ({ transactions }) => {
    if (!transactions || transactions.length === 0) {
        return <p className="text-gray-400 italic">No transactions found.</p>;
    }

    return (
        <div className="overflow-hidden glass-panel rounded-xl shadow-lg">
            <table className="min-w-full divide-y divide-gray-700/50">
                <thead className="bg-gray-800/50">
                    <tr>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Date</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Merchant</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Category</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Amount</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">Status</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-700/50">
                    {transactions.map((txn, index) => (
                        <tr key={index} className="hover:bg-white/5 transition-colors duration-150">
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{txn.date}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">{txn.merchant}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                                <span className="px-2 py-1 text-xs rounded-md bg-blue-500/10 text-blue-300 border border-blue-500/20">
                                    {txn.category}
                                </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-200">${txn.amount}</td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full border ${txn.status === 'Approved'
                                        ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.1)]'
                                        : 'bg-red-500/10 text-red-300 border-red-500/20 shadow-[0_0_10px_rgba(239,68,68,0.1)]'
                                    }`}>
                                    {txn.status}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default TransactionsTable;
