import { forwardRef, useState } from 'react';

interface Comment {
  id: string;
  author: string;
  school: string;
  badge?: string;
  content: string;
  upvotes: number;
  timestamp: string;
  avatar: string;
  isBot?: boolean;
  items?: string[];
}

interface CenterFeedProps {
  comments: Comment[];
  gameThread: string;
  selectedSchool: string | null;
  username: string;
  ownedItems: string[];
  onAddComment: (message: string) => void;
  onUpvote: (commentId: string) => void;
  upvotedComments: Set<string>;
}

const CenterFeed = forwardRef<HTMLDivElement, CenterFeedProps>(
  ({
    comments,
    gameThread,
    selectedSchool,
    username,
    ownedItems,
    onAddComment,
    onUpvote,
    upvotedComments,
  }, ref) => {
    const [inputMessage, setInputMessage] = useState('');

    const handleSubmit = () => {
      if (inputMessage.trim()) {
        onAddComment(inputMessage);
        setInputMessage('');
      }
    };

    const schoolColors: Record<string, string> = {
      Amherst: 'text-purple-400', Williams: 'text-purple-400', Middlebury: 'text-blue-400',
      Tufts: 'text-yellow-400', Bowdoin: 'text-cyan-400', Bates: 'text-pink-400',
      Colby: 'text-blue-400', Wesleyan: 'text-red-400', Hamilton: 'text-orange-400',
      Trinity: 'text-blue-400', 'Conn College': 'text-green-400', NESCAC: 'text-yellow-400'
    };

    return (
      <div className="flex-1 flex flex-col bg-gradient-to-b from-[#0a0e27] via-[#0f1419] to-[#1a0f2e] border-r-2 border-cyan-500/50">
        {/* Header */}
        <div className="p-4 border-b border-gray-700 sticky top-0 bg-[#1a1f27]">
          <h2 className="text-lg font-bold">{gameThread}</h2>
          <p className="text-sm text-gray-400 mt-1">🔴 LIVE</p>
        </div>

        {/* Comments Feed */}
        <div ref={ref} className="flex-1 overflow-y-auto space-y-1 p-4">
          {comments.map((comment) => (
            <div
              key={comment.id}
              className="chat-message p-3 rounded bg-gradient-to-r from-gray-900 to-gray-800 hover:from-orange-900/30 hover:to-blue-900/30 border-l-4 border-orange-500/50 hover:border-nescac-gold transition-all shadow-md hover:shadow-lg"
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl flex-shrink-0">{comment.avatar}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-sm">@{comment.author}</span>
                    {comment.badge && <span className="text-sm">{comment.badge}</span>}
                    <span className={`text-xs font-semibold ${schoolColors[comment.school]}`}>
                      {comment.school}
                    </span>
                    <span className="text-xs text-gray-500">{comment.timestamp}</span>
                  </div>
                  {comment.items && comment.items.length > 0 && (
                    <div className="flex gap-1 mt-1 flex-wrap">
                      {comment.items.map((item, idx) => (
                        <span key={idx} className="text-xs bg-nescac-orange text-black px-2 py-1 rounded">
                          {item}
                        </span>
                      ))}
                    </div>
                  )}
                  <p className="text-sm text-gray-200 mt-1 break-words">{comment.content}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 mt-2 ml-11">
                <button
                  onClick={() => onUpvote(comment.id)}
                  className={`upvote-btn flex items-center gap-1 text-xs font-semibold transition-colors ${
                    upvotedComments.has(comment.id) ? 'text-nescac-orange' : 'text-gray-500'
                  }`}
                >
                  ⬆️ {comment.upvotes}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-gray-700 bg-[#1a1f27] sticky bottom-0">
          {selectedSchool && username ? (
            <div className="space-y-2">
              <div className="bg-[#0f1419] p-3 rounded-lg border border-gray-700">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
                  placeholder="Type a comment (@NESCACBot for AI insights)..."
                  className="w-full bg-transparent text-white placeholder-gray-500 outline-none text-sm"
                />
              </div>
              <button
                onClick={handleSubmit}
                className="w-full bg-nescac-orange text-black px-4 py-2 rounded font-semibold text-sm hover:bg-yellow-500 transition-colors"
              >
                Post Comment
              </button>
            </div>
          ) : (
            <div className="text-center p-4 bg-gray-900 rounded text-sm text-gray-400">
              {!selectedSchool && !username ? '← Select school & set username to comment' : 'Complete your profile to comment'}
            </div>
          )}
        </div>
      </div>
    );
  }
);

CenterFeed.displayName = 'CenterFeed';
export default CenterFeed;
