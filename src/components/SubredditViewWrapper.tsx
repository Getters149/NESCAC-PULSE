'use client';

import { useState, useEffect } from 'react';
import PostDiscussion from './PostDiscussion';

interface SubredditViewWrapperProps {
  school: string;
  onBack: () => void;
  schoolThemes?: Record<string, any>;
}

export default function SubredditViewWrapper({ school, onBack, schoolThemes }: SubredditViewWrapperProps) {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPost, setSelectedPost] = useState<any>(null);
  const [userUpvotes, setUserUpvotes] = useState<Set<string>>(new Set());
  const [userDownvotes, setUserDownvotes] = useState<Set<string>>(new Set());
  const [sortBy, setSortBy] = useState<'hot' | 'new' | 'top'>('hot');
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [newPostTitle, setNewPostTitle] = useState('');

  const defaultThemes: Record<string, any> = {
    Amherst: { banner: 'Amherst Mammoths', bgGradient: 'from-purple-900 to-purple-700', mascot: 'Mammoths' },
    Williams: { banner: 'Williams Ephs', bgGradient: 'from-blue-900 to-blue-700', mascot: 'Ephs' },
    Middlebury: { banner: 'Middlebury Panthers', bgGradient: 'from-blue-800 to-blue-600', mascot: 'Panthers' },
    Tufts: { banner: 'Tufts Jumbos', bgGradient: 'from-yellow-900 to-yellow-700', mascot: 'Jumbos' },
    Bowdoin: { banner: 'Bowdoin Polar Bears', bgGradient: 'from-cyan-900 to-cyan-700', mascot: 'Polar Bears' },
    Bates: { banner: 'Bates Bobcats', bgGradient: 'from-red-900 to-red-700', mascot: 'Bobcats' },
    Colby: { banner: 'Colby Mules', bgGradient: 'from-blue-700 to-blue-600', mascot: 'Mules' },
    Wesleyan: { banner: 'Wesleyan Cardinals', bgGradient: 'from-red-800 to-red-600', mascot: 'Cardinals' },
    Hamilton: { banner: 'Hamilton Continentals', bgGradient: 'from-orange-900 to-orange-700', mascot: 'Continentals' },
    Trinity: { banner: 'Trinity Bantams', bgGradient: 'from-blue-950 to-blue-800', mascot: 'Bantams' },
    'Conn College': { banner: 'Conn College Camels', bgGradient: 'from-amber-900 to-amber-700', mascot: 'Camels' },
  };

  const theme = (schoolThemes || defaultThemes)[school] || defaultThemes[school];

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch('/api/sports-data', { method: 'POST' });
        const data = await response.json();
        const allPosts: any[] = [];
        data.sports.forEach((sport: string) => {
          fetch(`/api/sports-data?sport=${sport}`)
            .then(r => r.json())
            .then(d => {
              allPosts.push(...(d.news || []).filter((p: any) => p.school === school));
            });
        });
        setTimeout(() => {
          setPosts(allPosts.length > 0 ? allPosts : generateMockPosts(school));
          setLoading(false);
        }, 500);
      } catch (error) {
        setPosts(generateMockPosts(school));
        setLoading(false);
      }
    };
    fetchPosts();
  }, [school]);

  const generateMockPosts = (school: string) => {
    return [
      {
        id: `${school}-1`,
        headline: `${school} Athletics Discussion Thread`,
        school,
        timestamp: '2 hours ago',
        upvotes: 234,
        comments: [
          { id: 'c1', author: 'Fan123', school, content: 'Great game!', upvotes: 12, timestamp: '1 hour ago', avatar: '👤' },
          { id: 'c2', author: 'Coach_Talk', school, content: 'Amazing performance', upvotes: 8, timestamp: '30 mins ago', avatar: '👤' }
        ]
      },
      {
        id: `${school}-2`,
        headline: `Game Day Thread: ${school} Football`,
        school,
        timestamp: '5 hours ago',
        upvotes: 456,
        comments: [
          { id: 'c3', author: 'SportsNerd', school, content: 'That play was insane!', upvotes: 23, timestamp: '3 hours ago', avatar: '👤' }
        ]
      },
      {
        id: `${school}-3`,
        headline: `${school} Roster Updates & News`,
        school,
        timestamp: '8 hours ago',
        upvotes: 123,
        comments: []
      }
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
      id: `${school}-${Date.now()}`,
      headline: newPostTitle,
      school,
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
        <div>Loading r/{school.toLowerCase()}...</div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-[#0f1419] border-r border-gray-700 overflow-hidden">
      <div className={`bg-gradient-to-r ${theme.bgGradient} p-6 border-b-4 border-nescac-gold`}>
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={onBack}
            className="text-2xl text-white hover:text-gray-200 transition-colors"
          >
            ←
          </button>
          <div>
            <h1 className="text-4xl font-black text-white drop-shadow-lg">{theme.banner}</h1>
            <p className="text-sm text-white/80 mt-1">r/{school.toLowerCase().replace(' ', '')} • Official Community</p>
          </div>
        </div>
        <div className="flex gap-2 text-sm text-white/90">
          <span>🏆 NESCAC Conference</span>
          <span>•</span>
          <span>📊 {posts.length} Hot Posts</span>
        </div>
      </div>

      <div className="bg-[#1a1f27] p-4 border-b border-gray-700 space-y-3">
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
        {getSortedPosts().map(post => (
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
                <p className="text-sm font-bold text-white break-words mb-2 hover:text-nescac-orange transition-colors">{post.headline}</p>
                <div className="flex gap-2 items-center text-xs text-gray-400">
                  <span className="font-semibold">Posted by NESCAC Sports</span>
                  <span>• {post.timestamp}</span>
                </div>
                <div className="flex gap-3 mt-3 text-xs text-gray-500">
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
        ))}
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
            <h2 className="text-xl font-bold text-white mb-4">Create a Post in r/{school.toLowerCase()}</h2>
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

      <div className={`bg-gradient-to-r ${theme.bgGradient} p-4 border-t-4 border-nescac-gold text-center`}>
        <p className="text-white font-bold text-sm">Go {theme.mascot}! 💪</p>
      </div>
    </div>
  );
}
