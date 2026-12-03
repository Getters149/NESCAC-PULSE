'use client';

import { useState } from 'react';

const SCHOOLS = ['Amherst', 'Williams', 'Middlebury', 'Tufts', 'Bowdoin', 'Bates', 'Colby', 'Wesleyan', 'Hamilton', 'Trinity', 'Conn College'];

interface TournamentBracketsProps {
  onSubmit: (bracket: any) => void;
  submitted: boolean;
}

export default function TournamentBrackets({ onSubmit, submitted }: TournamentBracketsProps) {
  const [sport, setSport] = useState('basketball');
  const [quarterfinals, setQuarterfinals] = useState<Record<string, string>>({});
  const [semifinals, setSemifinals] = useState<Record<string, string>>({});
  const [champion, setChampion] = useState('');

  const handleQuarterfinalPick = (slot: string, school: string) => {
    setQuarterfinals({ ...quarterfinals, [slot]: school });
  };

  const handleSemifinalPick = (slot: string, school: string) => {
    setSemifinals({ ...semifinals, [slot]: school });
  };

  const handleSubmit = () => {
    const bracketData = {
      sport,
      quarterfinals,
      semifinals,
      champion,
      timestamp: Date.now(),
    };
    onSubmit(bracketData);
  };

  const quarterfinalistCount = Object.keys(quarterfinals).length;
  const semifinalistCount = Object.keys(semifinals).length;
  const isComplete = quarterfinalistCount === 4 && semifinalistCount === 2 && champion;

  return (
    <div className="flex-1 flex flex-col bg-slate-900 overflow-hidden">
      <div className="p-6 border-b border-slate-700">
        <h2 className="text-2xl font-black text-white mb-2">🏆 Tournament Brackets</h2>
        <p className="text-sm text-slate-400">Pick your NESCAC champions and earn +30 NESCAC Bucks</p>

        <div className="flex gap-4 mt-4">
          {['basketball', 'hockey'].map(s => (
            <button
              key={s}
              onClick={() => setSport(s)}
              className={`px-4 py-2 rounded font-semibold text-sm transition-all ${
                sport === s
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              {s === 'basketball' ? '🏀' : '🏒'} {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {/* Quarterfinals */}
        <div>
          <h3 className="text-lg font-bold text-blue-300 mb-4">Quarterfinals</h3>
          <div className="grid grid-cols-2 gap-3">
            {['QF1', 'QF2', 'QF3', 'QF4'].map(slot => (
              <select
                key={slot}
                value={quarterfinals[slot] || ''}
                onChange={(e) => handleQuarterfinalPick(slot, e.target.value)}
                className="bg-slate-800 border border-slate-700 text-white px-3 py-2 rounded font-medium text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select team...</option>
                {SCHOOLS.map(school => (
                  <option key={school} value={school}>{school}</option>
                ))}
              </select>
            ))}
          </div>
        </div>

        {/* Semifinals */}
        {quarterfinalistCount >= 2 && (
          <div>
            <h3 className="text-lg font-bold text-purple-300 mb-4">Semifinals</h3>
            <div className="grid grid-cols-2 gap-3">
              {['SF1', 'SF2'].map(slot => (
                <select
                  key={slot}
                  value={semifinals[slot] || ''}
                  onChange={(e) => handleSemifinalPick(slot, e.target.value)}
                  className="bg-slate-800 border border-slate-700 text-white px-3 py-2 rounded font-medium text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option value="">Select team...</option>
                  {SCHOOLS.map(school => (
                    <option key={school} value={school}>{school}</option>
                  ))}
                </select>
              ))}
            </div>
          </div>
        )}

        {/* Championship */}
        {semifinalistCount >= 2 && (
          <div>
            <h3 className="text-lg font-bold text-yellow-300 mb-4">Championship</h3>
            <select
              value={champion}
              onChange={(e) => setChampion(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 text-white px-3 py-2 rounded font-medium text-sm focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
            >
              <option value="">Select champion...</option>
              {SCHOOLS.map(school => (
                <option key={school} value={school}>{school}</option>
              ))}
            </select>
          </div>
        )}

        {/* Submit Button */}
        {isComplete && !submitted && (
          <button
            onClick={handleSubmit}
            className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-3 rounded-lg font-bold text-lg hover:shadow-lg transition-all"
          >
            ✓ Submit Bracket • +100 NESCAC Bucks
          </button>
        )}

        {submitted && (
          <div className="bg-green-900/20 border border-green-800 rounded-lg p-4 text-center">
            <p className="text-green-300 font-bold">✓ Bracket Submitted!</p>
            <p className="text-green-400 text-sm mt-1">+100 NESCAC Bucks earned</p>
          </div>
        )}
      </div>
    </div>
  );
}
