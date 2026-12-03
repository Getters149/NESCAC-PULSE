'use client';

import { useState, useEffect, useRef } from 'react';
import LeftSidebar from '@/components/LeftSidebar';
import CenterFeed from '@/components/CenterFeed';
import RightSidebar from '@/components/RightSidebar';
import SubredditView from '@/components/SubredditView';
import SubredditViewWrapper from '@/components/SubredditViewWrapper';
import AllFeedView from '@/components/AllFeedView';
import MarketResearchDashboard from '@/components/MarketResearchDashboard';
import TournamentBrackets from '@/components/TournamentBrackets';
import MerchStore from '@/components/MerchStore';
import PostDiscussion from '@/components/PostDiscussion';
import DataManager from '@/lib/dataManager';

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
  createdAt?: number;
}

interface GameThreadData {
  name: string;
  lastUpdate: number;
  commentCount: number;
}

export default function Home() {
  const [selectedSchool, setSelectedSchool] = useState<string | null>(null);
  const [username, setUsername] = useState<string>('');
  const [userBucks, setUserBucks] = useState(100);
  const [threadComments, setThreadComments] = useState<Record<string, Comment[]>>({});
  const [gameThread, setGameThread] = useState<string>('Amherst vs. Williams Rivalry Thread');
  const [upvotedComments, setUpvotedComments] = useState<Set<string>>(new Set());
  const [ownedItems, setOwnedItems] = useState<string[]>([]);
  const [gameThreadData, setGameThreadData] = useState<Record<string, GameThreadData>>({});
  const [activeWagers, setActiveWagers] = useState<any[]>([]);
  const [dailyStreak, setDailyStreak] = useState(1);
  const [currentView, setCurrentView] = useState<'threads' | 'subreddit' | 'all'>('threads');
  const [selectedSubreddit, setSelectedSubreddit] = useState<string | null>(null);
  const [showResearchDashboard, setShowResearchDashboard] = useState(false);
  const [researchReport, setResearchReport] = useState<any>(null);
  const [researchLoading, setResearchLoading] = useState(false);
  const [mainTab, setMainTab] = useState<'feed' | 'brackets' | 'merch'>('feed');
  const [merchPurchases, setMerchPurchases] = useState<any[]>([]);
  const [userBracketSubmission, setUserBracketSubmission] = useState<any>(null);

  // User Profile Data
  const [userProfile, setUserProfile] = useState<any>({
    username: '',
    school: '',
    graduationYear: '',
    primaryRole: '',
    instagram: '',
    twitter: '',
    tiktok: '',
    walletAddress: '',
    profileComplete: false,
  });
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [tempProfile, setTempProfile] = useState<any>({ ...userProfile });

  // Brackets
  const [showBracketsTab, setShowBracketsTab] = useState(false);
  const [userBracket, setUserBracket] = useState<any>(null);
  const [bracketSubmitted, setBracketSubmitted] = useState(false);
  const [focusGroupQuestion, setFocusGroupQuestion] = useState('');
  const [focusGroupResponses, setFocusGroupResponses] = useState<any>(null);
  const [focusGroupLoading, setFocusGroupLoading] = useState(false);
  const [usdcPaidOut, setUsdcPaidOut] = useState(0);
  const feedRef = useRef<HTMLDivElement>(null);

  // Dataset tracking
  const [datasetStats, setDatasetStats] = useState<any>(null);

  // Load dataset stats on mount
  useEffect(() => {
    const stats = DataManager.getStatsForDisplay();
    setDatasetStats(stats);
  }, []);

  // Update dataset stats when new data is added
  useEffect(() => {
    // Whenever threadComments changes (new posts/comments), update stats
    const stats = DataManager.getStatsForDisplay();
    setDatasetStats(stats);
  }, [threadComments]);

  useEffect(() => {
    // When profile is saved, track it
    if (userProfile.profileComplete && userProfile.username) {
      const liveProfile = {
        id: `live_${userProfile.username}`,
        username: userProfile.username,
        school: userProfile.school,
        graduationYear: userProfile.graduationYear,
        primaryRole: userProfile.primaryRole,
        avatar: '👤',
      };
      DataManager.addLiveProfile(liveProfile);
      const stats = DataManager.getStatsForDisplay();
      setDatasetStats(stats);
    }
  }, [userProfile.profileComplete]);

  useEffect(() => {
    // When bracket is submitted, track it
    if (bracketSubmitted && userBracket) {
      const liveBracket = {
        id: `live_bracket_${Date.now()}`,
        userId: `user_${username}`,
        username: username,
        school: selectedSchool || 'Unknown',
        graduationYear: userProfile.graduationYear || 2026,
        sport: 'Basketball' as const,
        predictions: [],
        submitTime: Date.now(),
      };
      DataManager.addLiveBracket(liveBracket);
      const stats = DataManager.getStatsForDisplay();
      setDatasetStats(stats);
    }
  }, [bracketSubmitted]);

  const SCHOOLS = [
    'Amherst',
    'Williams',
    'Middlebury',
    'Tufts',
    'Bowdoin',
    'Bates',
    'Colby',
    'Wesleyan',
    'Hamilton',
    'Trinity',
    'Conn College',
  ];

  const GAME_THREADS = [
    'Amherst vs. Williams Rivalry Thread',
    'NESCAC Hockey & Roster Wire',
    'Basketball Championship Predictions',
    'Football Week 10 Discussion',
    'Cross Country Championship Live Chat',
  ];

  const threadCommentsData: Record<string, Comment[]> = {
    'Amherst vs. Williams Rivalry Thread': [
      {
        id: '1',
        author: 'TrinitySports',
        school: 'Trinity',
        badge: '🏆',
        content: 'Williams football looking unbeatable this season!',
        upvotes: 234,
        timestamp: '2 mins ago',
        avatar: '👤'
      },
      {
        id: '2',
        author: 'MiddleburyMule',
        school: 'Middlebury',
        content: 'Amherst defense is way too strong. Can\'t break through.',
        upvotes: 156,
        timestamp: '5 mins ago',
        avatar: '🐴'
      },
      {
        id: '3',
        author: 'BowdoinPolar',
        school: 'Bowdoin',
        badge: '❄️',
        content: 'Did anyone see that incredible catch in the 3rd quarter? Unreal athleticism!',
        upvotes: 412,
        timestamp: '8 mins ago',
        avatar: '🐧'
      },
    ],
    'NESCAC Hockey & Roster Wire': [
      {
        id: 'h1',
        author: 'HockeyHead',
        school: 'Bowdoin',
        content: 'Bowdoin goalie looking sharp this season. Best in NESCAC?',
        upvotes: 189,
        timestamp: '3 mins ago',
        avatar: '🧊'
      },
      {
        id: 'h2',
        author: 'ColbyFan',
        school: 'Colby',
        badge: '🏒',
        content: 'That trade to Middlebury is huge for their playoff chances!',
        upvotes: 267,
        timestamp: '7 mins ago',
        avatar: '🦌'
      },
      {
        id: 'h3',
        author: 'TrinityCrew',
        school: 'Trinity',
        content: 'Watched the Tufts vs Bowdoin game last night. Insane overtime!',
        upvotes: 341,
        timestamp: '12 mins ago',
        avatar: '🐔'
      },
      {
        id: 'h4',
        author: 'WesleyanHockey',
        school: 'Wesleyan',
        content: 'Our new recruit from Canada is a game-changer. Conference finals here we come!',
        upvotes: 145,
        timestamp: '15 mins ago',
        avatar: '🔴'
      },
    ],
    'Basketball Championship Predictions': [
      {
        id: 'b1',
        author: 'AmherstBaller',
        school: 'Amherst',
        badge: '🏀',
        content: 'Amherst has the most balanced roster. Dark horse for the chip!',
        upvotes: 523,
        timestamp: '1 min ago',
        avatar: '🦣'
      },
      {
        id: 'b2',
        author: 'WilliamsFan',
        school: 'Williams',
        content: 'Williams\' three-point shooting is unreal. They\'ll go all the way.',
        upvotes: 612,
        timestamp: '4 mins ago',
        avatar: '🐄'
      },
      {
        id: 'b3',
        author: 'MiddleburyMob',
        school: 'Middlebury',
        content: 'Don\'t sleep on Middlebury\'s defense. They can shut anyone down.',
        upvotes: 445,
        timestamp: '9 mins ago',
        avatar: '🐆'
      },
      {
        id: 'b4',
        author: 'TuftsTribe',
        school: 'Tufts',
        badge: '📈',
        content: 'Tufts just got hot at the right time. Conference tournament matchups are going to be insane!',
        upvotes: 289,
        timestamp: '11 mins ago',
        avatar: '🐘'
      },
      {
        id: 'b5',
        author: 'HamiltonHoops',
        school: 'Hamilton',
        content: 'Hamilton\'s depth is crazy. Their bench can compete with anyone\'s starters.',
        upvotes: 178,
        timestamp: '14 mins ago',
        avatar: '🗽'
      },
    ],
    'Football Week 10 Discussion': [
      {
        id: 'f1',
        author: 'FootballFanatic',
        school: 'Bowdoin',
        content: 'Week 10 is CRUCIAL. Conference standings getting tight!',
        upvotes: 334,
        timestamp: '1 min ago',
        avatar: '🐻‍❄️'
      },
      {
        id: 'f2',
        author: 'ConnectCutian',
        school: 'Conn College',
        badge: '🏈',
        content: 'Conn is making a run! Nobody expected this.',
        upvotes: 212,
        timestamp: '6 mins ago',
        avatar: '🐫'
      },
      {
        id: 'f3',
        author: 'BatesRecruiter',
        school: 'Bates',
        content: 'Bates defense has been shutting people down lately.',
        upvotes: 198,
        timestamp: '10 mins ago',
        avatar: '🐱'
      },
      {
        id: 'f4',
        author: 'HamiltonQB',
        school: 'Hamilton',
        content: 'That throw was INSANE! Future NFL player right there.',
        upvotes: 456,
        timestamp: '13 mins ago',
        avatar: '🗽'
      },
    ],
    'Cross Country Championship Live Chat': [
      {
        id: 'xc1',
        author: 'XCRunner',
        school: 'Williams',
        content: 'Williams\' front pack is running so smooth right now!',
        upvotes: 189,
        timestamp: '2 mins ago',
        avatar: '🐄'
      },
      {
        id: 'xc2',
        author: 'MiddleburyStride',
        school: 'Middlebury',
        badge: '🏃',
        content: 'Middlebury\'s depth in the 5K is insane. They\'re stacked!',
        upvotes: 267,
        timestamp: '4 mins ago',
        avatar: '🐆'
      },
      {
        id: 'xc3',
        author: 'BowdoinRunner',
        school: 'Bowdoin',
        content: 'Bowdoin just moved up 3 spots! They\'re making a statement!',
        upvotes: 345,
        timestamp: '7 mins ago',
        avatar: '🐻‍❄️'
      },
      {
        id: 'xc4',
        author: 'AmherstAthlete',
        school: 'Amherst',
        content: 'That kick at the end was PERFECT timing. What a race!',
        upvotes: 523,
        timestamp: '9 mins ago',
        avatar: '🦣'
      },
    ],
  };

  useEffect(() => {
    setThreadComments(threadCommentsData);
  }, []);

  const handleAddComment = async (message: string) => {
    if (!message.trim() || !selectedSchool || !username) return;

    // Reward for adding substantive comment
    if (message.trim().length > 10) {
      setUserBucks(prev => prev + 5);
    }

    setGameThreadData(prev => ({
      ...prev,
      [gameThread]: {
        name: gameThread,
        lastUpdate: Date.now(),
        commentCount: (prev[gameThread]?.commentCount || 0) + 1
      }
    }));

    if (message.includes('@NESCACBot')) {
      try {
        const response = await fetch('/api/nescacbot', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: message.replace('@NESCACBot', '').trim() }),
        });
        const data = await response.json();

        const botComment: Comment = {
          id: Date.now().toString(),
          author: '@NESCACBot',
          school: 'NESCAC',
          badge: '🤖',
          content: data.response,
          upvotes: 0,
          timestamp: 'now',
          avatar: '🤖',
          isBot: true,
          createdAt: Date.now(),
        };
        setThreadComments(prev => ({
          ...prev,
          [gameThread]: [botComment, ...(prev[gameThread] || [])]
        }));
      } catch (error) {
        console.error('Error calling NESCACBot:', error);
      }
    } else {
      const newComment: Comment = {
        id: Date.now().toString(),
        author: username,
        school: selectedSchool,
        content: message,
        upvotes: 0,
        timestamp: 'now',
        avatar: '👤',
        items: ownedItems.length > 0 ? ownedItems : undefined,
        createdAt: Date.now(),
      };
      setThreadComments(prev => ({
        ...prev,
        [gameThread]: [newComment, ...(prev[gameThread] || [])]
      }));
    }
  };

  const handleUpvote = (commentId: string) => {
    if (upvotedComments.has(commentId)) {
      setUpvotedComments(prev => {
        const newSet = new Set(prev);
        newSet.delete(commentId);
        return newSet;
      });
      setThreadComments(prev => ({
        ...prev,
        [gameThread]: (prev[gameThread] || []).map(c =>
          c.id === commentId ? { ...c, upvotes: c.upvotes - 1 } : c
        )
      }));
    } else {
      // Small reward for engaging with content
      setUserBucks(prev => prev + 2);
      setUpvotedComments(prev => new Set(prev).add(commentId));
      setThreadComments(prev => ({
        ...prev,
        [gameThread]: (prev[gameThread] || []).map(c =>
          c.id === commentId ? { ...c, upvotes: c.upvotes + 1 } : c
        )
      }));
    }
  };

  const handlePlayTrivia = async (answer: string, questionId: string) => {
    try {
      const response = await fetch('/api/trivia', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answer, questionId }),
      });
      const data = await response.json();
      console.log('Trivia response:', data);
      if (data.correct) {
        const baseReward = 50;
        const streakBonus = Math.floor((dailyStreak - 1) * 10);
        const totalReward = baseReward + streakBonus;

        setUserBucks(prev => prev + totalReward);
        setDailyStreak(prev => prev + 1);

        const message = dailyStreak > 1
          ? `🎉 Correct! +${totalReward} Bucks! 🔥 ${dailyStreak}x Streak Bonus!`
          : `🎉 Correct! +${totalReward} NESCAC Bucks!`;

        return { correct: true, message };
      }
      setDailyStreak(1);
      return { correct: false, message: data.message || `❌ ${data.correctAnswer ? `Wrong answer. It's ${data.correctAnswer}` : 'Wrong answer. Try again!'}` };
    } catch (error) {
      console.error('Error playing trivia:', error);
      return { correct: false, message: '❌ Error. Try again!' };
    }
  };

  const handleBuyItem = (itemName: string, cost: number) => {
    if (userBucks >= cost) {
      setUserBucks(prev => prev - cost);
      setOwnedItems([...ownedItems, itemName]);
    }
  };

  const handlePlaceWager = async (gameId: string, prediction: string, amount: number) => {
    if (userBucks < amount) {
      return { message: '❌ Insufficient funds' };
    }

    try {
      const response = await fetch('/api/wagers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ gameId, prediction, amount, userId: username || 'guest' }),
      });
      const data = await response.json();

      if (data.wager) {
        setUserBucks(prev => prev - amount);
        const wagerWithResult = { ...data.wager, won: Math.random() > 0.5 };
        setActiveWagers([...activeWagers, wagerWithResult]);

        // Auto-resolve wager after 3 seconds
        setTimeout(() => {
          if (wagerWithResult.won) {
            const winnings = Math.floor(amount * 1.5); // 50% return on wager
            setUserBucks(prev => prev + winnings);
          }
        }, 3000);

        return data;
      }
      return { message: data.error };
    } catch (error) {
      console.error('Error placing wager:', error);
      return { message: '❌ Error placing wager' };
    }
  };


  const handleRedeemItem = (itemId: string, cost: number) => {
    if (userBucks >= cost) {
      setUserBucks(prev => prev - cost);
      setOwnedItems([...ownedItems, itemId]);
    }
  };

  const handleMerchPurchase = (item: any, remainingBucks: number) => {
    setUserBucks(remainingBucks);
    setMerchPurchases([...merchPurchases, { ...item, timestamp: Date.now() }]);
    setOwnedItems([...ownedItems, item.id]);
  };

  const handleBracketSubmit = (bracket: any) => {
    setUserBracketSubmission(bracket);
    setBracketSubmitted(true);
    setUserBucks(prev => prev + 100);
  };

  const handleNavigateToSubreddit = (school: string | 'all') => {
    if (school === 'all') {
      setCurrentView('all');
      setSelectedSubreddit(null);
    } else {
      setCurrentView('subreddit');
      setSelectedSubreddit(school);
    }
  };

  const generateMarketResearchReport = async () => {
    setResearchLoading(true);
    try {
      // Collect all data from the app
      const allPosts = Object.values(threadComments).flat();
      const schoolFlairDistribution = SCHOOLS.reduce((acc, school) => ({
        ...acc,
        [school]: selectedSchool === school ? 1 : 0
      }), {} as Record<string, number>);

      const appData = {
        totalPosts: allPosts.length,
        totalComments: allPosts.reduce((sum, post: any) => sum + (post.comments?.length || 0), 0),
        userBucks,
        activeWagers: activeWagers.length,
        schoolDistribution: schoolFlairDistribution,
        topPosts: allPosts.slice(0, 5).map((p: any) => ({ headline: p.headline || p.author, upvotes: p.upvotes || 0 })),
      };

      const response = await fetch('/api/market-research', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: 'Generate a market research brief for NESCAC athletic departments based on student community sentiment',
          appData,
        }),
      });

      const data = await response.json();
      setResearchReport(data.report);
    } catch (error) {
      console.error('Error generating research report:', error);
      setResearchReport({
        sentiment: 'Error generating report',
        topics: [],
        insights: [],
        recommendations: [],
      });
    }
    setResearchLoading(false);
  };

  const runSyntheticFocusGroup = async () => {
    if (!focusGroupQuestion.trim()) return;
    setFocusGroupLoading(true);
    try {
      const response = await fetch('/api/focus-group', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: focusGroupQuestion,
          schools: SCHOOLS,
        }),
      });

      const data = await response.json();
      setFocusGroupResponses(data.responses);
    } catch (error) {
      console.error('Error running focus group:', error);
      setFocusGroupResponses([
        { school: 'Error', response: 'Failed to generate focus group responses' },
      ]);
    }
    setFocusGroupLoading(false);
  };

  const claimFocusGroupReward = async () => {
    if (usdcPaidOut >= 0.10) {
      alert('You have reached the maximum reward cap of $0.10 USDC');
      return;
    }
    setUsdcPaidOut(prev => Math.min(prev + 0.05, 0.10));
    alert('✅ $0.05 USDC claimed! (Max claim: $0.10)');
  };

  const handleSaveProfile = () => {
    if (!tempProfile.username || !tempProfile.school || !tempProfile.graduationYear || !tempProfile.primaryRole) {
      alert('Please fill in all required fields');
      return;
    }

    const isNewProfile = !userProfile.profileComplete;
    setUserProfile({ ...tempProfile, profileComplete: true });
    setShowProfileModal(false);
    setUsername(tempProfile.username);

    // Award +50 NESCAC Bucks for completing profile
    if (isNewProfile) {
      setUserBucks(prev => prev + 50);
      alert('✅ Profile complete! +50 NESCAC Bucks awarded! 🎉');
    }
  };

  const handleSubmitBracket = () => {
    if (!userBracket) {
      alert('Please fill out your bracket');
      return;
    }
    setBracketSubmitted(true);
    alert('✅ Bracket submitted! Your predictions are recorded.');
  };

  // Enhanced Profile Modal Component
  const EnhancedProfileModal = () => (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-b from-[#1a0f3a] to-[#0f1a2e] rounded-lg border-2 border-nescac-gold w-full max-w-md p-6 space-y-4 shadow-2xl">
        <h2 className="text-2xl font-black text-nescac-gold">👤 Complete Your Profile</h2>
        <p className="text-sm text-gray-300">+50 NESCAC Bucks bonus for completing!</p>

        {/* Username */}
        <div>
          <label className="block text-sm font-bold text-cyan-300 mb-1">Username *</label>
          <input
            type="text"
            value={tempProfile.username}
            onChange={(e) => setTempProfile({ ...tempProfile, username: e.target.value })}
            placeholder="e.g., MammothSports"
            className="w-full bg-gray-800 text-white px-3 py-2 rounded border border-gray-600 focus:border-nescac-gold outline-none"
          />
        </div>

        {/* School */}
        <div>
          <label className="block text-sm font-bold text-cyan-300 mb-1">School *</label>
          <select
            value={tempProfile.school}
            onChange={(e) => setTempProfile({ ...tempProfile, school: e.target.value })}
            className="w-full bg-gray-800 text-white px-3 py-2 rounded border border-gray-600 focus:border-nescac-gold outline-none"
          >
            <option value="">Select School</option>
            {SCHOOLS.map(school => (
              <option key={school} value={school}>{school}</option>
            ))}
          </select>
        </div>

        {/* Graduation Year */}
        <div>
          <label className="block text-sm font-bold text-cyan-300 mb-1">Graduation Year *</label>
          <select
            value={tempProfile.graduationYear}
            onChange={(e) => setTempProfile({ ...tempProfile, graduationYear: e.target.value })}
            className="w-full bg-gray-800 text-white px-3 py-2 rounded border border-gray-600 focus:border-nescac-gold outline-none"
          >
            <option value="">Select Year</option>
            <option value="2026">2026</option>
            <option value="2027">2027</option>
            <option value="2028">2028</option>
            <option value="2029">2029</option>
            <option value="2030">2030</option>
            <option value="Alumni">Alumni</option>
            <option value="Faculty">Faculty</option>
          </select>
        </div>

        {/* Primary Role */}
        <div>
          <label className="block text-sm font-bold text-cyan-300 mb-1">Primary Role *</label>
          <select
            value={tempProfile.primaryRole}
            onChange={(e) => setTempProfile({ ...tempProfile, primaryRole: e.target.value })}
            className="w-full bg-gray-800 text-white px-3 py-2 rounded border border-gray-600 focus:border-nescac-gold outline-none"
          >
            <option value="">Select Role</option>
            <option value="Varsity Athlete">🏆 Varsity Athlete</option>
            <option value="Club Athlete">⚽ Club Athlete</option>
            <option value="Casual Fan">👟 Casual Fan</option>
            <option value="Student Media">📸 Student Media</option>
          </select>
        </div>

        {/* Social Handles */}
        <div className="space-y-2">
          <label className="block text-sm font-bold text-gray-300">Social Handles (Optional)</label>
          <input
            type="text"
            value={tempProfile.instagram}
            onChange={(e) => setTempProfile({ ...tempProfile, instagram: e.target.value })}
            placeholder="Instagram @handle"
            className="w-full bg-gray-800 text-white px-3 py-2 rounded border border-gray-600 focus:border-nescac-gold outline-none text-sm"
          />
          <input
            type="text"
            value={tempProfile.twitter}
            onChange={(e) => setTempProfile({ ...tempProfile, twitter: e.target.value })}
            placeholder="X/Twitter @handle"
            className="w-full bg-gray-800 text-white px-3 py-2 rounded border border-gray-600 focus:border-nescac-gold outline-none text-sm"
          />
          <input
            type="text"
            value={tempProfile.tiktok}
            onChange={(e) => setTempProfile({ ...tempProfile, tiktok: e.target.value })}
            placeholder="TikTok @handle"
            className="w-full bg-gray-800 text-white px-3 py-2 rounded border border-gray-600 focus:border-nescac-gold outline-none text-sm"
          />
          <input
            type="text"
            value={tempProfile.walletAddress}
            onChange={(e) => setTempProfile({ ...tempProfile, walletAddress: e.target.value })}
            placeholder="0x Wallet Address"
            className="w-full bg-gray-800 text-white px-3 py-2 rounded border border-gray-600 focus:border-nescac-gold outline-none text-sm"
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-2 pt-4">
          <button
            onClick={handleSaveProfile}
            className="flex-1 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold px-4 py-3 rounded hover:from-orange-500 hover:to-orange-400 transition-all shadow-lg"
          >
            ✅ Save Profile & Get +50 Bucks
          </button>
          <button
            onClick={() => setShowProfileModal(false)}
            className="flex-1 bg-gray-700 text-white font-bold px-4 py-3 rounded hover:bg-gray-600"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );

  // Brackets Component
  const BracketsHub = () => (
    <div className="bg-gradient-to-b from-purple-900/20 to-transparent p-4 rounded-lg border-2 border-purple-500 space-y-4">
      <h2 className="text-lg font-bold text-purple-300">🏆 NESCAC Post-Season Bracket</h2>
      <p className="text-sm text-gray-300">Fill out your 4-team NESCAC tournament predictions!</p>

      {!bracketSubmitted ? (
        <div className="space-y-3">
          <div className="bg-gray-800/50 p-3 rounded">
            <p className="text-xs font-bold text-gray-300 mb-2">Pick Semifinal Winners:</p>
            <div className="space-y-2">
              {['Amherst vs Williams', 'Middlebury vs Tufts'].map((matchup, idx) => (
                <select
                  key={idx}
                  onChange={(e) => setUserBracket({ ...userBracket, [idx]: e.target.value })}
                  className="w-full bg-gray-700 text-white px-2 py-1 rounded text-xs border border-gray-600 focus:border-purple-400"
                >
                  <option value="">{matchup}</option>
                  <option value={matchup.split(' vs ')[0]}>{matchup.split(' vs ')[0]}</option>
                  <option value={matchup.split(' vs ')[1]}>{matchup.split(' vs ')[1]}</option>
                </select>
              ))}
            </div>
          </div>
          <button
            onClick={handleSubmitBracket}
            className="w-full bg-gradient-to-r from-purple-600 to-purple-500 text-white font-bold px-4 py-2 rounded hover:from-purple-500 hover:to-purple-400 transition-all"
          >
            📤 Submit Bracket
          </button>
        </div>
      ) : (
        <div className="bg-green-900/20 p-3 rounded border border-green-600 text-center">
          <p className="text-sm font-bold text-green-300">✅ Bracket Submitted!</p>
          <p className="text-xs text-gray-300 mt-1">Your predictions are locked in.</p>
        </div>
      )}
    </div>
  );

  // Market Research Dashboard Component

  // School theme data
  const schoolThemes: Record<string, { banner: string; bgGradient: string; accentColor: string; emoji: string; mascot: string; colors: string }> = {
    Amherst: { banner: '🦣 AMHERST MAMMOTHS', bgGradient: 'from-purple-900 via-purple-800 to-purple-900', accentColor: 'purple', emoji: '🦣', mascot: 'Mammoths', colors: 'purple-500' },
    Williams: { banner: '🐄 WILLIAMS EPHS', bgGradient: 'from-blue-900 via-blue-800 to-indigo-900', accentColor: 'blue', emoji: '🐄', mascot: 'Ephs', colors: 'blue-500' },
    Middlebury: { banner: '🐆 MIDDLEBURY PANTHERS', bgGradient: 'from-blue-900 via-teal-800 to-blue-900', accentColor: 'cyan', emoji: '🐆', mascot: 'Panthers', colors: 'teal-500' },
    Tufts: { banner: '🐘 TUFTS JUMBOS', bgGradient: 'from-yellow-900 via-amber-800 to-yellow-900', accentColor: 'yellow', emoji: '🐘', mascot: 'Jumbos', colors: 'amber-500' },
    Bowdoin: { banner: '🐻‍❄️ BOWDOIN POLAR BEARS', bgGradient: 'from-cyan-900 via-blue-900 to-cyan-900', accentColor: 'cyan', emoji: '🐻‍❄️', mascot: 'Polar Bears', colors: 'cyan-500' },
    Bates: { banner: '🐱 BATES BOBCATS', bgGradient: 'from-red-900 via-red-800 to-red-900', accentColor: 'red', emoji: '🐱', mascot: 'Bobcats', colors: 'red-500' },
    Colby: { banner: '🫏 COLBY MULES', bgGradient: 'from-blue-900 via-slate-800 to-blue-900', accentColor: 'slate', emoji: '🫏', mascot: 'Mules', colors: 'slate-500' },
    Wesleyan: { banner: '🔴 WESLEYAN CARDINALS', bgGradient: 'from-red-900 via-orange-800 to-red-900', accentColor: 'red', emoji: '🔴', mascot: 'Cardinals', colors: 'red-500' },
    Hamilton: { banner: '🗽 HAMILTON CONTINENTALS', bgGradient: 'from-orange-900 via-amber-800 to-orange-900', accentColor: 'orange', emoji: '🗽', mascot: 'Continentals', colors: 'orange-500' },
    Trinity: { banner: '🐔 TRINITY BANTAMS', bgGradient: 'from-blue-950 via-indigo-900 to-blue-950', accentColor: 'indigo', emoji: '🐔', mascot: 'Bantams', colors: 'indigo-500' },
    'Conn College': { banner: '🐫 CONN COLLEGE CAMELS', bgGradient: 'from-amber-900 via-yellow-800 to-amber-900', accentColor: 'amber', emoji: '🐫', mascot: 'Camels', colors: 'amber-500' }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-900 text-white overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 border-b border-slate-700 px-6 py-4 flex justify-between items-center shadow-lg">
        <div>
          <h1 className="text-2xl font-black">🏈 NESCAC Hub</h1>
          <p className="text-xs text-slate-400">College Athletics Community</p>
        </div>
        <button
          onClick={() => setShowResearchDashboard(true)}
          className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-lg font-semibold text-sm hover:shadow-lg transition-all hover:from-blue-500 hover:to-blue-600"
        >
          📊 Community Insights
        </button>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        <LeftSidebar
          schools={SCHOOLS}
          selectedSchool={selectedSchool}
          onSelectSchool={setSelectedSchool}
          username={username}
          onUsernameChange={setUsername}
          gameThreads={GAME_THREADS}
          selectedThread={gameThread}
          onSelectThread={(thread) => {
            setGameThread(thread);
            setCurrentView('threads');
          }}
          commentCount={(threadComments[gameThread] || []).length}
          onNavigateToSubreddit={handleNavigateToSubreddit}
          onOpenProfile={() => {
            setTempProfile(userProfile);
            setShowProfileModal(true);
          }}
          userProfileComplete={userProfile.profileComplete}
        />

        {currentView === 'threads' ? (
          <div className="flex-1 flex flex-col">
            {/* Navigation Tabs */}
            <div className="border-b border-slate-700 bg-slate-800/50 px-6 py-3 flex gap-2">
              <button
                onClick={() => setMainTab('feed')}
                className={`px-4 py-2 rounded font-semibold text-sm transition-all ${
                  mainTab === 'feed'
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                📰 Feed
              </button>
              <button
                onClick={() => setMainTab('brackets')}
                className={`px-4 py-2 rounded font-semibold text-sm transition-all ${
                  mainTab === 'brackets'
                    ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                🏆 Brackets
              </button>
              <button
                onClick={() => setMainTab('merch')}
                className={`px-4 py-2 rounded font-semibold text-sm transition-all ${
                  mainTab === 'merch'
                    ? 'bg-gradient-to-r from-gold-600 to-yellow-600 text-black'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                🛍️ Merch
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 flex overflow-hidden">
              {mainTab === 'feed' && (
                <CenterFeed
                  ref={feedRef}
                  comments={threadComments[gameThread] || []}
                  gameThread={gameThread}
                  selectedSchool={selectedSchool}
                  username={username}
                  ownedItems={ownedItems}
                  onAddComment={handleAddComment}
                  onUpvote={handleUpvote}
                  upvotedComments={upvotedComments}
                />
              )}
              {mainTab === 'brackets' && (
                <TournamentBrackets
                  onSubmit={handleBracketSubmit}
                  submitted={bracketSubmitted}
                />
              )}
              {mainTab === 'merch' && (
                <MerchStore
                  userBucks={userBucks}
                  onPurchase={handleMerchPurchase}
                  ownedItems={ownedItems}
                />
              )}
            </div>
          </div>
        ) : currentView === 'subreddit' && selectedSubreddit ? (
          <SubredditViewWrapper
            school={selectedSubreddit}
            onBack={() => setCurrentView('threads')}
          />
        ) : currentView === 'all' ? (
          <AllFeedView
            schools={SCHOOLS}
            onBack={() => setCurrentView('threads')}
          />
        ) : null}

        <RightSidebar
          userBucks={userBucks}
          onBuyItem={handleBuyItem}
          onPlayTrivia={handlePlayTrivia}
          onPlaceWager={handlePlaceWager}
          onRedeemItem={handleRedeemItem}
          ownedItems={ownedItems}
          activeWagers={activeWagers}
          dailyStreak={dailyStreak}
        />
      </div>

      {/* Profile Modal */}
      {showProfileModal && <EnhancedProfileModal />}

      {/* Market Research Dashboard Modal */}
      {showResearchDashboard && (
        <MarketResearchDashboard
          onClose={() => setShowResearchDashboard(false)}
          onGenerateReport={generateMarketResearchReport}
          researchLoading={researchLoading}
          researchReport={researchReport}
          datasetStats={datasetStats}
          focusGroupQuestion={focusGroupQuestion}
          onFocusGroupQuestionChange={setFocusGroupQuestion}
          onRunFocusGroup={runSyntheticFocusGroup}
          focusGroupLoading={focusGroupLoading}
          focusGroupResponses={focusGroupResponses}
          usdcPaidOut={usdcPaidOut}
          onClaimReward={claimFocusGroupReward}
        />
      )}
    </div>
  );
}
