import { useState, useEffect } from 'react';
import PostDiscussion from './PostDiscussion';
import SubredditView from './SubredditView';

interface Game {
  id: string;
  home: string;
  away: string;
  score: string;
  time: string;
  status: 'live' | 'final' | 'upcoming';
}

interface Standing {
  school: string;
  wins: number;
  losses: number;
  record: string;
}

interface Comment {
  id: string;
  author: string;
  school: string;
  content: string;
  upvotes: number;
  timestamp: string;
  avatar: string;
}

interface News {
  id: string;
  headline: string;
  school: string;
  timestamp: string;
  upvotes: number;
  comments?: Comment[];
}

interface SportData {
  sport: string;
  emoji: string;
  liveGames: Game[];
  standings: Standing[];
  news: News[];
}

export default function SportsHub() {
  const [selectedSport, setSelectedSport] = useState('football');
  const [sportData, setSportData] = useState<SportData | null>(null);
  const [allSports, setAllSports] = useState<string[]>([]);
  const [autoRotate, setAutoRotate] = useState(true);
  const [selectedPost, setSelectedPost] = useState<News | null>(null);
  const [selectedSchool, setSelectedSchool] = useState<string | null>(null);
  const [view, setView] = useState<'hub' | 'subreddit'>('hub');

  useEffect(() => {
    const fetchSports = async () => {
      try {
        const response = await fetch('/api/sports-data', { method: 'POST' });
        const data = await response.json();
        setAllSports(data.sports);
      } catch (error) {
        console.error('Error fetching sports list:', error);
      }
    };
    fetchSports();
  }, []);

  useEffect(() => {
    const fetchSportData = async () => {
      try {
        const response = await fetch(`/api/sports-data?sport=${selectedSport}`);
        const data = await response.json();
        setSportData(data);
      } catch (error) {
        console.error('Error fetching sport data:', error);
      }
    };
    fetchSportData();
  }, [selectedSport]);

  useEffect(() => {
    if (!autoRotate || allSports.length === 0) return;

    const interval = setInterval(() => {
      setSelectedSport(prev => {
        const currentIndex = allSports.indexOf(prev);
        const nextIndex = (currentIndex + 1) % allSports.length;
        return allSports[nextIndex];
      });
    }, 15000);

    return () => clearInterval(interval);
  }, [autoRotate, allSports]);

  if (!sportData) {
    return <div className="text-center text-gray-400 py-4">Loading sports data...</div>;
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'live':
        return 'bg-green-900 text-green-200 border-green-600';
      case 'final':
        return 'bg-gray-800 text-gray-200 border-gray-600';
      case 'upcoming':
        return 'bg-blue-900 text-blue-200 border-blue-600';
      default:
        return 'bg-gray-700 text-gray-200';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'live':
        return '🔴 LIVE';
      case 'final':
        return '✓ FINAL';
      case 'upcoming':
        return '📅 UPCOMING';
      default:
        return status;
    }
  };

  return (
    <div className="space-y-3">
      {/* Sport Selector Header */}
      <div className="space-y-2">
        <div className="flex justify-between items-center gap-2">
          <h3 className="text-xs font-bold text-nescac-gold">🏆 SPORTS HUB</h3>
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className="text-xs font-bold px-2 py-1 rounded bg-gray-700 hover:bg-gray-600 text-white transition-colors"
          >
            {autoRotate ? '⏸' : '▶'}
          </button>
        </div>

        {/* Sport Tabs - High Contrast */}
        <div className="grid grid-cols-2 gap-1">
          {allSports.map(sport => (
            <button
              key={sport}
              onClick={() => setSelectedSport(sport)}
              className={`px-2 py-2 rounded text-xs font-bold transition-all border-2 ${
                selectedSport === sport
                  ? 'bg-gray-700 border-nescac-gold text-nescac-gold'
                  : 'bg-gray-800 border-gray-700 hover:bg-gray-700 text-white'
              }`}
            >
              {sport === 'cross-country' ? 'XC' : sport.charAt(0).toUpperCase() + sport.slice(1).replace('-', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Current Sport Title */}
      <div className="bg-gradient-to-r from-blue-900 to-purple-900 p-2 rounded-lg border border-blue-600">
        <p className="text-xs font-bold text-blue-200">{sportData.emoji} {sportData.sport.toUpperCase()}</p>
      </div>

      {/* Live Games */}
      <div className="bg-[#0f1419] p-3 rounded-lg border-2 border-green-700">
        <p className="text-xs font-bold text-green-300 mb-2">📊 GAMES & SCORES</p>
        <div className="space-y-2">
          {sportData.liveGames.map(game => (
            <div
              key={game.id}
              className={`p-2 rounded border-2 ${getStatusColor(game.status)}`}
            >
              <div className="flex justify-between items-start mb-1">
                <span className="text-xs font-bold text-white">{game.home} vs {game.away}</span>
                <span className="text-xs font-bold">{getStatusBadge(game.status)}</span>
              </div>
              <div className="text-sm font-bold">{game.score}</div>
              <div className="text-xs text-gray-300 mt-1">{game.time}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Standings */}
      <div className="bg-[#0f1419] p-3 rounded-lg border-2 border-yellow-700">
        <p className="text-xs font-bold text-yellow-300 mb-2">🏅 STANDINGS</p>
        <div className="space-y-1 text-xs">
          {sportData.standings.map((standing, idx) => (
            <div
              key={standing.school}
              className="flex justify-between items-center p-1 bg-gray-800 rounded"
            >
              <span className="font-semibold">
                {idx + 1}. {standing.school}
              </span>
              <span className="text-gray-400">{standing.record}</span>
            </div>
          ))}
        </div>
      </div>

      {/* News Feed - Reddit Style */}
      <div className="bg-[#0f1419] p-3 rounded-lg border-2 border-orange-700">
        <p className="text-xs font-bold text-orange-300 mb-2">🔥 HOT POSTS (r/nescac)</p>
        <div className="space-y-2">
          {sportData.news.map(item => (
            <div
              key={item.id}
              onClick={() => setSelectedPost(item)}
              className="p-2 bg-gray-800 hover:bg-gray-750 rounded cursor-pointer transition-all border border-gray-700 hover:border-nescac-gold hover:shadow-lg"
            >
              <div className="flex gap-2">
                <div className="flex flex-col items-center gap-1 flex-shrink-0">
                  <span className="text-lg">⬆️</span>
                  <span className="text-xs font-bold text-orange-400">{item.upvotes}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold text-white break-words">{item.headline}</p>
                  <div className="flex gap-2 mt-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedSchool(item.school);
                        setView('subreddit');
                      }}
                      className="text-xs text-gray-400 hover:text-nescac-orange transition-colors"
                    >
                      r/{item.school.toLowerCase()}
                    </button>
                    <span className="text-xs text-gray-500">• {item.timestamp}</span>
                  </div>
                  {item.comments && (
                    <span className="text-xs text-gray-500 mt-1">💬 {item.comments.length} comments</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subreddit View */}
      {view === 'subreddit' && selectedSchool && sportData && (
        <SubredditView
          school={selectedSchool}
          posts={sportData.news.map((post, idx) => ({
            id: post.id,
            headline: post.headline,
            school: post.school,
            timestamp: post.timestamp,
            upvotes: post.upvotes,
            commentCount: post.comments?.length || 0,
            comments: post.comments || [],
          }))}
          onBack={() => {
            setView('hub');
            setSelectedSchool(null);
          }}
          onPostClick={(post) => setSelectedPost(post)}
        />
      )}

      {/* Discussion Modal */}
      {selectedPost && view === 'hub' && (
        <PostDiscussion
          post={{
            id: selectedPost.id,
            headline: selectedPost.headline,
            school: selectedPost.school,
            timestamp: selectedPost.timestamp,
            upvotes: selectedPost.upvotes,
            comments: selectedPost.comments || [],
          }}
          onClose={() => setSelectedPost(null)}
          onCommentAdded={(newComment) => {
            setSelectedPost(prev =>
              prev ? { ...prev, comments: [...prev.comments, newComment] } : null
            );
          }}
        />
      )}

      <div className="text-xs text-gray-500 text-center pt-2">
        💡 Auto-rotates every 15 seconds
      </div>
    </div>
  );
}
