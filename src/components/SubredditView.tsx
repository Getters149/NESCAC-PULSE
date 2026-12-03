import { useState, useEffect } from 'react';
import PostDiscussion from './PostDiscussion';

interface Post {
  id: string;
  headline: string;
  school: string;
  timestamp: string;
  upvotes: number;
  commentCount: number;
  comments: any[];
}

interface SubredditViewProps {
  school: string;
  posts: Post[];
  onBack: () => void;
  onPostClick: (post: Post) => void;
}

export default function SubredditView({ school, posts, onBack, onPostClick }: SubredditViewProps) {
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [localPosts, setLocalPosts] = useState<Post[]>(posts);
  const [sortBy, setSortBy] = useState<'hot' | 'new' | 'top'>('hot');

  useEffect(() => {
    setLocalPosts(posts);
  }, [posts]);

  const sortedPosts = [...localPosts].sort((a, b) => {
    if (sortBy === 'hot') return b.upvotes - a.upvotes;
    if (sortBy === 'new') return 0; // Already in order
    if (sortBy === 'top') return b.upvotes - a.upvotes;
    return 0;
  });

  const handleUpvotePost = (postId: string) => {
    setLocalPosts(prevPosts =>
      prevPosts.map(p =>
        p.id === postId ? { ...p, upvotes: p.upvotes + 1 } : p
      )
    );
  };

  return (
    <div className="fixed inset-0 bg-[#0f1419] z-50 overflow-y-auto">
      {/* Header */}
      <div className="sticky top-0 bg-[#1a1f27] border-b-2 border-nescac-gold p-4 flex items-center gap-4">
        <button
          onClick={onBack}
          className="text-2xl text-gray-400 hover:text-white transition-colors"
        >
          ←
        </button>
        <div>
          <h1 className="text-2xl font-bold text-white">r/{school.toLowerCase()}</h1>
          <p className="text-sm text-gray-400">NESCAC Sports Community</p>
        </div>
      </div>

      {/* Sorting */}
      <div className="bg-[#1a1f27] p-4 border-b border-gray-700 flex gap-2">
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

      {/* Posts Feed */}
      <div className="max-w-2xl mx-auto p-4 space-y-3">
        {sortedPosts.map(post => (
          <div
            key={post.id}
            onClick={() => setSelectedPost(post)}
            className="bg-[#1a1f27] hover:bg-[#242a32] rounded-lg p-4 border border-gray-700 hover:border-nescac-gold transition-all cursor-pointer"
          >
            <div className="flex gap-3">
              <div className="flex flex-col items-center gap-1 flex-shrink-0">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleUpvotePost(post.id);
                  }}
                  className="text-lg hover:text-orange-400 transition-colors"
                >
                  ⬆️
                </button>
                <span className="text-xs font-bold text-orange-400">{post.upvotes}</span>
                <button className="text-lg hover:text-blue-400 transition-colors mt-2">
                  ⬇️
                </button>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-white break-words mb-2">{post.headline}</p>
                <div className="flex gap-2 items-center text-xs text-gray-400">
                  <span>Posted by NESCAC Sports</span>
                  <span>• {post.timestamp}</span>
                </div>
                <div className="flex gap-3 mt-3 text-xs text-gray-500">
                  <button className="hover:text-blue-400 transition-colors flex items-center gap-1">
                    💬 {post.commentCount} Comments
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

      {/* Discussion Modal */}
      {selectedPost && (
        <PostDiscussion
          post={selectedPost}
          onClose={() => setSelectedPost(null)}
          onCommentAdded={(newComment) => {
            setLocalPosts(prevPosts =>
              prevPosts.map(p =>
                p.id === selectedPost.id
                  ? { ...p, commentCount: p.commentCount + 1, comments: [...p.comments, newComment] }
                  : p
              )
            );
          }}
        />
      )}
    </div>
  );
}
