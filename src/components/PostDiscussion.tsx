import { useState } from 'react';

interface Comment {
  id: string;
  author: string;
  school: string;
  content: string;
  upvotes: number;
  timestamp: string;
  avatar: string;
}

interface Post {
  id: string;
  headline: string;
  school: string;
  timestamp: string;
  upvotes: number;
  comments: Comment[];
}

interface PostDiscussionProps {
  post: Post;
  onClose: () => void;
  onCommentAdded?: (comment: Comment) => void;
}

export default function PostDiscussion({ post, onClose, onCommentAdded }: PostDiscussionProps) {
  const [upvoted, setUpvoted] = useState(false);
  const [localUpvotes, setLocalUpvotes] = useState(post.upvotes);
  const [comments, setComments] = useState<Comment[]>(post.comments || []);
  const [replyText, setReplyText] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [upvotedComments, setUpvotedComments] = useState<Set<string>>(new Set());

  const handleUpvote = () => {
    if (upvoted) {
      setLocalUpvotes(prev => prev - 1);
    } else {
      setLocalUpvotes(prev => prev + 1);
    }
    setUpvoted(!upvoted);
  };

  const handleUpvoteComment = (commentId: string) => {
    if (upvotedComments.has(commentId)) {
      setUpvotedComments(prev => {
        const newSet = new Set(prev);
        newSet.delete(commentId);
        return newSet;
      });
      setComments(prevComments =>
        prevComments.map(c =>
          c.id === commentId ? { ...c, upvotes: c.upvotes - 1 } : c
        )
      );
    } else {
      setUpvotedComments(prev => new Set(prev).add(commentId));
      setComments(prevComments =>
        prevComments.map(c =>
          c.id === commentId ? { ...c, upvotes: c.upvotes + 1 } : c
        )
      );
    }
  };

  const handleAddReply = () => {
    if (!replyText.trim()) return;

    const newComment: Comment = {
      id: `c_${Date.now()}`,
      author: 'You',
      school: 'Your School',
      content: replyText,
      upvotes: 0,
      timestamp: 'now',
      avatar: '👤',
    };

    setComments([newComment, ...comments]);
    setReplyText('');
    setReplyingTo(null);

    if (onCommentAdded) {
      onCommentAdded(newComment);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-[#1a1f27] rounded-lg border-2 border-nescac-gold max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-[#0f1419] p-4 border-b border-nescac-gold flex justify-between items-center">
          <h2 className="text-lg font-bold text-white">Discussion Thread</h2>
          <button
            onClick={onClose}
            className="text-2xl text-gray-400 hover:text-white transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Original Post */}
        <div className="p-4 border-b border-gray-700">
          <div className="flex gap-3">
            <div className="flex flex-col items-center gap-1">
              <button
                onClick={handleUpvote}
                className={`text-xl transition-colors ${
                  upvoted ? 'text-orange-400' : 'text-gray-400 hover:text-orange-400'
                }`}
              >
                ⬆️
              </button>
              <span className="text-xs font-bold text-orange-400">{localUpvotes}</span>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-bold text-white">r/{post.school.toLowerCase()}</span>
                <span className="text-xs text-gray-500">• {post.timestamp}</span>
              </div>
              <h3 className="text-base font-bold text-white mb-3">{post.headline}</h3>
              <div className="text-xs text-gray-400">
                Posted by: NESCAC Sports Network
              </div>
            </div>
          </div>
        </div>

        {/* Reply Input */}
        <div className="p-4 border-b border-gray-700 bg-[#0f1419] sticky top-0 z-10">
          {replyingTo && (
            <div className="mb-3 p-2 bg-blue-900 border-l-4 border-blue-500 rounded text-sm text-blue-200">
              Replying to <span className="font-bold">{comments.find(c => c.id === replyingTo)?.author || 'user'}</span>
            </div>
          )}
          <textarea
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="Share your thoughts... (@NESCACBot for insights)"
            className="w-full bg-gray-800 text-white px-3 py-2 rounded text-sm placeholder-gray-500 outline-none border border-gray-700 focus:border-nescac-gold mb-2 resize-none"
            rows={3}
            autoFocus={replyingTo !== null}
          />
          <div className="flex gap-2">
            <button
              onClick={handleAddReply}
              disabled={!replyText.trim()}
              className="flex-1 bg-nescac-orange text-black px-4 py-2 rounded font-bold text-sm hover:bg-yellow-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Comment
            </button>
            {replyingTo && (
              <button
                onClick={() => {
                  setReplyingTo(null);
                  setReplyText('');
                }}
                className="px-4 py-2 rounded font-semibold text-sm bg-gray-700 hover:bg-gray-600 text-white transition-colors"
              >
                Cancel
              </button>
            )}
          </div>
        </div>

        {/* Comments Section */}
        <div className="p-4 space-y-3">
          <h4 className="text-sm font-bold text-gray-300 mb-4">
            💬 Comments ({comments.length})
          </h4>
          {comments.length === 0 ? (
            <p className="text-xs text-gray-500 text-center py-4">Be the first to comment!</p>
          ) : (
            comments.map(comment => (
              <div key={comment.id} className="flex gap-3 pb-3 border-b border-gray-800">
                <div className="flex flex-col items-center gap-1 flex-shrink-0">
                  <span className="text-lg">{comment.avatar}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-white text-sm">u/{comment.author}</span>
                    <span className="text-xs text-gray-500">r/{comment.school.toLowerCase()}</span>
                    <span className="text-xs text-gray-600">• {comment.timestamp}</span>
                  </div>
                  <p className="text-sm text-gray-200 mb-2 break-words">{comment.content}</p>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => handleUpvoteComment(comment.id)}
                      className={`text-xs font-bold flex items-center gap-1 transition-colors ${
                        upvotedComments.has(comment.id)
                          ? 'text-orange-400'
                          : 'text-gray-500 hover:text-orange-400'
                      }`}
                    >
                      ⬆️ {comment.upvotes}
                    </button>
                    <button
                      onClick={() => {
                        setReplyingTo(comment.id);
                        setReplyText(`@${comment.author}: `);
                      }}
                      className="text-xs text-gray-500 hover:text-blue-400 transition-colors"
                    >
                      💬 Reply
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-700 bg-[#0f1419]">
          <button
            onClick={onClose}
            className="w-full bg-nescac-orange text-black px-4 py-2 rounded font-bold text-sm hover:bg-yellow-400 transition-colors"
          >
            Close Discussion
          </button>
        </div>
      </div>
    </div>
  );
}
