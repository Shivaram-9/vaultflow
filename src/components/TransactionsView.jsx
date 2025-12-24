export default function TransactionsView({ transactions, isDark }) {
  return (
    <div className={`p-6 rounded-3xl ${
      isDark ? 'bg-gray-800' : 'bg-white'
    }`}>
      <h2 className="text-2xl font-bold mb-6">All Transactions</h2>
      {transactions.map(tx => (
        <div key={tx.id} className="flex justify-between mb-3">
          <span>{tx.from || tx.to}</span>
          <span>${tx.amount.toFixed(2)}</span>
        </div>
      ))}
    </div>
  );
}
