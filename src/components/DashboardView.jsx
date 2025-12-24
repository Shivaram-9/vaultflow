import { Wallet, Send, TrendingUp, ArrowUpRight, ArrowDownLeft } from 'lucide-react';

export default function DashboardView({ isDark, balance, transactions, setShowTransferModal }) {
  return (
    <div className="space-y-6">
      <div className="p-8 rounded-3xl bg-gradient-to-br from-purple-600 to-blue-600 text-white">
        <h2 className="text-4xl font-bold">
          ${balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </h2>
        <button
          onClick={() => setShowTransferModal(true)}
          className="mt-4 bg-white/20 px-6 py-3 rounded-xl"
        >
          Send Money
        </button>
      </div>

      <div className={`p-6 rounded-3xl shadow-xl ${
        isDark ? 'bg-gray-800' : 'bg-white'
      }`}>
        <h3 className="text-xl font-bold mb-4">Recent Transactions</h3>
        {transactions.slice(0, 5).map(tx => (
          <div key={tx.id} className="flex justify-between items-center mb-3">
            <div className="flex gap-3">
              {tx.type === 'received' ? <ArrowDownLeft /> : <ArrowUpRight />}
              <span>{tx.from || tx.to}</span>
            </div>
            <span className={tx.type === 'received' ? 'text-green-500' : 'text-red-500'}>
              ${tx.amount.toFixed(2)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
