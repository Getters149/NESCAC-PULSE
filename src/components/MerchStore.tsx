'use client';

import { useState } from 'react';

interface MerchItem {
  id: string;
  name: string;
  price: number;
  description: string;
  emoji: string;
  category: 'merch' | 'flairs' | 'badges' | 'perks';
}

const MERCH_ITEMS: MerchItem[] = [
  { id: 'm1', name: 'Retro Rivalry Hoodie', price: 500, description: 'Premium vintage-style school hoodie - Most Wanted', emoji: '🧥', category: 'merch' },
  { id: 'm2', name: 'Vintage Hockey Jersey', price: 550, description: 'Authentic 1990s-inspired design - Ultra rare', emoji: '🏒', category: 'merch' },
  { id: 'm3', name: 'Custom Chat Flair', price: 150, description: 'Lifetime school flair in chat', emoji: '✨', category: 'flairs' },
  { id: 'm4', name: 'VIP Rivalry Badge', price: 350, description: 'Verified NESCAC rivalry status - Display on profile', emoji: '🏆', category: 'badges' },
  { id: 'm5', name: 'Campus Dining Pass', price: 300, description: 'Full year 15% discount at NESCAC partner venues', emoji: '🍔', category: 'perks' },
  { id: 'm6', name: 'Neon Gear Bundle', price: 400, description: 'Exclusive bright athletic wear collection', emoji: '⚡', category: 'merch' },
  { id: 'm7', name: 'All-Star Rivalry Bundle', price: 650, description: 'Hoodie + Jersey + VIP Badge combo pack', emoji: '👑', category: 'merch' },
  { id: 'm8', name: 'Lifetime Premium Flair', price: 450, description: 'Animated school colors + exclusive emojis forever', emoji: '💎', category: 'badges' },
];

interface MerchStoreProps {
  userBucks: number;
  onPurchase: (item: MerchItem, remainingBucks: number) => void;
  ownedItems: string[];
}

export default function MerchStore({ userBucks, onPurchase, ownedItems }: MerchStoreProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'merch' | 'flairs' | 'badges' | 'perks'>('all');
  const [purchaseMessage, setPurchaseMessage] = useState('');

  const filteredItems = selectedCategory === 'all'
    ? MERCH_ITEMS
    : MERCH_ITEMS.filter(item => item.category === selectedCategory);

  const handlePurchase = (item: MerchItem) => {
    if (userBucks >= item.price) {
      onPurchase(item, userBucks - item.price);
      setPurchaseMessage(`Got ${item.emoji} ${item.name}!`);
      setTimeout(() => setPurchaseMessage(''), 2000);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-900 overflow-hidden">
      <div className="p-6 border-b border-slate-700">
        <h2 className="text-2xl font-black text-white mb-2">🛍️ Merch & Loot Store</h2>
        <div className="flex justify-between items-center mt-4">
          <p className="text-sm text-slate-400">Spend your NESCAC Bucks on exclusive gear</p>
          <div className="text-right">
            <p className="text-xs text-slate-400">Your Balance</p>
            <p className="text-2xl font-black text-blue-300">${userBucks}</p>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 mt-4 overflow-x-auto">
          {['all', 'merch', 'flairs', 'badges', 'perks'].map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat as any)}
              className={`px-3 py-1 rounded text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              {cat === 'all' ? '🎁 All' : cat === 'merch' ? '👕 Gear' : cat === 'flairs' ? '✨ Flairs' : cat === 'badges' ? '🏆 Badges' : '🎟️ Perks'}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredItems.map(item => {
            const isOwned = ownedItems.includes(item.id);
            const canAfford = userBucks >= item.price;

            return (
              <div
                key={item.id}
                className="bg-slate-800 border border-slate-700 rounded-lg p-4 hover:border-blue-700 transition-all"
              >
                <div className="flex justify-between items-start mb-3">
                  <span className="text-3xl">{item.emoji}</span>
                  <span className="text-blue-300 font-bold text-lg">${item.price}</span>
                </div>
                <h3 className="text-white font-bold mb-1">{item.name}</h3>
                <p className="text-slate-400 text-xs mb-3">{item.description}</p>

                <button
                  onClick={() => handlePurchase(item)}
                  disabled={!canAfford || isOwned}
                  className={`w-full px-4 py-2 rounded font-semibold text-sm transition-all ${
                    isOwned
                      ? 'bg-green-900/40 text-green-300 border border-green-800 cursor-default'
                      : canAfford
                      ? 'bg-gradient-to-r from-gold-500 to-yellow-500 text-black hover:shadow-lg'
                      : 'bg-slate-700 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  {isOwned ? '✓ Owned' : !canAfford ? 'Need more Bucks' : '🛒 Buy Now'}
                </button>
              </div>
            );
          })}
        </div>

        {purchaseMessage && (
          <div className="fixed bottom-6 right-6 bg-green-900/90 text-green-300 px-4 py-3 rounded-lg font-bold shadow-lg animate-pulse">
            {purchaseMessage}
          </div>
        )}
      </div>
    </div>
  );
}
