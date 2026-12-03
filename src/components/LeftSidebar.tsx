import { useState, useEffect } from 'react';

interface LeftSidebarProps {
  schools: string[];
  selectedSchool: string | null;
  onSelectSchool: (school: string) => void;
  username: string;
  onUsernameChange: (username: string) => void;
  gameThreads: string[];
  selectedThread: string;
  onSelectThread: (thread: string) => void;
  commentCount?: number;
  onNavigateToSubreddit?: (school: string | 'all') => void;
  onOpenProfile?: () => void;
  userProfileComplete?: boolean;
}

export default function LeftSidebar({
  schools,
  selectedSchool,
  onSelectSchool,
  username,
  onUsernameChange,
  gameThreads,
  selectedThread,
  onSelectThread,
  commentCount = 0,
  onNavigateToSubreddit,
  onOpenProfile,
  userProfileComplete = false,
}: LeftSidebarProps) {
  const [showUsernameModal, setShowUsernameModal] = useState(false);
  const [tempUsername, setTempUsername] = useState(username);
  const [threadActivity, setThreadActivity] = useState<Record<string, { lastActive: number; isActive: boolean }>>(
    gameThreads.reduce((acc, thread) => ({
      ...acc,
      [thread]: { lastActive: Date.now(), isActive: false }
    }), {})
  );

  // Update thread activity when comment count changes
  useEffect(() => {
    if (commentCount > 0) {
      setThreadActivity(prev => ({
        ...prev,
        [selectedThread]: { lastActive: Date.now(), isActive: true }
      }));
      const timer = setTimeout(() => {
        setThreadActivity(prev => ({
          ...prev,
          [selectedThread]: { ...prev[selectedThread], isActive: false }
        }));
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [commentCount, selectedThread]);

  const schoolData: Record<string, { mascot: string; emoji: string; color: string; displayName: string }> = {
    Amherst: { mascot: 'Mammoths', emoji: '🦣', color: 'bg-purple-900', displayName: 'Amherst Mammoths' },
    Williams: { mascot: 'Ephs', emoji: '🐄', color: 'bg-blue-900', displayName: 'Williams Ephs' },
    Middlebury: { mascot: 'Panthers', emoji: '🐆', color: 'bg-blue-800', displayName: 'Middlebury Panthers' },
    Tufts: { mascot: 'Jumbos', emoji: '🐘', color: 'bg-yellow-900', displayName: 'Tufts Jumbos' },
    Bowdoin: { mascot: 'Polar Bears', emoji: '🐻‍❄️', color: 'bg-cyan-900', displayName: 'Bowdoin Polar Bears' },
    Bates: { mascot: 'Bobcats', emoji: '🐱', color: 'bg-red-900', displayName: 'Bates Bobcats' },
    Colby: { mascot: 'Mules', emoji: '🫏', color: 'bg-blue-700', displayName: 'Colby Mules' },
    Wesleyan: { mascot: 'Cardinals', emoji: '🔴', color: 'bg-red-800', displayName: 'Wesleyan Cardinals' },
    Hamilton: { mascot: 'Continentals', emoji: '🗽', color: 'bg-orange-900', displayName: 'Hamilton Continentals' },
    Trinity: { mascot: 'Bantams', emoji: '🐔', color: 'bg-blue-950', displayName: 'Trinity Bantams' },
    'Conn College': { mascot: 'Camels', emoji: '🐫', color: 'bg-amber-900', displayName: 'Conn College Camels' }
  };

  const handleSetUsername = () => {
    if (tempUsername.trim()) {
      onUsernameChange(tempUsername);
      setShowUsernameModal(false);
    }
  };

  return (
    <div className="w-64 bg-slate-800 border-r border-slate-700 flex flex-col overflow-y-auto">
      {/* Profile Section */}
      <div className="p-4 border-b border-slate-700">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Your Profile</h3>
        {userProfileComplete ? (
          <div className="bg-green-900/20 p-3 rounded-lg border border-green-800 text-center">
            <p className="text-sm font-bold text-green-300">✓ {username}</p>
            <p className="text-xs text-green-400 mt-1">Profile complete</p>
          </div>
        ) : (
          <button
            onClick={onOpenProfile}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-3 py-2 rounded font-medium text-sm hover:shadow-md transition-all hover:from-blue-500 hover:to-blue-600"
          >
            👤 Complete Profile
          </button>
        )}
      </div>

      {/* School Selection */}
      <div className="p-4 border-b border-slate-700">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Your School</h3>
        {selectedSchool ? (
          <div className="bg-blue-900/20 p-3 rounded-lg border border-blue-800 text-center">
            <div className="text-2xl mb-1">{schoolData[selectedSchool].emoji}</div>
            <p className="font-bold text-sm text-blue-300">{schoolData[selectedSchool].displayName}</p>
          </div>
        ) : (
          <p className="text-xs text-slate-400 mb-2">Select your school</p>
        )}
        <div className="grid grid-cols-2 gap-2 mt-3 max-h-48 overflow-y-auto">
          {schools.map((school) => (
            <button
              key={school}
              onClick={() => onSelectSchool(school)}
              className={`p-2 rounded text-center text-xs font-semibold transition-all border ${
                selectedSchool === school
                  ? 'bg-blue-900/40 border-blue-700 text-blue-200 shadow-sm'
                  : 'bg-slate-700 border-slate-600 text-slate-300 hover:bg-slate-600'
              }`}
            >
              <div className="text-lg mb-1">{schoolData[school].emoji}</div>
              <div className="text-xs leading-tight">{school.split(' ')[0]}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Communities */}
      <div className="p-4 border-b border-slate-700 flex-1 overflow-y-auto">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Communities</h3>

        <button
          onClick={() => onNavigateToSubreddit?.('all')}
          className="w-full text-left p-2 rounded mb-2 bg-gradient-to-r from-indigo-900/30 to-blue-900/30 text-blue-200 hover:shadow-sm transition-all text-sm font-semibold border border-blue-800 hover:border-blue-700"
        >
          🌍 All Schools
        </button>

        <div className="text-xs font-bold text-slate-400 px-2 py-2 mt-3 mb-2 uppercase tracking-wider">School Communities</div>
        <div className="space-y-1">
          {schools.map((school) => (
            <button
              key={school}
              onClick={() => onNavigateToSubreddit?.(school)}
              className="w-full text-left p-2 rounded hover:bg-slate-700 transition-colors text-sm text-slate-300 flex items-center gap-2 border border-transparent hover:border-slate-600"
            >
              <span className="text-lg">{schoolData[school].emoji}</span>
              <span className="text-xs font-medium">{school}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Game Threads */}
      <div className="p-4 border-t border-slate-700 flex-1 overflow-y-auto">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Live Discussions</h3>
        <div className="space-y-2">
          {gameThreads.map((thread) => {
            const activity = threadActivity[thread];
            const timeSince = activity ? Math.floor((Date.now() - activity.lastActive) / 1000) : 0;
            const isRecentlyActive = timeSince < 60;
            let timeText = 'Recently Active';

            if (timeSince < 60) {
              timeText = 'Just now';
            } else if (timeSince < 3600) {
              timeText = `${Math.floor(timeSince / 60)}m ago`;
            } else {
              timeText = `${Math.floor(timeSince / 3600)}h ago`;
            }

            return (
              <button
                key={thread}
                onClick={() => onSelectThread(thread)}
                className={`w-full text-left p-3 rounded transition-all border ${
                  selectedThread === thread
                    ? 'bg-gradient-to-r from-blue-900/40 to-indigo-900/40 border-blue-700 text-blue-200 shadow-sm'
                    : 'bg-slate-700 border-slate-600 hover:bg-slate-600 text-slate-300'
                }`}
              >
                <div className="text-xs font-semibold leading-tight mb-1">{thread}</div>
                <div className={`flex items-center gap-1 text-xs ${
                  selectedThread === thread ? 'text-blue-300' : 'text-slate-400'
                }`}>
                  <span className={`inline-block w-2 h-2 rounded-full ${
                    isRecentlyActive ? 'bg-red-500 animate-pulse' : 'bg-gray-300'
                  }`}></span>
                  <span>
                    {isRecentlyActive ? `🔥 ${timeText}` : timeText}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-slate-700 text-xs text-slate-400 text-center">
        <p>NESCAC Hub</p>
      </div>

      {/* Username Modal */}
      {showUsernameModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 max-w-sm w-full mx-4 shadow-xl">
            <h2 className="text-lg font-bold text-white mb-4">Set Username</h2>
            <div className="mb-4">
              <label className="text-sm font-semibold text-slate-300 mb-2 block">Enter your username</label>
              <input
                type="text"
                value={tempUsername}
                onChange={(e) => setTempUsername(e.target.value.replace(/\s/g, ''))}
                onKeyPress={(e) => e.key === 'Enter' && handleSetUsername()}
                className="w-full bg-slate-700 text-white px-4 py-2 rounded font-semibold text-sm placeholder-slate-500 outline-none border border-slate-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Choose your handle..."
                autoFocus
                maxLength={20}
              />
              <p className="text-xs text-slate-400 mt-1">{tempUsername.length}/20 characters</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleSetUsername}
                disabled={!tempUsername.trim()}
                className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded font-medium hover:shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:from-blue-500 hover:to-blue-600"
              >
                Save
              </button>
              <button
                onClick={() => setShowUsernameModal(false)}
                className="flex-1 bg-slate-700 text-slate-300 px-4 py-2 rounded font-medium hover:bg-slate-600 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
