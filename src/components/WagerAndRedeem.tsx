import { useState, useEffect } from 'react';

interface Game {
  id: string;
  matchup: string;
  teams: { home: string; away: string };
  odds: { home: number; away: number };
  status: 'live' | 'upcoming' | 'finished';
}

interface Wager {
  id: string;
  prediction: string;
  amount: number;
  potentialWinnings: number;
  gameId: string;
}

interface RedeemItem {
  id: string;
  name: string;
  cost: number;
  emoji: string;
  category: string;
  description: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

interface WagerAndRedeemProps {
  userBucks: number;
  onPlaceWager: (gameId: string, prediction: string, amount: number) => Promise<any>;
  onRedeemItem: (itemId: string, cost: number) => void;
  activeWagers: Wager[];
}

export default function WagerAndRedeem({
  userBucks,
  onPlaceWager,
  onRedeemItem,
  activeWagers,
}: WagerAndRedeemProps) {
  const [activeTab, setActiveTab] = useState<'wager' | 'redeem'>('wager');
  const [games, setGames] = useState<Game[]>([]);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [wagerAmount, setWagerAmount] = useState(10);
  const [wagerResult, setWagerResult] = useState<string | null>(null);

  useEffect(() => {
    const fetchGames = async () => {
      try {
        const response = await fetch('/api/wagers');
        const data = await response.json();
        setGames(data.games);
        if (data.games.length > 0) {
          setSelectedGame(data.games[0]);
        }
      } catch (error) {
        console.error('Error fetching games:', error);
      }
    };
    fetchGames();
  }, []);

  const handleWager = async (prediction: string) => {
    if (!selectedGame || wagerAmount <= 0 || wagerAmount > userBucks) {
      setWagerResult('❌ Invalid wager amount');
      return;
    }

    try {
      const result = await onPlaceWager(selectedGame.id, prediction, wagerAmount);
      setWagerResult(result.message);
      setWagerAmount(10);
      setTimeout(() => setWagerResult(null), 3000);
    } catch (error) {
      setWagerResult('❌ Error placing wager');
    }
  };

  const redeemItems: RedeemItem[] = [
    {
      id: 'r1',
      name: 'NESCAC Jersey',
      cost: 100,
      emoji: '👕',
      category: 'Merch',
      description: 'Official NESCAC hoodie',
      rarity: 'common',
    },
    {
      id: 'r2',
      name: 'Rivalry Hat',
      cost: 75,
      emoji: '🧢',
      category: 'Merch',
      description: 'Team hat + merch',
      rarity: 'common',
    },
    {
      id: 'r3',
      name: 'VIP Stadium Pass',
      cost: 250,
      emoji: '🎟️',
      category: 'Experience',
      description: 'Free NESCAC game entry',
      rarity: 'rare',
    },
    {
      id: 'r4',
      name: '🏈 Signed Football',
      cost: 500,
      emoji: '🏈',
      category: 'Collectible',
      description: 'Signed by NESCAC legend',
      rarity: 'epic',
    },
    {
      id: 'r5',
      name: '🚌 Peter Pan Bus Ticket',
      cost: 1500,
      emoji: '🚌',
      category: 'Premium',
      description: 'Free round-trip bus ticket anywhere',
      rarity: 'legendary',
    },
    {
      id: 'r6',
      name: '🎓 NESCAC Championship Ring',
      cost: 2000,
      emoji: '💍',
      category: 'Premium',
      description: 'Replica championship ring',
      rarity: 'legendary',
    },
  ];

  const rarityColors = {
    common: 'bg-gray-700 border-gray-500',
    rare: 'bg-blue-900 border-blue-500',
    epic: 'bg-purple-900 border-purple-500',
    legendary: 'bg-yellow-900 border-yellow-500',
  };

  const rarityText = {
    common: 'text-gray-200',
    rare: 'text-blue-200',
    epic: 'text-purple-200',
    legendary: 'text-yellow-200',
  };

  return (
    <div className="space-y-4">
      {/* Tabs */}
      <div className="flex gap-2 border-b-2 border-gray-700 pb-2">
        <button
          onClick={() => setActiveTab('wager')}
          className={`px-4 py-2 font-bold text-sm transition-all rounded-t ${
            activeTab === 'wager'
              ? 'bg-nescac-orange text-black'
              : 'bg-gray-800 text-white hover:bg-gray-700'
          }`}
        >
          🎰 Wager
        </button>
        <button
          onClick={() => setActiveTab('redeem')}
          className={`px-4 py-2 font-bold text-sm transition-all rounded-t ${
            activeTab === 'redeem'
              ? 'bg-nescac-orange text-black'
              : 'bg-gray-800 text-white hover:bg-gray-700'
          }`}
        >
          🎁 Redeem
        </button>
      </div>

      {activeTab === 'wager' ? (
        <div className="space-y-3">
          {/* Active Wagers */}
          {activeWagers.length > 0 && (
            <div className="bg-green-900/30 border border-green-700 p-3 rounded-lg">
              <p className="text-xs font-bold text-green-300 mb-2">📊 ACTIVE WAGERS</p>
              {activeWagers.slice(0, 3).map(w => (
                <div key={w.id} className="text-xs text-green-200 py-1">
                  {w.prediction} @ x{(w.potentialWinnings / w.amount).toFixed(1)} = +{w.potentialWinnings}
                </div>
              ))}
            </div>
          )}

          {/* Game Selection */}
          <div className="bg-[#0f1419] p-3 rounded-lg border border-gray-700">
            <p className="text-xs font-bold text-gray-300 mb-2">SELECT GAME</p>
            <div className="space-y-2">
              {games.filter(g => g.status !== 'finished').map(game => (
                <button
                  key={game.id}
                  onClick={() => setSelectedGame(game)}
                  className={`w-full text-left p-2 rounded text-xs font-semibold transition-all border ${
                    selectedGame?.id === game.id
                      ? 'bg-nescac-orange border-nescac-gold text-black'
                      : 'bg-gray-800 border-gray-700 hover:bg-gray-700 text-white'
                  }`}
                >
                  <div className="flex justify-between">
                    <span>{game.matchup}</span>
                    <span>{game.status === 'live' ? '🔴 LIVE' : '📅 UPCOMING'}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Wager Slip */}
          {selectedGame && (
            <div className="bg-[#0f1419] p-3 rounded-lg border-2 border-green-700">
              <p className="text-xs font-bold text-green-300 mb-3">🎯 PLACE WAGER</p>

              {/* Odds */}
              <div className="grid grid-cols-2 gap-2 mb-3">
                <button
                  onClick={() => handleWager(selectedGame.teams.home)}
                  className="p-2 bg-blue-900 hover:bg-blue-800 rounded border border-blue-600 text-xs font-bold text-white transition-colors"
                >
                  <div>{selectedGame.teams.home}</div>
                  <div className="text-green-300">{selectedGame.odds.home}x</div>
                </button>
                <button
                  onClick={() => handleWager(selectedGame.teams.away)}
                  className="p-2 bg-purple-900 hover:bg-purple-800 rounded border border-purple-600 text-xs font-bold text-white transition-colors"
                >
                  <div>{selectedGame.teams.away}</div>
                  <div className="text-green-300">{selectedGame.odds.away}x</div>
                </button>
              </div>

              {/* Amount */}
              <div className="mb-2">
                <label className="text-xs text-gray-300 mb-1 block">Wager Amount</label>
                <div className="flex gap-1">
                  <input
                    type="number"
                    min="1"
                    max={userBucks}
                    value={wagerAmount}
                    onChange={(e) => setWagerAmount(Math.max(1, parseInt(e.target.value) || 10))}
                    className="flex-1 bg-gray-700 text-white px-2 py-1 rounded text-xs font-semibold"
                  />
                  <span className="text-xs text-nescac-gold font-bold pt-1">💰</span>
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  Potential: +{Math.floor(wagerAmount * selectedGame.odds.home)}
                </p>
              </div>

              {wagerResult && (
                <div className="p-2 rounded text-xs font-semibold mb-2 bg-green-900 text-green-200">
                  {wagerResult}
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          <p className="text-xs text-gray-300 mb-2">🎁 REDEEM YOUR NESCAC BUCKS</p>
          {redeemItems.map(item => (
            <div
              key={item.id}
              className={`${rarityColors[item.rarity]} p-3 rounded-lg border-2 transition-all hover:shadow-lg`}
            >
              <div className="flex justify-between items-start mb-2">
                <div className="flex gap-2 items-start flex-1">
                  <span className="text-xl">{item.emoji}</span>
                  <div className="min-w-0">
                    <p className={`text-xs font-bold ${rarityText[item.rarity]}`}>{item.name}</p>
                    <p className="text-xs text-gray-300">{item.description}</p>
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-nescac-gold">{item.cost}💰</span>
                <button
                  onClick={() => onRedeemItem(item.id, item.cost)}
                  disabled={userBucks < item.cost}
                  className={`px-3 py-1 rounded font-bold text-xs transition-all ${
                    userBucks >= item.cost
                      ? 'bg-nescac-orange text-black hover:bg-yellow-400'
                      : 'bg-gray-700 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  Redeem
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
