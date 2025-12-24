import { Moon, Sun, Wallet, Bell, Settings } from 'lucide-react';

export default function Header({ isDark, toggleTheme }) {
  return (
    <header
      className={`sticky top-0 z-50 w-full backdrop-blur-md border-b ${
        isDark
          ? 'bg-gray-800/80 border-gray-700 text-white'
          : 'bg-white/80 border-gray-200 text-gray-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-purple-600 to-blue-600 p-2 rounded-xl">
            <Wallet size={28} className="text-white" />
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            SecureBank
          </span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <Bell size={20} className="cursor-pointer" />
          <Settings size={20} className="cursor-pointer" />
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-full transition ${
              isDark
                ? 'bg-gray-700 text-yellow-300'
                : 'bg-gray-200 text-gray-700'
            }`}
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
