import { useState, useEffect } from 'react';
import WagerAndRedeem from './WagerAndRedeem';
import SportsHub from './SportsHub';

interface RightSidebarProps {
  userBucks: number;
  onBuyItem: (itemName: string, cost: number) => void;
  onPlayTrivia: (answer: string, questionId: string) => Promise<any>;
  onPlaceWager?: (gameId: string, prediction: string, amount: number) => Promise<any>;
  onRedeemItem?: (itemId: string, cost: number) => void;
  ownedItems: string[];
  activeWagers?: any[];
  dailyStreak?: number;
}

interface ShopItem {
  id: string;
  name: string;
  cost: number;
  emoji: string;
  description: string;
}

export default function RightSidebar({
  userBucks,
  onBuyItem,
  onPlayTrivia,
  onPlaceWager,
  onRedeemItem,
  ownedItems,
  activeWagers = [],
  dailyStreak = 1,
}: RightSidebarProps) {
  const [activeTab, setActiveTab] = useState<'daily' | 'learn' | 'wager'>('daily');
  const [triviaQuestion, setTriviaQuestion] = useState('Loading today\'s question...');
  const [triviaOptions, setTriviaOptions] = useState<string[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [triviaResult, setTriviaResult] = useState<{ correct: boolean; message: string } | null>(null);
  const [questionId, setQuestionId] = useState<string>('');
  const [triviaSource, setTriviaSource] = useState<string>('');
  const [practiceQuestion, setPracticeQuestion] = useState<string>('');
  const [practiceQuestionId, setPracticeQuestionId] = useState<string>('');
  const [practiceOptions, setPracticeOptions] = useState<string[]>([]);
  const [practiceAnswer, setPracticeAnswer] = useState<string | null>(null);
  const [practiceResult, setPracticeResult] = useState<{ correct: boolean; message: string; reward?: number; explanation?: string; correctAnswer?: string } | null>(null);

  useEffect(() => {
    const fetchDailyQuestion = async () => {
      try {
        const response = await fetch('/api/trivia');
        const data = await response.json();
        setTriviaQuestion(data.question);
        setTriviaOptions(data.options);
        setQuestionId(data.questionId);
        setTriviaSource(data.source);
      } catch (error) {
        console.error('Error fetching trivia question:', error);
        setTriviaQuestion('Failed to load today\'s question. Try again later.');
      }
    };
    fetchDailyQuestion();
  }, []);

  const shopItems: ShopItem[] = [
    { id: '1', name: 'Gold Badge', cost: 50, emoji: '🏆', description: 'Prestige badge' },
    { id: '2', name: 'Rivalry Emoji', cost: 25, emoji: '⚡', description: 'Rivalry symbol' },
    { id: '3', name: 'VIP Chat', cost: 100, emoji: '💎', description: 'Blue VIP tag' },
    { id: '4', name: 'Merch Jersey', cost: 75, emoji: '👕', description: 'Digital jersey' },
    { id: '5', name: 'Trophy Frame', cost: 60, emoji: '🎯', description: 'Victory marker' },
  ];

  const handleTriviaSubmit = async () => {
    if (!selectedAnswer) return;
    try {
      const result = await onPlayTrivia(selectedAnswer, questionId);
      if (result) {
        setTriviaResult(result);
        setTimeout(() => {
          setSelectedAnswer(null);
        }, 3000);
      }
    } catch (error) {
      console.error('Trivia error:', error);
    }
  };

  return (
    <div className="w-72 bg-gradient-to-b from-[#1a0f3a] via-[#0f1a2e] to-[#1a1f27] border-l-4 border-cyan-500 flex flex-col overflow-y-auto shadow-2xl">
      {/* Sponsor Vault */}
      <div className="p-4 border-b border-gray-700">
        <div className="bg-gradient-to-br from-green-700 via-blue-700 to-indigo-800 p-5 rounded-lg text-center border-2 border-nescac-gold">
          <p className="text-xs font-bold text-white mb-1 tracking-wider">🏆 SPONSOR VAULT</p>
          <p className="text-3xl font-black text-nescac-gold mb-2">$15.00 USDC</p>
          <p className="text-xs text-white font-semibold mb-1">End-of-Season Rivalry Prize Pool</p>
          <p className="text-xs text-gray-200">(On-Chain Base Verified)</p>
          <p className="text-xs text-gray-300 mt-2 italic">Read-Only Balance</p>
        </div>
      </div>

      {/* NESCAC Bucks */}
      <div className="p-4 border-b border-gray-700 bg-nescac-blue">
        <div className="text-center">
          <p className="text-sm font-semibold text-white mb-1">Your NESCAC Bucks</p>
          <p className="text-4xl font-black text-nescac-gold">{userBucks}</p>
          <p className="text-xs text-gray-300 mt-2">Earn in Trivia • Spend in Shop</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b-4 border-nescac-gold bg-gradient-to-r from-orange-900/20 to-blue-900/20">
        <button
          onClick={() => setActiveTab('daily')}
          className={`flex-1 p-3 font-bold text-sm transition-all border-b-4 ${
            activeTab === 'daily'
              ? 'bg-gradient-to-b from-orange-700 to-orange-900 border-nescac-gold text-white shadow-lg'
              : 'bg-gray-900/50 text-gray-300 hover:bg-gray-800 border-transparent hover:text-nescac-gold'
          }`}
        >
          🎯 Daily
        </button>
        <button
          onClick={() => setActiveTab('learn')}
          className={`flex-1 p-3 font-bold text-sm transition-all border-b-4 ${
            activeTab === 'learn'
              ? 'bg-gradient-to-b from-blue-700 to-blue-900 border-cyan-500 text-cyan-300 shadow-lg'
              : 'bg-gray-900/50 text-gray-300 hover:bg-gray-800 border-transparent hover:text-cyan-400'
          }`}
        >
          📚 Learn
        </button>
        <button
          onClick={() => setActiveTab('wager')}
          className={`flex-1 p-3 font-bold text-sm transition-all border-b-4 ${
            activeTab === 'wager'
              ? 'bg-gradient-to-b from-purple-700 to-purple-900 border-pink-500 text-pink-300 shadow-lg'
              : 'bg-gray-900/50 text-gray-300 hover:bg-gray-800 border-transparent hover:text-pink-400'
          }`}
        >
          🎰 Wager
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'daily' ? (
          <div className="space-y-4">
            <div className="bg-[#0f1419] p-4 rounded-lg border-2 border-blue-600">
              <div className="mb-3 pb-2 border-b border-blue-700">
                <div className="flex justify-between items-center mb-1">
                  <p className="text-xs font-bold text-blue-300">📅 QUESTION OF THE DAY</p>
                  {dailyStreak > 1 && <span className="text-xs font-bold text-orange-400">🔥 {dailyStreak}x Streak</span>}
                </div>
                {triviaSource && <p className="text-xs text-gray-400 mt-1">📚 {triviaSource}</p>}
                {dailyStreak > 1 && <p className="text-xs text-nescac-gold mt-1">Reward: +{50 + (dailyStreak - 1) * 10} Bucks</p>}
              </div>
              <p className="text-sm font-bold text-white mb-4">{triviaQuestion}</p>
              <div className="space-y-2">
                {triviaOptions.map((option) => (
                  <button
                    key={option}
                    onClick={() => setSelectedAnswer(option)}
                    className={`w-full p-3 rounded text-sm font-semibold transition-all border-2 ${
                      selectedAnswer === option
                        ? 'bg-nescac-orange border-nescac-gold text-black'
                        : 'bg-gray-700 border-gray-700 text-white hover:bg-gray-600'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
              {triviaResult && (
                <div
                  className={`mt-3 p-3 rounded text-sm font-bold text-center transition-all ${
                    triviaResult.correct
                      ? 'bg-green-900 text-green-100 border-2 border-green-600'
                      : 'bg-red-900 text-red-100 border-2 border-red-600'
                  }`}
                >
                  {triviaResult.message}
                </div>
              )}
              <button
                onClick={handleTriviaSubmit}
                disabled={!selectedAnswer}
                className="w-full mt-3 bg-blue-700 text-white px-4 py-3 rounded font-bold text-sm hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Submit Answer
              </button>
            </div>

            {/* Sports Hub */}
            <SportsHub />
          </div>
        ) : activeTab === 'learn' ? (
          <div className="space-y-3 max-h-[calc(100vh-300px)] overflow-y-auto">
            <div className="bg-gradient-to-r from-blue-900 to-purple-900 p-3 rounded-lg border border-blue-600 sticky top-0 z-10">
              <p className="text-xs font-bold text-blue-200 mb-1">📚 PRACTICE TRIVIA (+5 Bucks Each)</p>
              <p className="text-xs text-gray-300">Learn unlimited NESCAC facts!</p>
            </div>

            {!practiceQuestion ? (
              <button
                onClick={async () => {
                  try {
                    const response = await fetch('/api/practice-trivia');
                    if (!response.ok) throw new Error('Failed to fetch');
                    const data = await response.json();
                    setPracticeQuestion(data.question);
                    setPracticeQuestionId(data.questionId);
                    setPracticeOptions(data.options);
                    setPracticeAnswer(null);
                    setPracticeResult(null);
                  } catch (error) {
                    console.error('Error loading practice question:', error);
                  }
                }}
                className="w-full bg-blue-700 hover:bg-blue-600 text-white px-4 py-3 rounded font-bold text-sm transition-colors"
              >
                Get Practice Question
              </button>
            ) : (
              <div className="bg-[#0f1419] p-4 rounded-lg border-2 border-blue-600 space-y-3">
                <p className="text-sm font-bold text-white">{practiceQuestion}</p>
                <div className="space-y-2">
                  {practiceOptions.map(option => (
                    <button
                      key={option}
                      onClick={() => setPracticeAnswer(option)}
                      className={`w-full p-3 rounded text-sm font-semibold transition-all border-2 ${
                        practiceAnswer === option
                          ? 'bg-nescac-orange border-nescac-gold text-black'
                          : 'bg-gray-700 border-gray-700 text-white hover:bg-gray-600'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
                {practiceResult && (
                  <div className={`p-3 rounded text-sm font-bold text-center whitespace-pre-wrap ${
                    practiceResult.correct
                      ? 'bg-green-900 text-green-200 border border-green-700'
                      : 'bg-red-900 text-red-200 border border-red-700'
                  }`}>
                    <div>{practiceResult.message}</div>
                    {practiceResult.explanation && !practiceResult.correct && (
                      <div className="text-xs text-gray-200 mt-2 font-normal">{practiceResult.explanation}</div>
                    )}
                  </div>
                )}
                <button
                  onClick={async () => {
                    if (!practiceAnswer || !practiceQuestionId) return;
                    try {
                      const response = await fetch('/api/practice-trivia', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ answer: practiceAnswer, questionId: practiceQuestionId }),
                      });
                      const data = await response.json();
                      setPracticeResult(data);
                      if (data.correct) {
                        // Award bucks through parent callback
                      }
                      setTimeout(() => {
                        setPracticeQuestion('');
                        setPracticeQuestionId('');
                        setPracticeAnswer(null);
                        setPracticeResult(null);
                      }, 3000);
                    } catch (error) {
                      console.error('Error submitting practice answer:', error);
                      setPracticeResult({ correct: false, message: '❌ Error submitting answer' });
                    }
                  }}
                  disabled={!practiceAnswer}
                  className="w-full bg-blue-700 text-white px-4 py-3 rounded font-bold text-sm hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                Submit
              </button>
              </div>
            )}

            {/* Sports Info Below Trivia */}
            <div className="border-t border-gray-700 pt-4">
              <SportsHub />
            </div>
          </div>
        ) : activeTab === 'wager' ? (
          <WagerAndRedeem
            userBucks={userBucks}
            onPlaceWager={onPlaceWager || (async () => ({}))}
            onRedeemItem={onRedeemItem || (() => {})}
            activeWagers={activeWagers}
          />
        ) : (
          <div className="space-y-3">
            {shopItems.map((item) => (
              <div
                key={item.id}
                className="bg-[#0f1419] p-3 rounded-lg border-2 border-gray-700 hover:border-nescac-orange transition-all"
              >
                <div className="flex items-start gap-2 mb-2">
                  <span className="text-2xl">{item.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm text-white">{item.name}</p>
                    <p className="text-xs text-gray-400">{item.description}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-nescac-gold font-bold text-sm">{item.cost}💰</span>
                  <button
                    onClick={() => onBuyItem(item.name, item.cost)}
                    disabled={userBucks < item.cost}
                    className={`px-3 py-2 rounded font-bold text-xs transition-all ${
                      userBucks >= item.cost
                        ? 'bg-nescac-orange text-black hover:bg-yellow-400'
                        : 'bg-gray-700 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    {ownedItems.includes(item.name) ? '✓ Owned' : 'Buy'}
                  </button>
                </div>
              </div>
            ))}

            {/* Live Scores & Wire */}
            <div className="bg-[#0f1419] p-3 rounded-lg border border-gray-700 mt-4 pt-4 border-t-2">
              <p className="text-xs font-bold text-nescac-gold mb-2">📊 LIVE SCORES & WIRE</p>
              <div className="space-y-2 text-xs">
                <div className="bg-gray-800 p-2 rounded flex justify-between items-center">
                  <span className="font-semibold">Amherst 24</span>
                  <span className="text-gray-400">vs</span>
                  <span className="font-semibold">Williams 21</span>
                </div>
                <div className="bg-gray-800 p-2 rounded flex justify-between items-center">
                  <span className="font-semibold">Bowdoin 17</span>
                  <span className="text-gray-400">vs</span>
                  <span className="font-semibold">Colby 14</span>
                </div>
                <div className="bg-green-900 p-2 rounded text-green-100 font-semibold">
                  🔄 Transfer: G. Chen to Tufts
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-700 text-xs text-gray-400 text-center">
        <p>Earn Bucks • Unlock Merch</p>
      </div>
    </div>
  );
}
