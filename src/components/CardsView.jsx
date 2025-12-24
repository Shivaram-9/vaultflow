import { CreditCard } from 'lucide-react';

export default function CardsView({ cards }) {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      {cards.map(card => (
        <div
          key={card.id}
          className="p-8 rounded-3xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white"
        >
          <CreditCard size={40} />
          <p className="mt-6 text-2xl font-mono">•••• {card.last4}</p>
          <p className="mt-2">Balance: ${card.balance}</p>
          <p>Limit: ${card.limit}</p>
        </div>
      ))}
    </div>
  );
}
