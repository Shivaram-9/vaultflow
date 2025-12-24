import { Home, CreditCard, History, LogOut } from 'lucide-react';

export default function Sidebar({ isDark, activeTab, setActiveTab }) {
  const menu = [
    { id: 'dashboard', icon: Home, label: 'Dashboard' },
    { id: 'cards', icon: CreditCard, label: 'Cards' },
    { id: 'transactions', icon: History, label: 'Transactions' }
  ];

  return (
    <div className={`p-6 rounded-3xl shadow-xl ${
      isDark ? 'bg-gray-800' : 'bg-white'
    }`}>
      {menu.map(item => (
        <button
          key={item.id}
          onClick={() => setActiveTab(item.id)}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl ${
            activeTab === item.id
              ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
              : isDark ? 'text-gray-400' : 'text-gray-600'
          }`}
        >
          <item.icon size={20} />
          {item.label}
        </button>
      ))}

      <button className="w-full mt-4 flex items-center gap-3 px-4 py-3 rounded-xl text-red-500">
        <LogOut size={20} /> Logout
      </button>
    </div>
  );
}
