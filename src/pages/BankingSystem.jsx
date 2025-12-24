import { useState, useEffect } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import DashboardView from '../components/DashboardView';
import CardsView from '../components/CardsView';
import TransactionsView from '../components/TransactionsView';
import TransferModal from '../components/TransferModal';
import { cards } from '../data/cards';
import { initialTransactions } from '../data/transactions';

export default function BankingSystem() {
  const [isDark, setIsDark] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [balance, setBalance] = useState(15420.5);
  const [transactions, setTransactions] = useState(initialTransactions);
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [transferAmount, setTransferAmount] = useState('');
  const [recipient, setRecipient] = useState('');

  /* 🔥 APPLY THEME TO BODY (IMPORTANT) */
  useEffect(() => {
    document.body.className = isDark
      ? 'bg-gray-900 text-white'
      : 'bg-gray-100 text-gray-900';
  }, [isDark]);

  const handleTransfer = () => {
    const amount = parseFloat(transferAmount);
    if (!amount || amount > balance) return;

    setBalance(prev => prev - amount);
    setTransactions(prev => [
      {
        id: prev.length + 1,
        type: 'sent',
        amount,
        to: recipient,
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString(),
      },
      ...prev,
    ]);

    setShowTransferModal(false);
    setTransferAmount('');
    setRecipient('');
  };

  return (
    <div className="min-h-screen">
      <Header
        isDark={isDark}
        toggleTheme={() => setIsDark(prev => !prev)}
      />

      {/* MAIN LAYOUT */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-6 p-6">
        {/* SIDEBAR */}
        <div className="lg:col-span-1">
          <Sidebar
            isDark={isDark}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />
        </div>

        {/* CONTENT */}
        <div className="lg:col-span-4 space-y-6">
          {activeTab === 'dashboard' && (
            <DashboardView
              isDark={isDark}
              balance={balance}
              transactions={transactions}
              setShowTransferModal={setShowTransferModal}
            />
          )}

          {activeTab === 'cards' && <CardsView cards={cards} />}

          {activeTab === 'transactions' && (
            <TransactionsView
              transactions={transactions}
              isDark={isDark}
            />
          )}
        </div>
      </div>

      {/* TRANSFER MODAL */}
      {showTransferModal && (
        <TransferModal
          isDark={isDark}
          recipient={recipient}
          setRecipient={setRecipient}
          transferAmount={transferAmount}
          setTransferAmount={setTransferAmount}
          handleTransfer={handleTransfer}
          setShowTransferModal={setShowTransferModal}
        />
      )}
    </div>
  );
}
