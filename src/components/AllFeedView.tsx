'use client';

import { useState, useEffect } from 'react';
import PostDiscussion from './PostDiscussion';

interface AllFeedViewProps {
  schools: string[];
  onBack: () => void;
  schoolThemes?: Record<string, any>;
}

export default function AllFeedView({ schools, onBack, schoolThemes = {} }: AllFeedViewProps) {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPost, setSelectedPost] = useState<any>(null);
  const [userUpvotes, setUserUpvotes] = useState<Set<string>>(new Set());
  const [userDownvotes, setUserDownvotes] = useState<Set<string>>(new Set());
  const [sortBy, setSortBy] = useState<'hot' | 'new' | 'top'>('hot');
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostSchool, setNewPostSchool] = useState(schools[0]);

  const defaultThemes: Record<string, any> = {
    Amherst: { emoji: '🦣' },
    Williams: { emoji: '🐄' },
    Middlebury: { emoji: '🐆' },
    Tufts: { emoji: '🐘' },
    Bowdoin: { emoji: '🐻‍❄️' },
    Bates: { emoji: '🐱' },
    Colby: { emoji: '🫏' },
    Wesleyan: { emoji: '🔴' },
    Hamilton: { emoji: '🗽' },
    Trinity: { emoji: '🐔' },
    'Conn College': { emoji: '🐫' },
  };

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const allPosts: any[] = [];
        const response = await fetch('/api/sports-data', { method: 'POST' });
        const data = await response.json();

        for (const sport of data.sports) {
          const r = await fetch(`/api/sports-data?sport=${sport}`);
          const d = await r.json();
          allPosts.push(...(d.news || []));
        }

        setPosts(allPosts.sort((a, b) => b.upvotes - a.upvotes));
        setLoading(false);
      } catch (error) {
        setPosts(generateAllMockPosts());
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  const generateAllMockPosts = () => {
    return [
      { id: '1', headline: 'Williams Football Dominates Conference', school: 'Williams', timestamp: '1 hour ago', upvotes: 892, comments: [{ id: 'c1', author: 'Fan', school: 'Williams', content: 'Amazing game!', upvotes: 45, timestamp: '50 mins ago', avatar: '👤' }] },
      { id: '2', headline: 'Amherst Basketball on Hot Streak', school: 'Amherst', timestamp: '2 hours ago', upvotes: 756, comments: [{ id: 'c2', author: 'Coach', school: 'Amherst', content: 'Incredible performance', upvotes: 32, timestamp: '1 hour ago', avatar: '👤' }] },
      { id: '3', headline: 'Middlebury XC Championship Run', school: 'Middlebury', timestamp: '3 hours ago', upvotes: 634, comments: [] },
      { id: '4', headline: 'Bowdoin Hockey Playoff Preview', school: 'Bowdoin', timestamp: '4 hours ago', upvotes: 523, comments: [{ id: 'c3', author: 'Analyst', school: 'Bowdoin', content: 'Strong team this year', upvotes: 28, timestamp: '2 hours ago', avatar: '👤' }] },
      { id: '5', headline: 'Tufts Soccer Season Recap', school: 'Tufts', timestamp: '5 hours ago', upvotes: 445, comments: [] },
    ];
  };

  const handleUpvote = (postId: string) => {
    if (userDownvotes.has(postId)) {
      setUserDownvotes(prev => {
        const newSet = new Set(prev);
        newSet.delete(postId);
        return newSet;
      });
    }
    if (userUpvotes.has(postId)) {
      setUserUpvotes(prev => {
        const newSet = new Set(prev);
        newSet.delete(postId);
        return newSet;
      });
      setPosts(prev => prev.map(p => p.id === postId ? { ...p, upvotes: p.upvotes - 1 } : p));
    } else {
      setUserUpvotes(prev => new Set(prev).add(postId));
      setPosts(prev => prev.map(p => p.id === postId ? { ...p, upvotes: p.upvotes + 1 } : p));
    }
  };

  const handleDownvote = (postId: string) => {
    if (userUpvotes.has(postId)) {
      setUserUpvotes(prev => {
        const newSet = new Set(prev);
        newSet.delete(postId);
        return newSet;
      });
    }
    if (userDownvotes.has(postId)) {
      setUserDownvotes(prev => {
        const newSet = new Set(prev);
        newSet.delete(postId);
        return newSet;
      });
      setPosts(prev => prev.map(p => p.id === postId ? { ...p, upvotes: p.upvotes + 1 } : p));
    } else {
      setUserDownvotes(prev => new Set(prev).add(postId));
      setPosts(prev => prev.map(p => p.id === postId ? { ...p, upvotes: p.upvotes - 1 } : p));
    }
  };

  const handleCreatePost = () => {
    if (!newPostTitle.trim()) return;
    const post = {
      id: `all-${Date.now()}`,
      headline: newPostTitle,
      school: newPostSchool,
      timestamp: 'now',
      upvotes: 1,
      comments: [],
      createdAt: Date.now(),
    };
    setPosts([post, ...posts]);
    setNewPostTitle('');
    setShowCreatePost(false);
    setUserUpvotes(prev => new Set(prev).add(post.id));
  };

  const getSortedPosts = () => {
    const sorted = [...posts];
    if (sortBy === 'hot') {
      return sorted.sort((a, b) => b.upvotes - a.upvotes);
    } else if (sortBy === 'new') {
      return sorted.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    } else if (sortBy === 'top') {
      return sorted.sort((a, b) => b.upvotes - a.upvotes);
    }
    return sorted;
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[#0f1419] text-gray-400">
        <div>Loading r/all...</div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-[#0f1419] border-r border-gray-700 overflow-hidden">
      <div className="bg-gradient-to-r from-orange-900 via-purple-900 to-blue-900 p-6 border-b-4 border-nescac-gold">
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={onBack}
            className="text-2xl text-white hover:text-gray-200 transition-colors"
          >
            ←
          </button>
          <div>
            <h1 className="text-4xl font-black text-white drop-shadow-lg">🌍 r/all</h1>
            <p className="text-sm text-white/80 mt-1">All NESCAC Communities • Trending Posts</p>
          </div>
        </div>
        <div className="flex gap-3 text-xs text-white/90">
          <span>🏆 11 Schools</span>
          <span>•</span>
          <span>📊 {posts.length} Trending</span>
          <span>•</span>
          <span>⚡ Live</span>
        </div>
      </div>

      <div className="bg-[#1a1f27] p-4 border-b border-gray-700 space-y-3 sticky top-0 z-20">
        <button
          onClick={() => setShowCreatePost(true)}
          className="w-full bg-nescac-orange text-black px-4 py-2 rounded font-bold text-sm hover:bg-yellow-400 transition-colors"
        >
          ✍️ Create Post
        </button>
        <div className="flex gap-2">
          {(['hot', 'new', 'top'] as const).map(type => (
            <button
              key={type}
              onClick={() => setSortBy(type)}
              className={`px-4 py-2 rounded font-semibold text-sm transition-all ${
                sortBy === type
                  ? 'bg-nescac-orange text-black'
                  : 'bg-gray-700 text-white hover:bg-gray-600'
              }`}
            >
              {type === 'hot' ? '🔥' : type === 'new' ? '✨' : '⭐'} {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {getSortedPosts().map((post) => {
          const schoolTheme = (schoolThemes[post.school] || defaultThemes[post.school]) || { emoji: '📰' };
          return (
            <div
              key={post.id}
              className="bg-[#1a1f27] rounded-lg p-4 border border-gray-700 hover:border-nescac-gold transition-all hover:bg-[#242a32]"
            >
              <div className="flex gap-3">
                <div className="flex flex-col items-center gap-1 flex-shrink-0">
                  <button
                    onClick={() => handleUpvote(post.id)}
                    className={`text-lg transition-colors ${
                      userUpvotes.has(post.id) ? 'text-nescac-orange' : 'text-gray-500 hover:text-nescac-orange'
                    }`}
                  >
                    ⬆️
                  </button>
                  <span className="text-xs font-bold text-nescac-orange">{post.upvotes}</span>
                  <button
                    onClick={() => handleDownvote(post.id)}
                    className={`text-lg transition-colors ${
                      userDownvotes.has(post.id) ? 'text-blue-400' : 'text-gray-500 hover:text-blue-400'
                    }`}
                  >
                    ⬇️
                  </button>
                </div>
                <div className="flex-1 min-w-0 cursor-pointer" onClick={() => setSelectedPost(post)}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg">{schoolTheme?.emoji}</span>
                    <p className="text-sm font-bold text-white break-words flex-1 hover:text-nescac-orange transition-colors">{post.headline}</p>
                  </div>
                  <div className="flex gap-2 items-center text-xs text-gray-400 ml-7">
                    <span className="font-semibold hover:text-nescac-orange transition-colors">r/{post.school.toLowerCase().replace(' ', '')}</span>
                    <span>•</span>
                    <span>{post.timestamp}</span>
                  </div>
                  <div className="flex gap-3 mt-3 text-xs text-gray-500 ml-7">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedPost(post);
                      }}
                      className="hover:text-blue-400 transition-colors"
                    >
                      💬 {post.comments?.length || 0} Comments
                    </button>
                    <button className="hover:text-green-400 transition-colors">
                      🔄 Share
                    </button>
                    <button className="hover:text-purple-400 transition-colors">
                      🚩 Report
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {selectedPost && (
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
            setPosts(prev =>
              prev.map(p =>
                p.id === selectedPost.id
                  ? { ...p, comments: [...(p.comments || []), newComment] }
                  : p
              )
            );
            setSelectedPost(prev =>
              prev ? { ...prev, comments: [...(prev.comments || []), newComment] } : null
            );
          }}
        />
      )}

      {showCreatePost && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-[#1a1f27] rounded-lg border-2 border-nescac-gold w-full max-w-md p-6">
            <h2 className="text-xl font-bold text-white mb-4">Create a Post</h2>
            <div className="mb-4">
              <label className="text-sm font-semibold text-gray-300 mb-2 block">Choose Community</label>
              <select
                value={newPostSchool}
                onChange={(e) => setNewPostSchool(e.target.value)}
                className="w-full bg-gray-800 text-white px-3 py-2 rounded text-sm border border-gray-700 focus:border-nescac-gold outline-none"
              >
                {schools.map(school => (
                  <option key={school} value={school}>r/{school.toLowerCase().replace(' ', '')} - {school}</option>
                ))}
              </select>
            </div>
            <input
              type="text"
              value={newPostTitle}
              onChange={(e) => setNewPostTitle(e.target.value)}
              placeholder="What's on your mind? Post your thoughts..."
              className="w-full bg-gray-800 text-white px-4 py-3 rounded text-sm placeholder-gray-500 outline-none border border-gray-700 focus:border-nescac-gold mb-4 resize-none"
              onKeyPress={(e) => e.key === 'Enter' && handleCreatePost()}
            />
            <div className="flex gap-2">
              <button
                onClick={handleCreatePost}
                disabled={!newPostTitle.trim()}
                className="flex-1 bg-nescac-orange text-black px-4 py-2 rounded font-bold text-sm hover:bg-yellow-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Post
              </button>
              <button
                onClick={() => {
                  setShowCreatePost(false);
                  setNewPostTitle('');
                }}
                className="flex-1 bg-gray-700 text-white px-4 py-2 rounded font-bold text-sm hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-gradient-to-r from-orange-900 via-purple-900 to-blue-900 p-4 border-t-4 border-nescac-gold text-center">
        <p className="text-white font-bold text-sm">🏈 NESCAC HUB • Where the Rivalry Lives 🏈</p>
      </div>
    </div>
  );
}
