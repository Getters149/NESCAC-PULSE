(()=>{"use strict";module.exports=["[project]/src/app/page.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$LeftSidebar$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/LeftSidebar.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$CenterFeed$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/CenterFeed.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$RightSidebar$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/RightSidebar.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$SubredditViewWrapper$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/SubredditViewWrapper.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$AllFeedView$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/AllFeedView.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$MarketResearchDashboard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/MarketResearchDashboard.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$TournamentBrackets$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/TournamentBrackets.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$MerchStore$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/MerchStore.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataManager$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/dataManager.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
;
;
;
;
function Home() {
    const [selectedSchool, setSelectedSchool] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [username, setUsername] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [userBucks, setUserBucks] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(100);
    const [threadComments, setThreadComments] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const [gameThread, setGameThread] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('Amherst vs. Williams Rivalry Thread');
    const [upvotedComments, setUpvotedComments] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(new Set());
    const [ownedItems, setOwnedItems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [gameThreadData, setGameThreadData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const [activeWagers, setActiveWagers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [dailyStreak, setDailyStreak] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(1);
    const [currentView, setCurrentView] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('threads');
    const [selectedSubreddit, setSelectedSubreddit] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [showResearchDashboard, setShowResearchDashboard] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [researchReport, setResearchReport] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [researchLoading, setResearchLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [mainTab, setMainTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('feed');
    const [merchPurchases, setMerchPurchases] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [userBracketSubmission, setUserBracketSubmission] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    // User Profile Data
    const [userProfile, setUserProfile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        username: '',
        school: '',
        graduationYear: '',
        primaryRole: '',
        instagram: '',
        twitter: '',
        tiktok: '',
        walletAddress: '',
        profileComplete: false
    });
    const [showProfileModal, setShowProfileModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [tempProfile, setTempProfile] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        ...userProfile
    });
    // Brackets
    const [showBracketsTab, setShowBracketsTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [userBracket, setUserBracket] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [bracketSubmitted, setBracketSubmitted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [focusGroupQuestion, setFocusGroupQuestion] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [focusGroupResponses, setFocusGroupResponses] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [focusGroupLoading, setFocusGroupLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [usdcPaidOut, setUsdcPaidOut] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const feedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Dataset tracking
    const [datasetStats, setDatasetStats] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    // Load dataset stats on mount
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const stats = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataManager$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].getStatsForDisplay();
        setDatasetStats(stats);
    }, []);
    // Update dataset stats when new data is added
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        // Whenever threadComments changes (new posts/comments), update stats
        const stats = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataManager$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].getStatsForDisplay();
        setDatasetStats(stats);
    }, [
        threadComments
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        // When profile is saved, track it
        if (userProfile.profileComplete && userProfile.username) {
            const liveProfile = {
                id: `live_${userProfile.username}`,
                username: userProfile.username,
                school: userProfile.school,
                graduationYear: userProfile.graduationYear,
                primaryRole: userProfile.primaryRole,
                avatar: '👤'
            };
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataManager$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].addLiveProfile(liveProfile);
            const stats = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataManager$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].getStatsForDisplay();
            setDatasetStats(stats);
        }
    }, [
        userProfile.profileComplete
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        // When bracket is submitted, track it
        if (bracketSubmitted && userBracket) {
            const liveBracket = {
                id: `live_bracket_${Date.now()}`,
                userId: `user_${username}`,
                username: username,
                school: selectedSchool || 'Unknown',
                graduationYear: userProfile.graduationYear || 2026,
                sport: 'Basketball',
                predictions: [],
                submitTime: Date.now()
            };
            __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataManager$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].addLiveBracket(liveBracket);
            const stats = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataManager$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].getStatsForDisplay();
            setDatasetStats(stats);
        }
    }, [
        bracketSubmitted
    ]);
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
        'Conn College'
    ];
    const GAME_THREADS = [
        'Amherst vs. Williams Rivalry Thread',
        'NESCAC Hockey & Roster Wire',
        'Basketball Championship Predictions',
        'Football Week 10 Discussion',
        'Cross Country Championship Live Chat'
    ];
    const threadCommentsData = {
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
            }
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
            }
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
            }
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
            }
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
            }
        ]
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        setThreadComments(threadCommentsData);
    }, []);
    const handleAddComment = async (message)=>{
        if (!message.trim() || !selectedSchool || !username) return;
        // Reward for adding substantive comment
        if (message.trim().length > 10) {
            setUserBucks((prev)=>prev + 5);
        }
        setGameThreadData((prev)=>({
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
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        query: message.replace('@NESCACBot', '').trim()
                    })
                });
                const data = await response.json();
                const botComment = {
                    id: Date.now().toString(),
                    author: '@NESCACBot',
                    school: 'NESCAC',
                    badge: '🤖',
                    content: data.response,
                    upvotes: 0,
                    timestamp: 'now',
                    avatar: '🤖',
                    isBot: true,
                    createdAt: Date.now()
                };
                setThreadComments((prev)=>({
                        ...prev,
                        [gameThread]: [
                            botComment,
                            ...prev[gameThread] || []
                        ]
                    }));
            } catch (error) {
                console.error('Error calling NESCACBot:', error);
            }
        } else {
            const newComment = {
                id: Date.now().toString(),
                author: username,
                school: selectedSchool,
                content: message,
                upvotes: 0,
                timestamp: 'now',
                avatar: '👤',
                items: ownedItems.length > 0 ? ownedItems : undefined,
                createdAt: Date.now()
            };
            setThreadComments((prev)=>({
                    ...prev,
                    [gameThread]: [
                        newComment,
                        ...prev[gameThread] || []
                    ]
                }));
        }
    };
    const handleUpvote = (commentId)=>{
        if (upvotedComments.has(commentId)) {
            setUpvotedComments((prev)=>{
                const newSet = new Set(prev);
                newSet.delete(commentId);
                return newSet;
            });
            setThreadComments((prev)=>({
                    ...prev,
                    [gameThread]: (prev[gameThread] || []).map((c)=>c.id === commentId ? {
                            ...c,
                            upvotes: c.upvotes - 1
                        } : c)
                }));
        } else {
            // Small reward for engaging with content
            setUserBucks((prev)=>prev + 2);
            setUpvotedComments((prev)=>new Set(prev).add(commentId));
            setThreadComments((prev)=>({
                    ...prev,
                    [gameThread]: (prev[gameThread] || []).map((c)=>c.id === commentId ? {
                            ...c,
                            upvotes: c.upvotes + 1
                        } : c)
                }));
        }
    };
    const handlePlayTrivia = async (answer, questionId)=>{
        try {
            const response = await fetch('/api/trivia', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    answer,
                    questionId
                })
            });
            const data = await response.json();
            console.log('Trivia response:', data);
            if (data.correct) {
                const baseReward = 50;
                const streakBonus = Math.floor((dailyStreak - 1) * 10);
                const totalReward = baseReward + streakBonus;
                setUserBucks((prev)=>prev + totalReward);
                setDailyStreak((prev)=>prev + 1);
                const message = dailyStreak > 1 ? `🎉 Correct! +${totalReward} Bucks! 🔥 ${dailyStreak}x Streak Bonus!` : `🎉 Correct! +${totalReward} NESCAC Bucks!`;
                return {
                    correct: true,
                    message
                };
            }
            setDailyStreak(1);
            return {
                correct: false,
                message: data.message || `❌ ${data.correctAnswer ? `Wrong answer. It's ${data.correctAnswer}` : 'Wrong answer. Try again!'}`
            };
        } catch (error) {
            console.error('Error playing trivia:', error);
            return {
                correct: false,
                message: '❌ Error. Try again!'
            };
        }
    };
    const handleBuyItem = (itemName, cost)=>{
        if (userBucks >= cost) {
            setUserBucks((prev)=>prev - cost);
            setOwnedItems([
                ...ownedItems,
                itemName
            ]);
        }
    };
    const handlePlaceWager = async (gameId, prediction, amount)=>{
        if (userBucks < amount) {
            return {
                message: '❌ Insufficient funds'
            };
        }
        try {
            const response = await fetch('/api/wagers', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    gameId,
                    prediction,
                    amount,
                    userId: username || 'guest'
                })
            });
            const data = await response.json();
            if (data.wager) {
                setUserBucks((prev)=>prev - amount);
                const wagerWithResult = {
                    ...data.wager,
                    won: Math.random() > 0.5
                };
                setActiveWagers([
                    ...activeWagers,
                    wagerWithResult
                ]);
                // Auto-resolve wager after 3 seconds
                setTimeout(()=>{
                    if (wagerWithResult.won) {
                        const winnings = Math.floor(amount * 1.5); // 50% return on wager
                        setUserBucks((prev)=>prev + winnings);
                    }
                }, 3000);
                return data;
            }
            return {
                message: data.error
            };
        } catch (error) {
            console.error('Error placing wager:', error);
            return {
                message: '❌ Error placing wager'
            };
        }
    };
    const handleRedeemItem = (itemId, cost)=>{
        if (userBucks >= cost) {
            setUserBucks((prev)=>prev - cost);
            setOwnedItems([
                ...ownedItems,
                itemId
            ]);
        }
    };
    const handleMerchPurchase = (item, remainingBucks)=>{
        setUserBucks(remainingBucks);
        setMerchPurchases([
            ...merchPurchases,
            {
                ...item,
                timestamp: Date.now()
            }
        ]);
        setOwnedItems([
            ...ownedItems,
            item.id
        ]);
    };
    const handleBracketSubmit = (bracket)=>{
        setUserBracketSubmission(bracket);
        setBracketSubmitted(true);
        setUserBucks((prev)=>prev + 100);
    };
    const handleNavigateToSubreddit = (school)=>{
        if (school === 'all') {
            setCurrentView('all');
            setSelectedSubreddit(null);
        } else {
            setCurrentView('subreddit');
            setSelectedSubreddit(school);
        }
    };
    const generateMarketResearchReport = async ()=>{
        setResearchLoading(true);
        try {
            // Collect all data from the app
            const allPosts = Object.values(threadComments).flat();
            const schoolFlairDistribution = SCHOOLS.reduce((acc, school)=>({
                    ...acc,
                    [school]: selectedSchool === school ? 1 : 0
                }), {});
            const appData = {
                totalPosts: allPosts.length,
                totalComments: allPosts.reduce((sum, post)=>sum + (post.comments?.length || 0), 0),
                userBucks,
                activeWagers: activeWagers.length,
                schoolDistribution: schoolFlairDistribution,
                topPosts: allPosts.slice(0, 5).map((p)=>({
                        headline: p.headline || p.author,
                        upvotes: p.upvotes || 0
                    }))
            };
            const response = await fetch('/api/market-research', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    query: 'Generate a market research brief for NESCAC athletic departments based on student community sentiment',
                    appData
                })
            });
            const data = await response.json();
            setResearchReport(data.report);
        } catch (error) {
            console.error('Error generating research report:', error);
            setResearchReport({
                sentiment: 'Error generating report',
                topics: [],
                insights: [],
                recommendations: []
            });
        }
        setResearchLoading(false);
    };
    const runSyntheticFocusGroup = async ()=>{
        if (!focusGroupQuestion.trim()) return;
        setFocusGroupLoading(true);
        try {
            const response = await fetch('/api/focus-group', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    question: focusGroupQuestion,
                    schools: SCHOOLS
                })
            });
            const data = await response.json();
            setFocusGroupResponses(data.responses);
        } catch (error) {
            console.error('Error running focus group:', error);
            setFocusGroupResponses([
                {
                    school: 'Error',
                    response: 'Failed to generate focus group responses'
                }
            ]);
        }
        setFocusGroupLoading(false);
    };
    const claimFocusGroupReward = async ()=>{
        if (usdcPaidOut >= 0.10) {
            alert('You have reached the maximum reward cap of $0.10 USDC');
            return;
        }
        setUsdcPaidOut((prev)=>Math.min(prev + 0.05, 0.10));
        alert('✅ $0.05 USDC claimed! (Max claim: $0.10)');
    };
    const handleSaveProfile = ()=>{
        if (!tempProfile.username || !tempProfile.school || !tempProfile.graduationYear || !tempProfile.primaryRole) {
            alert('Please fill in all required fields');
            return;
        }
        const isNewProfile = !userProfile.profileComplete;
        setUserProfile({
            ...tempProfile,
            profileComplete: true
        });
        setShowProfileModal(false);
        setUsername(tempProfile.username);
        // Award +50 NESCAC Bucks for completing profile
        if (isNewProfile) {
            setUserBucks((prev)=>prev + 50);
            alert('✅ Profile complete! +50 NESCAC Bucks awarded! 🎉');
        }
    };
    const handleSubmitBracket = ()=>{
        if (!userBracket) {
            alert('Please fill out your bracket');
            return;
        }
        setBracketSubmitted(true);
        alert('✅ Bracket submitted! Your predictions are recorded.');
    };
    // Enhanced Profile Modal Component
    const EnhancedProfileModal = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-gradient-to-b from-[#1a0f3a] to-[#0f1a2e] rounded-lg border-2 border-nescac-gold w-full max-w-md p-6 space-y-4 shadow-2xl",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "text-2xl font-black text-nescac-gold",
                        children: "👤 Complete Your Profile"
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 658,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm text-gray-300",
                        children: "+50 NESCAC Bucks bonus for completing!"
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 659,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "block text-sm font-bold text-cyan-300 mb-1",
                                children: "Username *"
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 663,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "text",
                                value: tempProfile.username,
                                onChange: (e)=>setTempProfile({
                                        ...tempProfile,
                                        username: e.target.value
                                    }),
                                placeholder: "e.g., MammothSports",
                                className: "w-full bg-gray-800 text-white px-3 py-2 rounded border border-gray-600 focus:border-nescac-gold outline-none"
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 664,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 662,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "block text-sm font-bold text-cyan-300 mb-1",
                                children: "School *"
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 675,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                value: tempProfile.school,
                                onChange: (e)=>setTempProfile({
                                        ...tempProfile,
                                        school: e.target.value
                                    }),
                                className: "w-full bg-gray-800 text-white px-3 py-2 rounded border border-gray-600 focus:border-nescac-gold outline-none",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "",
                                        children: "Select School"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 681,
                                        columnNumber: 13
                                    }, this),
                                    SCHOOLS.map((school)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: school,
                                            children: school
                                        }, school, false, {
                                            fileName: "[project]/src/app/page.tsx",
                                            lineNumber: 683,
                                            columnNumber: 15
                                        }, this))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 676,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 674,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "block text-sm font-bold text-cyan-300 mb-1",
                                children: "Graduation Year *"
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 690,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                value: tempProfile.graduationYear,
                                onChange: (e)=>setTempProfile({
                                        ...tempProfile,
                                        graduationYear: e.target.value
                                    }),
                                className: "w-full bg-gray-800 text-white px-3 py-2 rounded border border-gray-600 focus:border-nescac-gold outline-none",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "",
                                        children: "Select Year"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 696,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "2026",
                                        children: "2026"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 697,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "2027",
                                        children: "2027"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 698,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "2028",
                                        children: "2028"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 699,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "2029",
                                        children: "2029"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 700,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "2030",
                                        children: "2030"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 701,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "Alumni",
                                        children: "Alumni"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 702,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "Faculty",
                                        children: "Faculty"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 703,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 691,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 689,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "block text-sm font-bold text-cyan-300 mb-1",
                                children: "Primary Role *"
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 709,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                value: tempProfile.primaryRole,
                                onChange: (e)=>setTempProfile({
                                        ...tempProfile,
                                        primaryRole: e.target.value
                                    }),
                                className: "w-full bg-gray-800 text-white px-3 py-2 rounded border border-gray-600 focus:border-nescac-gold outline-none",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "",
                                        children: "Select Role"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 715,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "Varsity Athlete",
                                        children: "🏆 Varsity Athlete"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 716,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "Club Athlete",
                                        children: "⚽ Club Athlete"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 717,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "Casual Fan",
                                        children: "👟 Casual Fan"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 718,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "Student Media",
                                        children: "📸 Student Media"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 719,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 710,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 708,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "block text-sm font-bold text-gray-300",
                                children: "Social Handles (Optional)"
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 725,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "text",
                                value: tempProfile.instagram,
                                onChange: (e)=>setTempProfile({
                                        ...tempProfile,
                                        instagram: e.target.value
                                    }),
                                placeholder: "Instagram @handle",
                                className: "w-full bg-gray-800 text-white px-3 py-2 rounded border border-gray-600 focus:border-nescac-gold outline-none text-sm"
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 726,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "text",
                                value: tempProfile.twitter,
                                onChange: (e)=>setTempProfile({
                                        ...tempProfile,
                                        twitter: e.target.value
                                    }),
                                placeholder: "X/Twitter @handle",
                                className: "w-full bg-gray-800 text-white px-3 py-2 rounded border border-gray-600 focus:border-nescac-gold outline-none text-sm"
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 733,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "text",
                                value: tempProfile.tiktok,
                                onChange: (e)=>setTempProfile({
                                        ...tempProfile,
                                        tiktok: e.target.value
                                    }),
                                placeholder: "TikTok @handle",
                                className: "w-full bg-gray-800 text-white px-3 py-2 rounded border border-gray-600 focus:border-nescac-gold outline-none text-sm"
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 740,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "text",
                                value: tempProfile.walletAddress,
                                onChange: (e)=>setTempProfile({
                                        ...tempProfile,
                                        walletAddress: e.target.value
                                    }),
                                placeholder: "0x Wallet Address",
                                className: "w-full bg-gray-800 text-white px-3 py-2 rounded border border-gray-600 focus:border-nescac-gold outline-none text-sm"
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 747,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 724,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-2 pt-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: handleSaveProfile,
                                className: "flex-1 bg-gradient-to-r from-orange-600 to-orange-500 text-white font-bold px-4 py-3 rounded hover:from-orange-500 hover:to-orange-400 transition-all shadow-lg",
                                children: "✅ Save Profile & Get +50 Bucks"
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 758,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setShowProfileModal(false),
                                className: "flex-1 bg-gray-700 text-white font-bold px-4 py-3 rounded hover:bg-gray-600",
                                children: "Cancel"
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 764,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 757,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 657,
                columnNumber: 7
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/page.tsx",
            lineNumber: 656,
            columnNumber: 5
        }, this);
    // Brackets Component
    const BracketsHub = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-gradient-to-b from-purple-900/20 to-transparent p-4 rounded-lg border-2 border-purple-500 space-y-4",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                    className: "text-lg font-bold text-purple-300",
                    children: "🏆 NESCAC Post-Season Bracket"
                }, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 778,
                    columnNumber: 7
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-sm text-gray-300",
                    children: "Fill out your 4-team NESCAC tournament predictions!"
                }, void 0, false, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 779,
                    columnNumber: 7
                }, this),
                !bracketSubmitted ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-gray-800/50 p-3 rounded",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs font-bold text-gray-300 mb-2",
                                    children: "Pick Semifinal Winners:"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/page.tsx",
                                    lineNumber: 784,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-2",
                                    children: [
                                        'Amherst vs Williams',
                                        'Middlebury vs Tufts'
                                    ].map((matchup, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                            onChange: (e)=>setUserBracket({
                                                    ...userBracket,
                                                    [idx]: e.target.value
                                                }),
                                            className: "w-full bg-gray-700 text-white px-2 py-1 rounded text-xs border border-gray-600 focus:border-purple-400",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: "",
                                                    children: matchup
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/page.tsx",
                                                    lineNumber: 792,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: matchup.split(' vs ')[0],
                                                    children: matchup.split(' vs ')[0]
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/page.tsx",
                                                    lineNumber: 793,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: matchup.split(' vs ')[1],
                                                    children: matchup.split(' vs ')[1]
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/page.tsx",
                                                    lineNumber: 794,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, idx, true, {
                                            fileName: "[project]/src/app/page.tsx",
                                            lineNumber: 787,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/app/page.tsx",
                                    lineNumber: 785,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 783,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: handleSubmitBracket,
                            className: "w-full bg-gradient-to-r from-purple-600 to-purple-500 text-white font-bold px-4 py-2 rounded hover:from-purple-500 hover:to-purple-400 transition-all",
                            children: "📤 Submit Bracket"
                        }, void 0, false, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 799,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 782,
                    columnNumber: 9
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-green-900/20 p-3 rounded border border-green-600 text-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-sm font-bold text-green-300",
                            children: "✅ Bracket Submitted!"
                        }, void 0, false, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 808,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xs text-gray-300 mt-1",
                            children: "Your predictions are locked in."
                        }, void 0, false, {
                            fileName: "[project]/src/app/page.tsx",
                            lineNumber: 809,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/page.tsx",
                    lineNumber: 807,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/page.tsx",
            lineNumber: 777,
            columnNumber: 5
        }, this);
    // Market Research Dashboard Component
    // School theme data
    const schoolThemes = {
        Amherst: {
            banner: '🦣 AMHERST MAMMOTHS',
            bgGradient: 'from-purple-900 via-purple-800 to-purple-900',
            accentColor: 'purple',
            emoji: '🦣',
            mascot: 'Mammoths',
            colors: 'purple-500'
        },
        Williams: {
            banner: '🐄 WILLIAMS EPHS',
            bgGradient: 'from-blue-900 via-blue-800 to-indigo-900',
            accentColor: 'blue',
            emoji: '🐄',
            mascot: 'Ephs',
            colors: 'blue-500'
        },
        Middlebury: {
            banner: '🐆 MIDDLEBURY PANTHERS',
            bgGradient: 'from-blue-900 via-teal-800 to-blue-900',
            accentColor: 'cyan',
            emoji: '🐆',
            mascot: 'Panthers',
            colors: 'teal-500'
        },
        Tufts: {
            banner: '🐘 TUFTS JUMBOS',
            bgGradient: 'from-yellow-900 via-amber-800 to-yellow-900',
            accentColor: 'yellow',
            emoji: '🐘',
            mascot: 'Jumbos',
            colors: 'amber-500'
        },
        Bowdoin: {
            banner: '🐻‍❄️ BOWDOIN POLAR BEARS',
            bgGradient: 'from-cyan-900 via-blue-900 to-cyan-900',
            accentColor: 'cyan',
            emoji: '🐻‍❄️',
            mascot: 'Polar Bears',
            colors: 'cyan-500'
        },
        Bates: {
            banner: '🐱 BATES BOBCATS',
            bgGradient: 'from-red-900 via-red-800 to-red-900',
            accentColor: 'red',
            emoji: '🐱',
            mascot: 'Bobcats',
            colors: 'red-500'
        },
        Colby: {
            banner: '🫏 COLBY MULES',
            bgGradient: 'from-blue-900 via-slate-800 to-blue-900',
            accentColor: 'slate',
            emoji: '🫏',
            mascot: 'Mules',
            colors: 'slate-500'
        },
        Wesleyan: {
            banner: '🔴 WESLEYAN CARDINALS',
            bgGradient: 'from-red-900 via-orange-800 to-red-900',
            accentColor: 'red',
            emoji: '🔴',
            mascot: 'Cardinals',
            colors: 'red-500'
        },
        Hamilton: {
            banner: '🗽 HAMILTON CONTINENTALS',
            bgGradient: 'from-orange-900 via-amber-800 to-orange-900',
            accentColor: 'orange',
            emoji: '🗽',
            mascot: 'Continentals',
            colors: 'orange-500'
        },
        Trinity: {
            banner: '🐔 TRINITY BANTAMS',
            bgGradient: 'from-blue-950 via-indigo-900 to-blue-950',
            accentColor: 'indigo',
            emoji: '🐔',
            mascot: 'Bantams',
            colors: 'indigo-500'
        },
        'Conn College': {
            banner: '🐫 CONN COLLEGE CAMELS',
            bgGradient: 'from-amber-900 via-yellow-800 to-amber-900',
            accentColor: 'amber',
            emoji: '🐫',
            mascot: 'Camels',
            colors: 'amber-500'
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col h-screen bg-slate-900 text-white overflow-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-gradient-to-r from-slate-800 to-slate-900 border-b border-slate-700 px-6 py-4 flex justify-between items-center shadow-lg",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "text-2xl font-black",
                                children: "🏈 NESCAC Hub"
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 837,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs text-slate-400",
                                children: "College Athletics Community"
                            }, void 0, false, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 838,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 836,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setShowResearchDashboard(true),
                        className: "bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-lg font-semibold text-sm hover:shadow-lg transition-all hover:from-blue-500 hover:to-blue-600",
                        children: "📊 Community Insights"
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 840,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 835,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex flex-1 overflow-hidden",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$LeftSidebar$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        schools: SCHOOLS,
                        selectedSchool: selectedSchool,
                        onSelectSchool: setSelectedSchool,
                        username: username,
                        onUsernameChange: setUsername,
                        gameThreads: GAME_THREADS,
                        selectedThread: gameThread,
                        onSelectThread: (thread)=>{
                            setGameThread(thread);
                            setCurrentView('threads');
                        },
                        commentCount: (threadComments[gameThread] || []).length,
                        onNavigateToSubreddit: handleNavigateToSubreddit,
                        onOpenProfile: ()=>{
                            setTempProfile(userProfile);
                            setShowProfileModal(true);
                        },
                        userProfileComplete: userProfile.profileComplete
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 850,
                        columnNumber: 9
                    }, this),
                    currentView === 'threads' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 flex flex-col",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "border-b border-slate-700 bg-slate-800/50 px-6 py-3 flex gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setMainTab('feed'),
                                        className: `px-4 py-2 rounded font-semibold text-sm transition-all ${mainTab === 'feed' ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white' : 'text-slate-400 hover:text-white'}`,
                                        children: "📰 Feed"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 875,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setMainTab('brackets'),
                                        className: `px-4 py-2 rounded font-semibold text-sm transition-all ${mainTab === 'brackets' ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white' : 'text-slate-400 hover:text-white'}`,
                                        children: "🏆 Brackets"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 885,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setMainTab('merch'),
                                        className: `px-4 py-2 rounded font-semibold text-sm transition-all ${mainTab === 'merch' ? 'bg-gradient-to-r from-gold-600 to-yellow-600 text-black' : 'text-slate-400 hover:text-white'}`,
                                        children: "🛍️ Merch"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 895,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 874,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-1 flex overflow-hidden",
                                children: [
                                    mainTab === 'feed' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$CenterFeed$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        ref: feedRef,
                                        comments: threadComments[gameThread] || [],
                                        gameThread: gameThread,
                                        selectedSchool: selectedSchool,
                                        username: username,
                                        ownedItems: ownedItems,
                                        onAddComment: handleAddComment,
                                        onUpvote: handleUpvote,
                                        upvotedComments: upvotedComments
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 910,
                                        columnNumber: 17
                                    }, this),
                                    mainTab === 'brackets' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$TournamentBrackets$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        onSubmit: handleBracketSubmit,
                                        submitted: bracketSubmitted
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 923,
                                        columnNumber: 17
                                    }, this),
                                    mainTab === 'merch' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$MerchStore$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        userBucks: userBucks,
                                        onPurchase: handleMerchPurchase,
                                        ownedItems: ownedItems
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/page.tsx",
                                        lineNumber: 929,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/page.tsx",
                                lineNumber: 908,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 872,
                        columnNumber: 11
                    }, this) : currentView === 'subreddit' && selectedSubreddit ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$SubredditViewWrapper$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        school: selectedSubreddit,
                        onBack: ()=>setCurrentView('threads')
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 938,
                        columnNumber: 11
                    }, this) : currentView === 'all' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$AllFeedView$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        schools: SCHOOLS,
                        onBack: ()=>setCurrentView('threads')
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 943,
                        columnNumber: 11
                    }, this) : null,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$RightSidebar$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                        userBucks: userBucks,
                        onBuyItem: handleBuyItem,
                        onPlayTrivia: handlePlayTrivia,
                        onPlaceWager: handlePlaceWager,
                        onRedeemItem: handleRedeemItem,
                        ownedItems: ownedItems,
                        activeWagers: activeWagers,
                        dailyStreak: dailyStreak
                    }, void 0, false, {
                        fileName: "[project]/src/app/page.tsx",
                        lineNumber: 949,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 849,
                columnNumber: 7
            }, this),
            showProfileModal && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(EnhancedProfileModal, {}, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 962,
                columnNumber: 28
            }, this),
            showResearchDashboard && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$MarketResearchDashboard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                onClose: ()=>setShowResearchDashboard(false),
                onGenerateReport: generateMarketResearchReport,
                researchLoading: researchLoading,
                researchReport: researchReport,
                datasetStats: datasetStats,
                focusGroupQuestion: focusGroupQuestion,
                onFocusGroupQuestionChange: setFocusGroupQuestion,
                onRunFocusGroup: runSyntheticFocusGroup,
                focusGroupLoading: focusGroupLoading,
                focusGroupResponses: focusGroupResponses,
                usdcPaidOut: usdcPaidOut,
                onClaimReward: claimFocusGroupReward
            }, void 0, false, {
                fileName: "[project]/src/app/page.tsx",
                lineNumber: 966,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/page.tsx",
        lineNumber: 833,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/AllFeedView.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>AllFeedView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$PostDiscussion$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/PostDiscussion.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
function AllFeedView({ schools, onBack, schoolThemes = {} }) {
    const [posts, setPosts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [selectedPost, setSelectedPost] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [userUpvotes, setUserUpvotes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(new Set());
    const [userDownvotes, setUserDownvotes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(new Set());
    const [sortBy, setSortBy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('hot');
    const [showCreatePost, setShowCreatePost] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [newPostTitle, setNewPostTitle] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [newPostSchool, setNewPostSchool] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(schools[0]);
    const defaultThemes = {
        Amherst: {
            emoji: '🦣'
        },
        Williams: {
            emoji: '🐄'
        },
        Middlebury: {
            emoji: '🐆'
        },
        Tufts: {
            emoji: '🐘'
        },
        Bowdoin: {
            emoji: '🐻‍❄️'
        },
        Bates: {
            emoji: '🐱'
        },
        Colby: {
            emoji: '🫏'
        },
        Wesleyan: {
            emoji: '🔴'
        },
        Hamilton: {
            emoji: '🗽'
        },
        Trinity: {
            emoji: '🐔'
        },
        'Conn College': {
            emoji: '🐫'
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const fetchPosts = async ()=>{
            try {
                const allPosts = [];
                const response = await fetch('/api/sports-data', {
                    method: 'POST'
                });
                const data = await response.json();
                for (const sport of data.sports){
                    const r = await fetch(`/api/sports-data?sport=${sport}`);
                    const d = await r.json();
                    allPosts.push(...d.news || []);
                }
                setPosts(allPosts.sort((a, b)=>b.upvotes - a.upvotes));
                setLoading(false);
            } catch (error) {
                setPosts(generateAllMockPosts());
                setLoading(false);
            }
        };
        fetchPosts();
    }, []);
    const generateAllMockPosts = ()=>{
        return [
            {
                id: '1',
                headline: 'Williams Football Dominates Conference',
                school: 'Williams',
                timestamp: '1 hour ago',
                upvotes: 892,
                comments: [
                    {
                        id: 'c1',
                        author: 'Fan',
                        school: 'Williams',
                        content: 'Amazing game!',
                        upvotes: 45,
                        timestamp: '50 mins ago',
                        avatar: '👤'
                    }
                ]
            },
            {
                id: '2',
                headline: 'Amherst Basketball on Hot Streak',
                school: 'Amherst',
                timestamp: '2 hours ago',
                upvotes: 756,
                comments: [
                    {
                        id: 'c2',
                        author: 'Coach',
                        school: 'Amherst',
                        content: 'Incredible performance',
                        upvotes: 32,
                        timestamp: '1 hour ago',
                        avatar: '👤'
                    }
                ]
            },
            {
                id: '3',
                headline: 'Middlebury XC Championship Run',
                school: 'Middlebury',
                timestamp: '3 hours ago',
                upvotes: 634,
                comments: []
            },
            {
                id: '4',
                headline: 'Bowdoin Hockey Playoff Preview',
                school: 'Bowdoin',
                timestamp: '4 hours ago',
                upvotes: 523,
                comments: [
                    {
                        id: 'c3',
                        author: 'Analyst',
                        school: 'Bowdoin',
                        content: 'Strong team this year',
                        upvotes: 28,
                        timestamp: '2 hours ago',
                        avatar: '👤'
                    }
                ]
            },
            {
                id: '5',
                headline: 'Tufts Soccer Season Recap',
                school: 'Tufts',
                timestamp: '5 hours ago',
                upvotes: 445,
                comments: []
            }
        ];
    };
    const handleUpvote = (postId)=>{
        if (userDownvotes.has(postId)) {
            setUserDownvotes((prev)=>{
                const newSet = new Set(prev);
                newSet.delete(postId);
                return newSet;
            });
        }
        if (userUpvotes.has(postId)) {
            setUserUpvotes((prev)=>{
                const newSet = new Set(prev);
                newSet.delete(postId);
                return newSet;
            });
            setPosts((prev)=>prev.map((p)=>p.id === postId ? {
                        ...p,
                        upvotes: p.upvotes - 1
                    } : p));
        } else {
            setUserUpvotes((prev)=>new Set(prev).add(postId));
            setPosts((prev)=>prev.map((p)=>p.id === postId ? {
                        ...p,
                        upvotes: p.upvotes + 1
                    } : p));
        }
    };
    const handleDownvote = (postId)=>{
        if (userUpvotes.has(postId)) {
            setUserUpvotes((prev)=>{
                const newSet = new Set(prev);
                newSet.delete(postId);
                return newSet;
            });
        }
        if (userDownvotes.has(postId)) {
            setUserDownvotes((prev)=>{
                const newSet = new Set(prev);
                newSet.delete(postId);
                return newSet;
            });
            setPosts((prev)=>prev.map((p)=>p.id === postId ? {
                        ...p,
                        upvotes: p.upvotes + 1
                    } : p));
        } else {
            setUserDownvotes((prev)=>new Set(prev).add(postId));
            setPosts((prev)=>prev.map((p)=>p.id === postId ? {
                        ...p,
                        upvotes: p.upvotes - 1
                    } : p));
        }
    };
    const handleCreatePost = ()=>{
        if (!newPostTitle.trim()) return;
        const post = {
            id: `all-${Date.now()}`,
            headline: newPostTitle,
            school: newPostSchool,
            timestamp: 'now',
            upvotes: 1,
            comments: [],
            createdAt: Date.now()
        };
        setPosts([
            post,
            ...posts
        ]);
        setNewPostTitle('');
        setShowCreatePost(false);
        setUserUpvotes((prev)=>new Set(prev).add(post.id));
    };
    const getSortedPosts = ()=>{
        const sorted = [
            ...posts
        ];
        if (sortBy === 'hot') {
            return sorted.sort((a, b)=>b.upvotes - a.upvotes);
        } else if (sortBy === 'new') {
            return sorted.sort((a, b)=>(b.createdAt || 0) - (a.createdAt || 0));
        } else if (sortBy === 'top') {
            return sorted.sort((a, b)=>b.upvotes - a.upvotes);
        }
        return sorted;
    };
    if (loading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex-1 flex items-center justify-center bg-[#0f1419] text-gray-400",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: "Loading r/all..."
            }, void 0, false, {
                fileName: "[project]/src/components/AllFeedView.tsx",
                lineNumber: 144,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/AllFeedView.tsx",
            lineNumber: 143,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex-1 flex flex-col bg-[#0f1419] border-r border-gray-700 overflow-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-gradient-to-r from-orange-900 via-purple-900 to-blue-900 p-6 border-b-4 border-nescac-gold",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-4 mb-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: onBack,
                                className: "text-2xl text-white hover:text-gray-200 transition-colors",
                                children: "←"
                            }, void 0, false, {
                                fileName: "[project]/src/components/AllFeedView.tsx",
                                lineNumber: 153,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        className: "text-4xl font-black text-white drop-shadow-lg",
                                        children: "🌍 r/all"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/AllFeedView.tsx",
                                        lineNumber: 160,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-white/80 mt-1",
                                        children: "All NESCAC Communities • Trending Posts"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/AllFeedView.tsx",
                                        lineNumber: 161,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/AllFeedView.tsx",
                                lineNumber: 159,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/AllFeedView.tsx",
                        lineNumber: 152,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-3 text-xs text-white/90",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "🏆 11 Schools"
                            }, void 0, false, {
                                fileName: "[project]/src/components/AllFeedView.tsx",
                                lineNumber: 165,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "•"
                            }, void 0, false, {
                                fileName: "[project]/src/components/AllFeedView.tsx",
                                lineNumber: 166,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    "📊 ",
                                    posts.length,
                                    " Trending"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/AllFeedView.tsx",
                                lineNumber: 167,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "•"
                            }, void 0, false, {
                                fileName: "[project]/src/components/AllFeedView.tsx",
                                lineNumber: 168,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "⚡ Live"
                            }, void 0, false, {
                                fileName: "[project]/src/components/AllFeedView.tsx",
                                lineNumber: 169,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/AllFeedView.tsx",
                        lineNumber: 164,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/AllFeedView.tsx",
                lineNumber: 151,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-[#1a1f27] p-4 border-b border-gray-700 space-y-3 sticky top-0 z-20",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setShowCreatePost(true),
                        className: "w-full bg-nescac-orange text-black px-4 py-2 rounded font-bold text-sm hover:bg-yellow-400 transition-colors",
                        children: "✍️ Create Post"
                    }, void 0, false, {
                        fileName: "[project]/src/components/AllFeedView.tsx",
                        lineNumber: 174,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-2",
                        children: [
                            'hot',
                            'new',
                            'top'
                        ].map((type)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setSortBy(type),
                                className: `px-4 py-2 rounded font-semibold text-sm transition-all ${sortBy === type ? 'bg-nescac-orange text-black' : 'bg-gray-700 text-white hover:bg-gray-600'}`,
                                children: [
                                    type === 'hot' ? '🔥' : type === 'new' ? '✨' : '⭐',
                                    " ",
                                    type.charAt(0).toUpperCase() + type.slice(1)
                                ]
                            }, type, true, {
                                fileName: "[project]/src/components/AllFeedView.tsx",
                                lineNumber: 182,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/AllFeedView.tsx",
                        lineNumber: 180,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/AllFeedView.tsx",
                lineNumber: 173,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 overflow-y-auto p-4 space-y-3",
                children: getSortedPosts().map((post)=>{
                    const schoolTheme = schoolThemes[post.school] || defaultThemes[post.school] || {
                        emoji: '📰'
                    };
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-[#1a1f27] rounded-lg p-4 border border-gray-700 hover:border-nescac-gold transition-all hover:bg-[#242a32]",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col items-center gap-1 flex-shrink-0",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>handleUpvote(post.id),
                                            className: `text-lg transition-colors ${userUpvotes.has(post.id) ? 'text-nescac-orange' : 'text-gray-500 hover:text-nescac-orange'}`,
                                            children: "⬆️"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/AllFeedView.tsx",
                                            lineNumber: 207,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xs font-bold text-nescac-orange",
                                            children: post.upvotes
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/AllFeedView.tsx",
                                            lineNumber: 215,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>handleDownvote(post.id),
                                            className: `text-lg transition-colors ${userDownvotes.has(post.id) ? 'text-blue-400' : 'text-gray-500 hover:text-blue-400'}`,
                                            children: "⬇️"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/AllFeedView.tsx",
                                            lineNumber: 216,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/AllFeedView.tsx",
                                    lineNumber: 206,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex-1 min-w-0 cursor-pointer",
                                    onClick: ()=>setSelectedPost(post),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-2 mb-1",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-lg",
                                                    children: schoolTheme?.emoji
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/AllFeedView.tsx",
                                                    lineNumber: 227,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-sm font-bold text-white break-words flex-1 hover:text-nescac-orange transition-colors",
                                                    children: post.headline
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/AllFeedView.tsx",
                                                    lineNumber: 228,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/AllFeedView.tsx",
                                            lineNumber: 226,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex gap-2 items-center text-xs text-gray-400 ml-7",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-semibold hover:text-nescac-orange transition-colors",
                                                    children: [
                                                        "r/",
                                                        post.school.toLowerCase().replace(' ', '')
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/AllFeedView.tsx",
                                                    lineNumber: 231,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "•"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/AllFeedView.tsx",
                                                    lineNumber: 232,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: post.timestamp
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/AllFeedView.tsx",
                                                    lineNumber: 233,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/AllFeedView.tsx",
                                            lineNumber: 230,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex gap-3 mt-3 text-xs text-gray-500 ml-7",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: (e)=>{
                                                        e.stopPropagation();
                                                        setSelectedPost(post);
                                                    },
                                                    className: "hover:text-blue-400 transition-colors",
                                                    children: [
                                                        "💬 ",
                                                        post.comments?.length || 0,
                                                        " Comments"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/AllFeedView.tsx",
                                                    lineNumber: 236,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    className: "hover:text-green-400 transition-colors",
                                                    children: "🔄 Share"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/AllFeedView.tsx",
                                                    lineNumber: 245,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    className: "hover:text-purple-400 transition-colors",
                                                    children: "🚩 Report"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/AllFeedView.tsx",
                                                    lineNumber: 248,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/AllFeedView.tsx",
                                            lineNumber: 235,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/AllFeedView.tsx",
                                    lineNumber: 225,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/AllFeedView.tsx",
                            lineNumber: 205,
                            columnNumber: 15
                        }, this)
                    }, post.id, false, {
                        fileName: "[project]/src/components/AllFeedView.tsx",
                        lineNumber: 201,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/AllFeedView.tsx",
                lineNumber: 197,
                columnNumber: 7
            }, this),
            selectedPost && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$PostDiscussion$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                post: {
                    id: selectedPost.id,
                    headline: selectedPost.headline,
                    school: selectedPost.school,
                    timestamp: selectedPost.timestamp,
                    upvotes: selectedPost.upvotes,
                    comments: selectedPost.comments || []
                },
                onClose: ()=>setSelectedPost(null),
                onCommentAdded: (newComment)=>{
                    setPosts((prev)=>prev.map((p)=>p.id === selectedPost.id ? {
                                ...p,
                                comments: [
                                    ...p.comments || [],
                                    newComment
                                ]
                            } : p));
                    setSelectedPost((prev)=>prev ? {
                            ...prev,
                            comments: [
                                ...prev.comments || [],
                                newComment
                            ]
                        } : null);
                }
            }, void 0, false, {
                fileName: "[project]/src/components/AllFeedView.tsx",
                lineNumber: 260,
                columnNumber: 9
            }, this),
            showCreatePost && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-[#1a1f27] rounded-lg border-2 border-nescac-gold w-full max-w-md p-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-xl font-bold text-white mb-4",
                            children: "Create a Post"
                        }, void 0, false, {
                            fileName: "[project]/src/components/AllFeedView.tsx",
                            lineNumber: 288,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mb-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "text-sm font-semibold text-gray-300 mb-2 block",
                                    children: "Choose Community"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/AllFeedView.tsx",
                                    lineNumber: 290,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                    value: newPostSchool,
                                    onChange: (e)=>setNewPostSchool(e.target.value),
                                    className: "w-full bg-gray-800 text-white px-3 py-2 rounded text-sm border border-gray-700 focus:border-nescac-gold outline-none",
                                    children: schools.map((school)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: school,
                                            children: [
                                                "r/",
                                                school.toLowerCase().replace(' ', ''),
                                                " - ",
                                                school
                                            ]
                                        }, school, true, {
                                            fileName: "[project]/src/components/AllFeedView.tsx",
                                            lineNumber: 297,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/AllFeedView.tsx",
                                    lineNumber: 291,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/AllFeedView.tsx",
                            lineNumber: 289,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            type: "text",
                            value: newPostTitle,
                            onChange: (e)=>setNewPostTitle(e.target.value),
                            placeholder: "What's on your mind? Post your thoughts...",
                            className: "w-full bg-gray-800 text-white px-4 py-3 rounded text-sm placeholder-gray-500 outline-none border border-gray-700 focus:border-nescac-gold mb-4 resize-none",
                            onKeyPress: (e)=>e.key === 'Enter' && handleCreatePost()
                        }, void 0, false, {
                            fileName: "[project]/src/components/AllFeedView.tsx",
                            lineNumber: 301,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: handleCreatePost,
                                    disabled: !newPostTitle.trim(),
                                    className: "flex-1 bg-nescac-orange text-black px-4 py-2 rounded font-bold text-sm hover:bg-yellow-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
                                    children: "Post"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/AllFeedView.tsx",
                                    lineNumber: 310,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>{
                                        setShowCreatePost(false);
                                        setNewPostTitle('');
                                    },
                                    className: "flex-1 bg-gray-700 text-white px-4 py-2 rounded font-bold text-sm hover:bg-gray-600 transition-colors",
                                    children: "Cancel"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/AllFeedView.tsx",
                                    lineNumber: 317,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/AllFeedView.tsx",
                            lineNumber: 309,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/AllFeedView.tsx",
                    lineNumber: 287,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/AllFeedView.tsx",
                lineNumber: 286,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-gradient-to-r from-orange-900 via-purple-900 to-blue-900 p-4 border-t-4 border-nescac-gold text-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-white font-bold text-sm",
                    children: "🏈 NESCAC HUB • Where the Rivalry Lives 🏈"
                }, void 0, false, {
                    fileName: "[project]/src/components/AllFeedView.tsx",
                    lineNumber: 332,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/AllFeedView.tsx",
                lineNumber: 331,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/AllFeedView.tsx",
        lineNumber: 150,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/CenterFeed.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
const CenterFeed = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"])(({ comments, gameThread, selectedSchool, username, ownedItems, onAddComment, onUpvote, upvotedComments }, ref)=>{
    const [inputMessage, setInputMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const handleSubmit = ()=>{
        if (inputMessage.trim()) {
            onAddComment(inputMessage);
            setInputMessage('');
        }
    };
    const schoolColors = {
        Amherst: 'text-purple-400',
        Williams: 'text-purple-400',
        Middlebury: 'text-blue-400',
        Tufts: 'text-yellow-400',
        Bowdoin: 'text-cyan-400',
        Bates: 'text-pink-400',
        Colby: 'text-blue-400',
        Wesleyan: 'text-red-400',
        Hamilton: 'text-orange-400',
        Trinity: 'text-blue-400',
        'Conn College': 'text-green-400',
        NESCAC: 'text-yellow-400'
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex-1 flex flex-col bg-gradient-to-b from-[#0a0e27] via-[#0f1419] to-[#1a0f2e] border-r-2 border-cyan-500/50",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-4 border-b border-gray-700 sticky top-0 bg-[#1a1f27]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "text-lg font-bold",
                        children: gameThread
                    }, void 0, false, {
                        fileName: "[project]/src/components/CenterFeed.tsx",
                        lineNumber: 58,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm text-gray-400 mt-1",
                        children: "🔴 LIVE"
                    }, void 0, false, {
                        fileName: "[project]/src/components/CenterFeed.tsx",
                        lineNumber: 59,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/CenterFeed.tsx",
                lineNumber: 57,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: ref,
                className: "flex-1 overflow-y-auto space-y-1 p-4",
                children: comments.map((comment)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "chat-message p-3 rounded bg-gradient-to-r from-gray-900 to-gray-800 hover:from-orange-900/30 hover:to-blue-900/30 border-l-4 border-orange-500/50 hover:border-nescac-gold transition-all shadow-md hover:shadow-lg",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-start gap-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-2xl flex-shrink-0",
                                        children: comment.avatar
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/CenterFeed.tsx",
                                        lineNumber: 70,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex-1 min-w-0",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2 flex-wrap",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "font-bold text-sm",
                                                        children: [
                                                            "@",
                                                            comment.author
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/CenterFeed.tsx",
                                                        lineNumber: 73,
                                                        columnNumber: 21
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    comment.badge && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-sm",
                                                        children: comment.badge
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/CenterFeed.tsx",
                                                        lineNumber: 74,
                                                        columnNumber: 39
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: `text-xs font-semibold ${schoolColors[comment.school]}`,
                                                        children: comment.school
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/CenterFeed.tsx",
                                                        lineNumber: 75,
                                                        columnNumber: 21
                                                    }, ("TURBOPACK compile-time value", void 0)),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-xs text-gray-500",
                                                        children: comment.timestamp
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/CenterFeed.tsx",
                                                        lineNumber: 78,
                                                        columnNumber: 21
                                                    }, ("TURBOPACK compile-time value", void 0))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/CenterFeed.tsx",
                                                lineNumber: 72,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            comment.items && comment.items.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex gap-1 mt-1 flex-wrap",
                                                children: comment.items.map((item, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-xs bg-nescac-orange text-black px-2 py-1 rounded",
                                                        children: item
                                                    }, idx, false, {
                                                        fileName: "[project]/src/components/CenterFeed.tsx",
                                                        lineNumber: 83,
                                                        columnNumber: 25
                                                    }, ("TURBOPACK compile-time value", void 0)))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/CenterFeed.tsx",
                                                lineNumber: 81,
                                                columnNumber: 21
                                            }, ("TURBOPACK compile-time value", void 0)),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-gray-200 mt-1 break-words",
                                                children: comment.content
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/CenterFeed.tsx",
                                                lineNumber: 89,
                                                columnNumber: 19
                                            }, ("TURBOPACK compile-time value", void 0))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/CenterFeed.tsx",
                                        lineNumber: 71,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/CenterFeed.tsx",
                                lineNumber: 69,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center gap-4 mt-2 ml-11",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>onUpvote(comment.id),
                                    className: `upvote-btn flex items-center gap-1 text-xs font-semibold transition-colors ${upvotedComments.has(comment.id) ? 'text-nescac-orange' : 'text-gray-500'}`,
                                    children: [
                                        "⬆️ ",
                                        comment.upvotes
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/CenterFeed.tsx",
                                    lineNumber: 93,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/src/components/CenterFeed.tsx",
                                lineNumber: 92,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, comment.id, true, {
                        fileName: "[project]/src/components/CenterFeed.tsx",
                        lineNumber: 65,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0)))
            }, void 0, false, {
                fileName: "[project]/src/components/CenterFeed.tsx",
                lineNumber: 63,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-4 border-t border-gray-700 bg-[#1a1f27] sticky bottom-0",
                children: selectedSchool && username ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-[#0f1419] p-3 rounded-lg border border-gray-700",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "text",
                                value: inputMessage,
                                onChange: (e)=>setInputMessage(e.target.value),
                                onKeyPress: (e)=>e.key === 'Enter' && handleSubmit(),
                                placeholder: "Type a comment (@NESCACBot for AI insights)...",
                                className: "w-full bg-transparent text-white placeholder-gray-500 outline-none text-sm"
                            }, void 0, false, {
                                fileName: "[project]/src/components/CenterFeed.tsx",
                                lineNumber: 111,
                                columnNumber: 17
                            }, ("TURBOPACK compile-time value", void 0))
                        }, void 0, false, {
                            fileName: "[project]/src/components/CenterFeed.tsx",
                            lineNumber: 110,
                            columnNumber: 15
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: handleSubmit,
                            className: "w-full bg-nescac-orange text-black px-4 py-2 rounded font-semibold text-sm hover:bg-yellow-500 transition-colors",
                            children: "Post Comment"
                        }, void 0, false, {
                            fileName: "[project]/src/components/CenterFeed.tsx",
                            lineNumber: 120,
                            columnNumber: 15
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/CenterFeed.tsx",
                    lineNumber: 109,
                    columnNumber: 13
                }, ("TURBOPACK compile-time value", void 0)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-center p-4 bg-gray-900 rounded text-sm text-gray-400",
                    children: !selectedSchool && !username ? '← Select school & set username to comment' : 'Complete your profile to comment'
                }, void 0, false, {
                    fileName: "[project]/src/components/CenterFeed.tsx",
                    lineNumber: 128,
                    columnNumber: 13
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/src/components/CenterFeed.tsx",
                lineNumber: 107,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/CenterFeed.tsx",
        lineNumber: 55,
        columnNumber: 7
    }, ("TURBOPACK compile-time value", void 0));
});
CenterFeed.displayName = 'CenterFeed';
const __TURBOPACK__default__export__ = CenterFeed;
}),"[project]/src/components/LeftSidebar.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>LeftSidebar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
function LeftSidebar({ schools, selectedSchool, onSelectSchool, username, onUsernameChange, gameThreads, selectedThread, onSelectThread, commentCount = 0, onNavigateToSubreddit, onOpenProfile, userProfileComplete = false }) {
    const [showUsernameModal, setShowUsernameModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [tempUsername, setTempUsername] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(username);
    const [threadActivity, setThreadActivity] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(gameThreads.reduce((acc, thread)=>({
            ...acc,
            [thread]: {
                lastActive: Date.now(),
                isActive: false
            }
        }), {}));
    // Update thread activity when comment count changes
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (commentCount > 0) {
            setThreadActivity((prev)=>({
                    ...prev,
                    [selectedThread]: {
                        lastActive: Date.now(),
                        isActive: true
                    }
                }));
            const timer = setTimeout(()=>{
                setThreadActivity((prev)=>({
                        ...prev,
                        [selectedThread]: {
                            ...prev[selectedThread],
                            isActive: false
                        }
                    }));
            }, 500);
            return ()=>clearTimeout(timer);
        }
    }, [
        commentCount,
        selectedThread
    ]);
    const schoolData = {
        Amherst: {
            mascot: 'Mammoths',
            emoji: '🦣',
            color: 'bg-purple-900',
            displayName: 'Amherst Mammoths'
        },
        Williams: {
            mascot: 'Ephs',
            emoji: '🐄',
            color: 'bg-blue-900',
            displayName: 'Williams Ephs'
        },
        Middlebury: {
            mascot: 'Panthers',
            emoji: '🐆',
            color: 'bg-blue-800',
            displayName: 'Middlebury Panthers'
        },
        Tufts: {
            mascot: 'Jumbos',
            emoji: '🐘',
            color: 'bg-yellow-900',
            displayName: 'Tufts Jumbos'
        },
        Bowdoin: {
            mascot: 'Polar Bears',
            emoji: '🐻‍❄️',
            color: 'bg-cyan-900',
            displayName: 'Bowdoin Polar Bears'
        },
        Bates: {
            mascot: 'Bobcats',
            emoji: '🐱',
            color: 'bg-red-900',
            displayName: 'Bates Bobcats'
        },
        Colby: {
            mascot: 'Mules',
            emoji: '🫏',
            color: 'bg-blue-700',
            displayName: 'Colby Mules'
        },
        Wesleyan: {
            mascot: 'Cardinals',
            emoji: '🔴',
            color: 'bg-red-800',
            displayName: 'Wesleyan Cardinals'
        },
        Hamilton: {
            mascot: 'Continentals',
            emoji: '🗽',
            color: 'bg-orange-900',
            displayName: 'Hamilton Continentals'
        },
        Trinity: {
            mascot: 'Bantams',
            emoji: '🐔',
            color: 'bg-blue-950',
            displayName: 'Trinity Bantams'
        },
        'Conn College': {
            mascot: 'Camels',
            emoji: '🐫',
            color: 'bg-amber-900',
            displayName: 'Conn College Camels'
        }
    };
    const handleSetUsername = ()=>{
        if (tempUsername.trim()) {
            onUsernameChange(tempUsername);
            setShowUsernameModal(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-64 bg-slate-800 border-r border-slate-700 flex flex-col overflow-y-auto",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-4 border-b border-slate-700",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "text-xs font-bold text-slate-400 uppercase tracking-wider mb-3",
                        children: "Your Profile"
                    }, void 0, false, {
                        fileName: "[project]/src/components/LeftSidebar.tsx",
                        lineNumber: 83,
                        columnNumber: 9
                    }, this),
                    userProfileComplete ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-green-900/20 p-3 rounded-lg border border-green-800 text-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm font-bold text-green-300",
                                children: [
                                    "✓ ",
                                    username
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/LeftSidebar.tsx",
                                lineNumber: 86,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs text-green-400 mt-1",
                                children: "Profile complete"
                            }, void 0, false, {
                                fileName: "[project]/src/components/LeftSidebar.tsx",
                                lineNumber: 87,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/LeftSidebar.tsx",
                        lineNumber: 85,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: onOpenProfile,
                        className: "w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-3 py-2 rounded font-medium text-sm hover:shadow-md transition-all hover:from-blue-500 hover:to-blue-600",
                        children: "👤 Complete Profile"
                    }, void 0, false, {
                        fileName: "[project]/src/components/LeftSidebar.tsx",
                        lineNumber: 90,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/LeftSidebar.tsx",
                lineNumber: 82,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-4 border-b border-slate-700",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "text-xs font-bold text-slate-400 uppercase tracking-wider mb-3",
                        children: "Your School"
                    }, void 0, false, {
                        fileName: "[project]/src/components/LeftSidebar.tsx",
                        lineNumber: 101,
                        columnNumber: 9
                    }, this),
                    selectedSchool ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-blue-900/20 p-3 rounded-lg border border-blue-800 text-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-2xl mb-1",
                                children: schoolData[selectedSchool].emoji
                            }, void 0, false, {
                                fileName: "[project]/src/components/LeftSidebar.tsx",
                                lineNumber: 104,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "font-bold text-sm text-blue-300",
                                children: schoolData[selectedSchool].displayName
                            }, void 0, false, {
                                fileName: "[project]/src/components/LeftSidebar.tsx",
                                lineNumber: 105,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/LeftSidebar.tsx",
                        lineNumber: 103,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs text-slate-400 mb-2",
                        children: "Select your school"
                    }, void 0, false, {
                        fileName: "[project]/src/components/LeftSidebar.tsx",
                        lineNumber: 108,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-2 gap-2 mt-3 max-h-48 overflow-y-auto",
                        children: schools.map((school)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>onSelectSchool(school),
                                className: `p-2 rounded text-center text-xs font-semibold transition-all border ${selectedSchool === school ? 'bg-blue-900/40 border-blue-700 text-blue-200 shadow-sm' : 'bg-slate-700 border-slate-600 text-slate-300 hover:bg-slate-600'}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-lg mb-1",
                                        children: schoolData[school].emoji
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/LeftSidebar.tsx",
                                        lineNumber: 121,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-xs leading-tight",
                                        children: school.split(' ')[0]
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/LeftSidebar.tsx",
                                        lineNumber: 122,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, school, true, {
                                fileName: "[project]/src/components/LeftSidebar.tsx",
                                lineNumber: 112,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/LeftSidebar.tsx",
                        lineNumber: 110,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/LeftSidebar.tsx",
                lineNumber: 100,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-4 border-b border-slate-700 flex-1 overflow-y-auto",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "text-xs font-bold text-slate-400 uppercase tracking-wider mb-3",
                        children: "Communities"
                    }, void 0, false, {
                        fileName: "[project]/src/components/LeftSidebar.tsx",
                        lineNumber: 130,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>onNavigateToSubreddit?.('all'),
                        className: "w-full text-left p-2 rounded mb-2 bg-gradient-to-r from-indigo-900/30 to-blue-900/30 text-blue-200 hover:shadow-sm transition-all text-sm font-semibold border border-blue-800 hover:border-blue-700",
                        children: "🌍 All Schools"
                    }, void 0, false, {
                        fileName: "[project]/src/components/LeftSidebar.tsx",
                        lineNumber: 132,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-xs font-bold text-slate-400 px-2 py-2 mt-3 mb-2 uppercase tracking-wider",
                        children: "School Communities"
                    }, void 0, false, {
                        fileName: "[project]/src/components/LeftSidebar.tsx",
                        lineNumber: 139,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-1",
                        children: schools.map((school)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>onNavigateToSubreddit?.(school),
                                className: "w-full text-left p-2 rounded hover:bg-slate-700 transition-colors text-sm text-slate-300 flex items-center gap-2 border border-transparent hover:border-slate-600",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-lg",
                                        children: schoolData[school].emoji
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/LeftSidebar.tsx",
                                        lineNumber: 147,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-xs font-medium",
                                        children: school
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/LeftSidebar.tsx",
                                        lineNumber: 148,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, school, true, {
                                fileName: "[project]/src/components/LeftSidebar.tsx",
                                lineNumber: 142,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/LeftSidebar.tsx",
                        lineNumber: 140,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/LeftSidebar.tsx",
                lineNumber: 129,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-4 border-t border-slate-700 flex-1 overflow-y-auto",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "text-xs font-bold text-slate-400 uppercase tracking-wider mb-3",
                        children: "Live Discussions"
                    }, void 0, false, {
                        fileName: "[project]/src/components/LeftSidebar.tsx",
                        lineNumber: 156,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-2",
                        children: gameThreads.map((thread)=>{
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
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>onSelectThread(thread),
                                className: `w-full text-left p-3 rounded transition-all border ${selectedThread === thread ? 'bg-gradient-to-r from-blue-900/40 to-indigo-900/40 border-blue-700 text-blue-200 shadow-sm' : 'bg-slate-700 border-slate-600 hover:bg-slate-600 text-slate-300'}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-xs font-semibold leading-tight mb-1",
                                        children: thread
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/LeftSidebar.tsx",
                                        lineNumber: 182,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: `flex items-center gap-1 text-xs ${selectedThread === thread ? 'text-blue-300' : 'text-slate-400'}`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: `inline-block w-2 h-2 rounded-full ${isRecentlyActive ? 'bg-red-500 animate-pulse' : 'bg-gray-300'}`
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/LeftSidebar.tsx",
                                                lineNumber: 186,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                children: isRecentlyActive ? `🔥 ${timeText}` : timeText
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/LeftSidebar.tsx",
                                                lineNumber: 189,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/LeftSidebar.tsx",
                                        lineNumber: 183,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, thread, true, {
                                fileName: "[project]/src/components/LeftSidebar.tsx",
                                lineNumber: 173,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/components/LeftSidebar.tsx",
                        lineNumber: 157,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/LeftSidebar.tsx",
                lineNumber: 155,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-4 border-t border-slate-700 text-xs text-slate-400 text-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: "NESCAC Hub"
                }, void 0, false, {
                    fileName: "[project]/src/components/LeftSidebar.tsx",
                    lineNumber: 201,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/LeftSidebar.tsx",
                lineNumber: 200,
                columnNumber: 7
            }, this),
            showUsernameModal && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 bg-black/60 flex items-center justify-center z-50",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-slate-800 p-6 rounded-lg border border-slate-700 max-w-sm w-full mx-4 shadow-xl",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-lg font-bold text-white mb-4",
                            children: "Set Username"
                        }, void 0, false, {
                            fileName: "[project]/src/components/LeftSidebar.tsx",
                            lineNumber: 208,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mb-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "text-sm font-semibold text-slate-300 mb-2 block",
                                    children: "Enter your username"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/LeftSidebar.tsx",
                                    lineNumber: 210,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    type: "text",
                                    value: tempUsername,
                                    onChange: (e)=>setTempUsername(e.target.value.replace(/\s/g, '')),
                                    onKeyPress: (e)=>e.key === 'Enter' && handleSetUsername(),
                                    className: "w-full bg-slate-700 text-white px-4 py-2 rounded font-semibold text-sm placeholder-slate-500 outline-none border border-slate-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                                    placeholder: "Choose your handle...",
                                    autoFocus: true,
                                    maxLength: 20
                                }, void 0, false, {
                                    fileName: "[project]/src/components/LeftSidebar.tsx",
                                    lineNumber: 211,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs text-slate-400 mt-1",
                                    children: [
                                        tempUsername.length,
                                        "/20 characters"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/LeftSidebar.tsx",
                                    lineNumber: 221,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/LeftSidebar.tsx",
                            lineNumber: 209,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: handleSetUsername,
                                    disabled: !tempUsername.trim(),
                                    className: "flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded font-medium hover:shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:from-blue-500 hover:to-blue-600",
                                    children: "Save"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/LeftSidebar.tsx",
                                    lineNumber: 224,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setShowUsernameModal(false),
                                    className: "flex-1 bg-slate-700 text-slate-300 px-4 py-2 rounded font-medium hover:bg-slate-600 transition-colors",
                                    children: "Cancel"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/LeftSidebar.tsx",
                                    lineNumber: 231,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/LeftSidebar.tsx",
                            lineNumber: 223,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/LeftSidebar.tsx",
                    lineNumber: 207,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/LeftSidebar.tsx",
                lineNumber: 206,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/LeftSidebar.tsx",
        lineNumber: 80,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/MarketResearchDashboard.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>MarketResearchDashboard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
'use client';
;
const COHORT_DATA = {
    schools: [
        {
            school: 'Williams',
            profiles: 8,
            sentiment: 'High'
        },
        {
            school: 'Amherst',
            profiles: 8,
            sentiment: 'High'
        },
        {
            school: 'Middlebury',
            profiles: 7,
            sentiment: 'Very High'
        },
        {
            school: 'Bowdoin',
            profiles: 5,
            sentiment: 'High'
        }
    ],
    graduationYears: [
        {
            year: '2026',
            count: 11,
            spending: '$850'
        },
        {
            year: '2027',
            count: 12,
            spending: '$920'
        },
        {
            year: '2028',
            count: 11,
            spending: '$780'
        },
        {
            year: '2029',
            count: 11,
            spending: '$650'
        }
    ],
    roles: [
        {
            role: 'Varsity Athlete',
            count: 18,
            engagement: 'Highest'
        },
        {
            role: 'Casual Fan',
            count: 14,
            engagement: 'High'
        },
        {
            role: 'Student Media',
            count: 9,
            engagement: 'Very High'
        },
        {
            role: 'Club Athlete',
            count: 4,
            engagement: 'Medium'
        }
    ]
};
const TOP_MERCH_DEMANDS = [
    {
        item: 'Retro Rivalry Hoodies',
        demand: '★★★★★',
        price: '500 🏦'
    },
    {
        item: 'Vintage Hockey Jerseys',
        demand: '★★★★★',
        price: '550 🏦'
    },
    {
        item: 'All-Star Rivalry Bundle',
        demand: '★★★★★',
        price: '650 🏦'
    },
    {
        item: 'VIP Rivalry Badges',
        demand: '★★★★☆',
        price: '350 🏦'
    },
    {
        item: 'Campus Dining Pass',
        demand: '★★★☆☆',
        price: '300 🏦'
    },
    {
        item: 'Lifetime Premium Flair',
        demand: '★★★★☆',
        price: '450 🏦'
    }
];
function MarketResearchDashboard({ onClose, onGenerateReport, researchLoading, researchReport, datasetStats, focusGroupQuestion, onFocusGroupQuestionChange, onRunFocusGroup, focusGroupLoading, focusGroupResponses, usdcPaidOut, onClaimReward }) {
    const handleCopyBrief = ()=>{
        const briefText = `
NESCAC HUB - EXECUTIVE BRIEF
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Datasets: ${datasetStats?.profiles || 0} Profiles | ${datasetStats?.posts || 0} Posts | ${datasetStats?.brackets || 0} Brackets

Community Sentiment: ${researchReport?.sentiment || 'Analyzing...'}

Top Trends:
${researchReport?.topics?.slice(0, 5).map((t, i)=>`${i + 1}. ${t}`).join('\n') || 'Loading...'}

Key Insights:
${researchReport?.insights?.slice(0, 2).map((i)=>`• ${i}`).join('\n') || 'Loading...'}

Recommendations:
${researchReport?.recommendations?.slice(0, 3).map((r)=>`• ${r}`).join('\n') || 'Loading...'}
    `;
        navigator.clipboard.writeText(briefText);
        alert('✓ Executive Brief copied to clipboard!');
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4",
        onClick: onClose,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-gradient-to-br from-slate-900 to-slate-800 rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-700",
            onClick: (e)=>e.stopPropagation(),
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "sticky top-0 bg-gradient-to-r from-slate-800 to-slate-900 border-b border-slate-700 p-6 flex justify-between items-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    className: "text-3xl font-black text-white",
                                    children: "📊 Community Insights"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                    lineNumber: 94,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm text-blue-300 mt-1",
                                    children: "AI-Powered Market Research Dashboard"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                    lineNumber: 95,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                            lineNumber: 93,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: onClose,
                            className: "text-slate-400 hover:text-white transition-colors text-3xl",
                            children: "✕"
                        }, void 0, false, {
                            fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                            lineNumber: 97,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                    lineNumber: 92,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "p-6 space-y-6",
                    children: [
                        datasetStats && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-slate-800/50 border border-slate-700 rounded-lg p-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs font-bold text-blue-300 uppercase tracking-wider mb-3",
                                    children: "Dataset Snapshot"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                    lineNumber: 110,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-3 gap-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-3xl font-black text-white",
                                                    children: datasetStats.profiles
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                    lineNumber: 113,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs text-slate-400",
                                                    children: "Student Profiles"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                    lineNumber: 114,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                            lineNumber: 112,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-3xl font-black text-white",
                                                    children: datasetStats.posts
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                    lineNumber: 117,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs text-slate-400",
                                                    children: "Discussion Posts"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                    lineNumber: 118,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                            lineNumber: 116,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-3xl font-black text-white",
                                                    children: datasetStats.brackets
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                    lineNumber: 121,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs text-slate-400",
                                                    children: "Bracket Submissions"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                    lineNumber: 122,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                            lineNumber: 120,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                    lineNumber: 111,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                            lineNumber: 109,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex justify-between items-center mb-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "text-xl font-bold text-white",
                                            children: "What's Trending"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                            lineNumber: 131,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: onGenerateReport,
                                            disabled: researchLoading,
                                            className: "px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold text-sm hover:shadow-lg disabled:opacity-50 transition-all",
                                            children: researchLoading ? 'Analyzing...' : '🤖 Generate Report'
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                            lineNumber: 132,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                    lineNumber: 130,
                                    columnNumber: 13
                                }, this),
                                researchReport && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-4",
                                    children: [
                                        researchReport.sentiment && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-blue-900/20 border border-blue-800 rounded-lg p-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs font-bold text-blue-300 uppercase mb-2",
                                                    children: "Community Sentiment"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                    lineNumber: 145,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-white leading-relaxed",
                                                    children: researchReport.sentiment
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                    lineNumber: 146,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                            lineNumber: 144,
                                            columnNumber: 19
                                        }, this),
                                        researchReport.topics && researchReport.topics.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-sm font-bold text-slate-300 mb-2",
                                                    children: "Top Interests"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                    lineNumber: 152,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "space-y-2",
                                                    children: researchReport.topics.slice(0, 5).map((topic, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center gap-3 bg-slate-800/50 p-2 rounded border border-slate-700",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold",
                                                                    children: idx + 1
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                                    lineNumber: 156,
                                                                    columnNumber: 27
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-white text-sm",
                                                                    children: topic
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                                    lineNumber: 159,
                                                                    columnNumber: 27
                                                                }, this)
                                                            ]
                                                        }, idx, true, {
                                                            fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                            lineNumber: 155,
                                                            columnNumber: 25
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                    lineNumber: 153,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                            lineNumber: 151,
                                            columnNumber: 19
                                        }, this),
                                        researchReport.insights && researchReport.insights.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-green-900/20 border border-green-800 rounded-lg p-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs font-bold text-green-300 uppercase mb-2",
                                                    children: "💡 Key Insights"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                    lineNumber: 168,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "space-y-2",
                                                    children: researchReport.insights.slice(0, 2).map((insight, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-green-200 text-sm",
                                                            children: [
                                                                "• ",
                                                                insight
                                                            ]
                                                        }, idx, true, {
                                                            fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                            lineNumber: 171,
                                                            columnNumber: 25
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                    lineNumber: 169,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                            lineNumber: 167,
                                            columnNumber: 19
                                        }, this),
                                        researchReport.recommendations && researchReport.recommendations.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-purple-900/20 border border-purple-800 rounded-lg p-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs font-bold text-purple-300 uppercase mb-2",
                                                    children: "✓ Recommendations"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                    lineNumber: 179,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "space-y-2",
                                                    children: researchReport.recommendations.slice(0, 3).map((rec, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-purple-200 text-sm",
                                                            children: [
                                                                "• ",
                                                                rec
                                                            ]
                                                        }, idx, true, {
                                                            fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                            lineNumber: 182,
                                                            columnNumber: 25
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                    lineNumber: 180,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                            lineNumber: 178,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                    lineNumber: 142,
                                    columnNumber: 15
                                }, this),
                                !researchReport && !researchLoading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "bg-slate-800/50 rounded-lg p-6 text-center border border-slate-700",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-slate-400 text-sm",
                                        children: 'Click "Generate Report" to analyze community trends'
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                        lineNumber: 192,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                    lineNumber: 191,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                            lineNumber: 129,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-xl font-bold text-white mb-4",
                                    children: "Cohort & Demographics"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                    lineNumber: 199,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-3 gap-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-slate-800/50 border border-slate-700 rounded-lg p-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs font-bold text-yellow-300 uppercase mb-3",
                                                    children: "By School"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                    lineNumber: 203,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "space-y-2",
                                                    children: COHORT_DATA.schools.map((s, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex justify-between text-sm",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-white",
                                                                    children: s.school
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                                    lineNumber: 207,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-blue-300 font-bold",
                                                                    children: s.profiles
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                                    lineNumber: 208,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, i, true, {
                                                            fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                            lineNumber: 206,
                                                            columnNumber: 21
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                    lineNumber: 204,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                            lineNumber: 202,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-slate-800/50 border border-slate-700 rounded-lg p-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs font-bold text-purple-300 uppercase mb-3",
                                                    children: "By Year"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                    lineNumber: 216,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "space-y-2",
                                                    children: COHORT_DATA.graduationYears.map((g, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex justify-between text-sm",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-white",
                                                                    children: [
                                                                        "Class of ",
                                                                        g.year
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                                    lineNumber: 220,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-purple-300",
                                                                    children: g.count
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                                    lineNumber: 221,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, i, true, {
                                                            fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                            lineNumber: 219,
                                                            columnNumber: 21
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                    lineNumber: 217,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                            lineNumber: 215,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-slate-800/50 border border-slate-700 rounded-lg p-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs font-bold text-green-300 uppercase mb-3",
                                                    children: "By Role"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                    lineNumber: 229,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "space-y-2",
                                                    children: COHORT_DATA.roles.map((r, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex justify-between text-sm",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-white",
                                                                    children: r.role
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                                    lineNumber: 233,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-green-300",
                                                                    children: r.count
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                                    lineNumber: 234,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, i, true, {
                                                            fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                            lineNumber: 232,
                                                            columnNumber: 21
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                    lineNumber: 230,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                            lineNumber: 228,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                    lineNumber: 200,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                            lineNumber: 198,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-xl font-bold text-white mb-4",
                                    children: "🛍️ Top Demanded Products"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                    lineNumber: 244,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-2 gap-3",
                                    children: TOP_MERCH_DEMANDS.map((item, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-gradient-to-r from-gold-900/30 to-yellow-900/30 border border-yellow-800 rounded-lg p-3",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-white font-bold text-sm",
                                                    children: item.item
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                    lineNumber: 248,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex justify-between mt-2 text-xs",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-yellow-300",
                                                            children: [
                                                                "Demand: ",
                                                                item.demand
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                            lineNumber: 250,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-gold-300",
                                                            children: item.price
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                            lineNumber: 251,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                                    lineNumber: 249,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, i, true, {
                                            fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                            lineNumber: 247,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                                    lineNumber: 245,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                            lineNumber: 243,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: handleCopyBrief,
                            className: "w-full bg-gradient-to-r from-gold-600 to-yellow-600 text-black px-6 py-3 rounded-lg font-bold text-lg hover:shadow-lg transition-all",
                            children: "📋 Copy Executive Brief"
                        }, void 0, false, {
                            fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                            lineNumber: 259,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/MarketResearchDashboard.tsx",
                    lineNumber: 106,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/MarketResearchDashboard.tsx",
            lineNumber: 87,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/MarketResearchDashboard.tsx",
        lineNumber: 86,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/MerchStore.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>MerchStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
;
const MERCH_ITEMS = [
    {
        id: 'm1',
        name: 'Retro Rivalry Hoodie',
        price: 500,
        description: 'Premium vintage-style school hoodie - Most Wanted',
        emoji: '🧥',
        category: 'merch'
    },
    {
        id: 'm2',
        name: 'Vintage Hockey Jersey',
        price: 550,
        description: 'Authentic 1990s-inspired design - Ultra rare',
        emoji: '🏒',
        category: 'merch'
    },
    {
        id: 'm3',
        name: 'Custom Chat Flair',
        price: 150,
        description: 'Lifetime school flair in chat',
        emoji: '✨',
        category: 'flairs'
    },
    {
        id: 'm4',
        name: 'VIP Rivalry Badge',
        price: 350,
        description: 'Verified NESCAC rivalry status - Display on profile',
        emoji: '🏆',
        category: 'badges'
    },
    {
        id: 'm5',
        name: 'Campus Dining Pass',
        price: 300,
        description: 'Full year 15% discount at NESCAC partner venues',
        emoji: '🍔',
        category: 'perks'
    },
    {
        id: 'm6',
        name: 'Neon Gear Bundle',
        price: 400,
        description: 'Exclusive bright athletic wear collection',
        emoji: '⚡',
        category: 'merch'
    },
    {
        id: 'm7',
        name: 'All-Star Rivalry Bundle',
        price: 650,
        description: 'Hoodie + Jersey + VIP Badge combo pack',
        emoji: '👑',
        category: 'merch'
    },
    {
        id: 'm8',
        name: 'Lifetime Premium Flair',
        price: 450,
        description: 'Animated school colors + exclusive emojis forever',
        emoji: '💎',
        category: 'badges'
    }
];
function MerchStore({ userBucks, onPurchase, ownedItems }) {
    const [selectedCategory, setSelectedCategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('all');
    const [purchaseMessage, setPurchaseMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const filteredItems = selectedCategory === 'all' ? MERCH_ITEMS : MERCH_ITEMS.filter((item)=>item.category === selectedCategory);
    const handlePurchase = (item)=>{
        if (userBucks >= item.price) {
            onPurchase(item, userBucks - item.price);
            setPurchaseMessage(`Got ${item.emoji} ${item.name}!`);
            setTimeout(()=>setPurchaseMessage(''), 2000);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex-1 flex flex-col bg-slate-900 overflow-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-6 border-b border-slate-700",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "text-2xl font-black text-white mb-2",
                        children: "🛍️ Merch & Loot Store"
                    }, void 0, false, {
                        fileName: "[project]/src/components/MerchStore.tsx",
                        lineNumber: 50,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex justify-between items-center mt-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm text-slate-400",
                                children: "Spend your NESCAC Bucks on exclusive gear"
                            }, void 0, false, {
                                fileName: "[project]/src/components/MerchStore.tsx",
                                lineNumber: 52,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-right",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-slate-400",
                                        children: "Your Balance"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/MerchStore.tsx",
                                        lineNumber: 54,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-2xl font-black text-blue-300",
                                        children: [
                                            "$",
                                            userBucks
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/MerchStore.tsx",
                                        lineNumber: 55,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/MerchStore.tsx",
                                lineNumber: 53,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/MerchStore.tsx",
                        lineNumber: 51,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-2 mt-4 overflow-x-auto",
                        children: [
                            'all',
                            'merch',
                            'flairs',
                            'badges',
                            'perks'
                        ].map((cat)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setSelectedCategory(cat),
                                className: `px-3 py-1 rounded text-xs font-semibold whitespace-nowrap transition-all ${selectedCategory === cat ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`,
                                children: cat === 'all' ? '🎁 All' : cat === 'merch' ? '👕 Gear' : cat === 'flairs' ? '✨ Flairs' : cat === 'badges' ? '🏆 Badges' : '🎟️ Perks'
                            }, cat, false, {
                                fileName: "[project]/src/components/MerchStore.tsx",
                                lineNumber: 62,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/MerchStore.tsx",
                        lineNumber: 60,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/MerchStore.tsx",
                lineNumber: 49,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 overflow-y-auto p-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                        children: filteredItems.map((item)=>{
                            const isOwned = ownedItems.includes(item.id);
                            const canAfford = userBucks >= item.price;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-slate-800 border border-slate-700 rounded-lg p-4 hover:border-blue-700 transition-all",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex justify-between items-start mb-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-3xl",
                                                children: item.emoji
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/MerchStore.tsx",
                                                lineNumber: 89,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-blue-300 font-bold text-lg",
                                                children: [
                                                    "$",
                                                    item.price
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/MerchStore.tsx",
                                                lineNumber: 90,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/MerchStore.tsx",
                                        lineNumber: 88,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-white font-bold mb-1",
                                        children: item.name
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/MerchStore.tsx",
                                        lineNumber: 92,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-slate-400 text-xs mb-3",
                                        children: item.description
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/MerchStore.tsx",
                                        lineNumber: 93,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>handlePurchase(item),
                                        disabled: !canAfford || isOwned,
                                        className: `w-full px-4 py-2 rounded font-semibold text-sm transition-all ${isOwned ? 'bg-green-900/40 text-green-300 border border-green-800 cursor-default' : canAfford ? 'bg-gradient-to-r from-gold-500 to-yellow-500 text-black hover:shadow-lg' : 'bg-slate-700 text-slate-400 cursor-not-allowed'}`,
                                        children: isOwned ? '✓ Owned' : !canAfford ? 'Need more Bucks' : '🛒 Buy Now'
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/MerchStore.tsx",
                                        lineNumber: 95,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, item.id, true, {
                                fileName: "[project]/src/components/MerchStore.tsx",
                                lineNumber: 84,
                                columnNumber: 15
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/src/components/MerchStore.tsx",
                        lineNumber: 78,
                        columnNumber: 9
                    }, this),
                    purchaseMessage && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "fixed bottom-6 right-6 bg-green-900/90 text-green-300 px-4 py-3 rounded-lg font-bold shadow-lg animate-pulse",
                        children: purchaseMessage
                    }, void 0, false, {
                        fileName: "[project]/src/components/MerchStore.tsx",
                        lineNumber: 114,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/MerchStore.tsx",
                lineNumber: 77,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/MerchStore.tsx",
        lineNumber: 48,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/PostDiscussion.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>PostDiscussion
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
function PostDiscussion({ post, onClose, onCommentAdded }) {
    const [upvoted, setUpvoted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [localUpvotes, setLocalUpvotes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(post.upvotes);
    const [comments, setComments] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(post.comments || []);
    const [replyText, setReplyText] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [replyingTo, setReplyingTo] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [upvotedComments, setUpvotedComments] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(new Set());
    const handleUpvote = ()=>{
        if (upvoted) {
            setLocalUpvotes((prev)=>prev - 1);
        } else {
            setLocalUpvotes((prev)=>prev + 1);
        }
        setUpvoted(!upvoted);
    };
    const handleUpvoteComment = (commentId)=>{
        if (upvotedComments.has(commentId)) {
            setUpvotedComments((prev)=>{
                const newSet = new Set(prev);
                newSet.delete(commentId);
                return newSet;
            });
            setComments((prevComments)=>prevComments.map((c)=>c.id === commentId ? {
                        ...c,
                        upvotes: c.upvotes - 1
                    } : c));
        } else {
            setUpvotedComments((prev)=>new Set(prev).add(commentId));
            setComments((prevComments)=>prevComments.map((c)=>c.id === commentId ? {
                        ...c,
                        upvotes: c.upvotes + 1
                    } : c));
        }
    };
    const handleAddReply = ()=>{
        if (!replyText.trim()) return;
        const newComment = {
            id: `c_${Date.now()}`,
            author: 'You',
            school: 'Your School',
            content: replyText,
            upvotes: 0,
            timestamp: 'now',
            avatar: '👤'
        };
        setComments([
            newComment,
            ...comments
        ]);
        setReplyText('');
        setReplyingTo(null);
        if (onCommentAdded) {
            onCommentAdded(newComment);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-[#1a1f27] rounded-lg border-2 border-nescac-gold max-w-2xl w-full max-h-[90vh] overflow-y-auto",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "sticky top-0 bg-[#0f1419] p-4 border-b border-nescac-gold flex justify-between items-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-lg font-bold text-white",
                            children: "Discussion Thread"
                        }, void 0, false, {
                            fileName: "[project]/src/components/PostDiscussion.tsx",
                            lineNumber: 94,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: onClose,
                            className: "text-2xl text-gray-400 hover:text-white transition-colors",
                            children: "✕"
                        }, void 0, false, {
                            fileName: "[project]/src/components/PostDiscussion.tsx",
                            lineNumber: 95,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/PostDiscussion.tsx",
                    lineNumber: 93,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "p-4 border-b border-gray-700",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col items-center gap-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: handleUpvote,
                                        className: `text-xl transition-colors ${upvoted ? 'text-orange-400' : 'text-gray-400 hover:text-orange-400'}`,
                                        children: "⬆️"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/PostDiscussion.tsx",
                                        lineNumber: 107,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-xs font-bold text-orange-400",
                                        children: localUpvotes
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/PostDiscussion.tsx",
                                        lineNumber: 115,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/PostDiscussion.tsx",
                                lineNumber: 106,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2 mb-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-bold text-white",
                                                children: [
                                                    "r/",
                                                    post.school.toLowerCase()
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/PostDiscussion.tsx",
                                                lineNumber: 119,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-xs text-gray-500",
                                                children: [
                                                    "• ",
                                                    post.timestamp
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/PostDiscussion.tsx",
                                                lineNumber: 120,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/PostDiscussion.tsx",
                                        lineNumber: 118,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: "text-base font-bold text-white mb-3",
                                        children: post.headline
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/PostDiscussion.tsx",
                                        lineNumber: 122,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-xs text-gray-400",
                                        children: "Posted by: NESCAC Sports Network"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/PostDiscussion.tsx",
                                        lineNumber: 123,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/PostDiscussion.tsx",
                                lineNumber: 117,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/PostDiscussion.tsx",
                        lineNumber: 105,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/PostDiscussion.tsx",
                    lineNumber: 104,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "p-4 border-b border-gray-700 bg-[#0f1419] sticky top-0 z-10",
                    children: [
                        replyingTo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mb-3 p-2 bg-blue-900 border-l-4 border-blue-500 rounded text-sm text-blue-200",
                            children: [
                                "Replying to ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "font-bold",
                                    children: comments.find((c)=>c.id === replyingTo)?.author || 'user'
                                }, void 0, false, {
                                    fileName: "[project]/src/components/PostDiscussion.tsx",
                                    lineNumber: 134,
                                    columnNumber: 27
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/PostDiscussion.tsx",
                            lineNumber: 133,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                            value: replyText,
                            onChange: (e)=>setReplyText(e.target.value),
                            placeholder: "Share your thoughts... (@NESCACBot for insights)",
                            className: "w-full bg-gray-800 text-white px-3 py-2 rounded text-sm placeholder-gray-500 outline-none border border-gray-700 focus:border-nescac-gold mb-2 resize-none",
                            rows: 3,
                            autoFocus: replyingTo !== null
                        }, void 0, false, {
                            fileName: "[project]/src/components/PostDiscussion.tsx",
                            lineNumber: 137,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: handleAddReply,
                                    disabled: !replyText.trim(),
                                    className: "flex-1 bg-nescac-orange text-black px-4 py-2 rounded font-bold text-sm hover:bg-yellow-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
                                    children: "Comment"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/PostDiscussion.tsx",
                                    lineNumber: 146,
                                    columnNumber: 13
                                }, this),
                                replyingTo && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>{
                                        setReplyingTo(null);
                                        setReplyText('');
                                    },
                                    className: "px-4 py-2 rounded font-semibold text-sm bg-gray-700 hover:bg-gray-600 text-white transition-colors",
                                    children: "Cancel"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/PostDiscussion.tsx",
                                    lineNumber: 154,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/PostDiscussion.tsx",
                            lineNumber: 145,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/PostDiscussion.tsx",
                    lineNumber: 131,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "p-4 space-y-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                            className: "text-sm font-bold text-gray-300 mb-4",
                            children: [
                                "💬 Comments (",
                                comments.length,
                                ")"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/PostDiscussion.tsx",
                            lineNumber: 169,
                            columnNumber: 11
                        }, this),
                        comments.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xs text-gray-500 text-center py-4",
                            children: "Be the first to comment!"
                        }, void 0, false, {
                            fileName: "[project]/src/components/PostDiscussion.tsx",
                            lineNumber: 173,
                            columnNumber: 13
                        }, this) : comments.map((comment)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex gap-3 pb-3 border-b border-gray-800",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col items-center gap-1 flex-shrink-0",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-lg",
                                            children: comment.avatar
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/PostDiscussion.tsx",
                                            lineNumber: 178,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/PostDiscussion.tsx",
                                        lineNumber: 177,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex-1 min-w-0",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2 mb-1",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "font-semibold text-white text-sm",
                                                        children: [
                                                            "u/",
                                                            comment.author
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/PostDiscussion.tsx",
                                                        lineNumber: 182,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-xs text-gray-500",
                                                        children: [
                                                            "r/",
                                                            comment.school.toLowerCase()
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/PostDiscussion.tsx",
                                                        lineNumber: 183,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-xs text-gray-600",
                                                        children: [
                                                            "• ",
                                                            comment.timestamp
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/PostDiscussion.tsx",
                                                        lineNumber: 184,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/PostDiscussion.tsx",
                                                lineNumber: 181,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-gray-200 mb-2 break-words",
                                                children: comment.content
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/PostDiscussion.tsx",
                                                lineNumber: 186,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        onClick: ()=>handleUpvoteComment(comment.id),
                                                        className: `text-xs font-bold flex items-center gap-1 transition-colors ${upvotedComments.has(comment.id) ? 'text-orange-400' : 'text-gray-500 hover:text-orange-400'}`,
                                                        children: [
                                                            "⬆️ ",
                                                            comment.upvotes
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/PostDiscussion.tsx",
                                                        lineNumber: 188,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        onClick: ()=>{
                                                            setReplyingTo(comment.id);
                                                            setReplyText(`@${comment.author}: `);
                                                        },
                                                        className: "text-xs text-gray-500 hover:text-blue-400 transition-colors",
                                                        children: "💬 Reply"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/PostDiscussion.tsx",
                                                        lineNumber: 198,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/PostDiscussion.tsx",
                                                lineNumber: 187,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/PostDiscussion.tsx",
                                        lineNumber: 180,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, comment.id, true, {
                                fileName: "[project]/src/components/PostDiscussion.tsx",
                                lineNumber: 176,
                                columnNumber: 15
                            }, this))
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/PostDiscussion.tsx",
                    lineNumber: 168,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "p-4 border-t border-gray-700 bg-[#0f1419]",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: onClose,
                        className: "w-full bg-nescac-orange text-black px-4 py-2 rounded font-bold text-sm hover:bg-yellow-400 transition-colors",
                        children: "Close Discussion"
                    }, void 0, false, {
                        fileName: "[project]/src/components/PostDiscussion.tsx",
                        lineNumber: 216,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/components/PostDiscussion.tsx",
                    lineNumber: 215,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/PostDiscussion.tsx",
            lineNumber: 91,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/PostDiscussion.tsx",
        lineNumber: 90,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/RightSidebar.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>RightSidebar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$WagerAndRedeem$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/WagerAndRedeem.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$SportsHub$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/SportsHub.tsx [app-ssr] (ecmascript)");
;
;
;
;
function RightSidebar({ userBucks, onBuyItem, onPlayTrivia, onPlaceWager, onRedeemItem, ownedItems, activeWagers = [], dailyStreak = 1 }) {
    const [activeTab, setActiveTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('daily');
    const [triviaQuestion, setTriviaQuestion] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('Loading today\'s question...');
    const [triviaOptions, setTriviaOptions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [selectedAnswer, setSelectedAnswer] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [triviaResult, setTriviaResult] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [questionId, setQuestionId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [triviaSource, setTriviaSource] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [practiceQuestion, setPracticeQuestion] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [practiceQuestionId, setPracticeQuestionId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [practiceOptions, setPracticeOptions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [practiceAnswer, setPracticeAnswer] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [practiceResult, setPracticeResult] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const fetchDailyQuestion = async ()=>{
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
    const shopItems = [
        {
            id: '1',
            name: 'Gold Badge',
            cost: 50,
            emoji: '🏆',
            description: 'Prestige badge'
        },
        {
            id: '2',
            name: 'Rivalry Emoji',
            cost: 25,
            emoji: '⚡',
            description: 'Rivalry symbol'
        },
        {
            id: '3',
            name: 'VIP Chat',
            cost: 100,
            emoji: '💎',
            description: 'Blue VIP tag'
        },
        {
            id: '4',
            name: 'Merch Jersey',
            cost: 75,
            emoji: '👕',
            description: 'Digital jersey'
        },
        {
            id: '5',
            name: 'Trophy Frame',
            cost: 60,
            emoji: '🎯',
            description: 'Victory marker'
        }
    ];
    const handleTriviaSubmit = async ()=>{
        if (!selectedAnswer) return;
        try {
            const result = await onPlayTrivia(selectedAnswer, questionId);
            if (result) {
                setTriviaResult(result);
                setTimeout(()=>{
                    setSelectedAnswer(null);
                }, 3000);
            }
        } catch (error) {
            console.error('Trivia error:', error);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-72 bg-gradient-to-b from-[#1a0f3a] via-[#0f1a2e] to-[#1a1f27] border-l-4 border-cyan-500 flex flex-col overflow-y-auto shadow-2xl",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-4 border-b border-gray-700",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-gradient-to-br from-green-700 via-blue-700 to-indigo-800 p-5 rounded-lg text-center border-2 border-nescac-gold",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xs font-bold text-white mb-1 tracking-wider",
                            children: "🏆 SPONSOR VAULT"
                        }, void 0, false, {
                            fileName: "[project]/src/components/RightSidebar.tsx",
                            lineNumber: 92,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-3xl font-black text-nescac-gold mb-2",
                            children: "$15.00 USDC"
                        }, void 0, false, {
                            fileName: "[project]/src/components/RightSidebar.tsx",
                            lineNumber: 93,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xs text-white font-semibold mb-1",
                            children: "End-of-Season Rivalry Prize Pool"
                        }, void 0, false, {
                            fileName: "[project]/src/components/RightSidebar.tsx",
                            lineNumber: 94,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xs text-gray-200",
                            children: "(On-Chain Base Verified)"
                        }, void 0, false, {
                            fileName: "[project]/src/components/RightSidebar.tsx",
                            lineNumber: 95,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xs text-gray-300 mt-2 italic",
                            children: "Read-Only Balance"
                        }, void 0, false, {
                            fileName: "[project]/src/components/RightSidebar.tsx",
                            lineNumber: 96,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/RightSidebar.tsx",
                    lineNumber: 91,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/RightSidebar.tsx",
                lineNumber: 90,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-4 border-b border-gray-700 bg-nescac-blue",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-sm font-semibold text-white mb-1",
                            children: "Your NESCAC Bucks"
                        }, void 0, false, {
                            fileName: "[project]/src/components/RightSidebar.tsx",
                            lineNumber: 103,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-4xl font-black text-nescac-gold",
                            children: userBucks
                        }, void 0, false, {
                            fileName: "[project]/src/components/RightSidebar.tsx",
                            lineNumber: 104,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-xs text-gray-300 mt-2",
                            children: "Earn in Trivia • Spend in Shop"
                        }, void 0, false, {
                            fileName: "[project]/src/components/RightSidebar.tsx",
                            lineNumber: 105,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/RightSidebar.tsx",
                    lineNumber: 102,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/RightSidebar.tsx",
                lineNumber: 101,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex border-b-4 border-nescac-gold bg-gradient-to-r from-orange-900/20 to-blue-900/20",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setActiveTab('daily'),
                        className: `flex-1 p-3 font-bold text-sm transition-all border-b-4 ${activeTab === 'daily' ? 'bg-gradient-to-b from-orange-700 to-orange-900 border-nescac-gold text-white shadow-lg' : 'bg-gray-900/50 text-gray-300 hover:bg-gray-800 border-transparent hover:text-nescac-gold'}`,
                        children: "🎯 Daily"
                    }, void 0, false, {
                        fileName: "[project]/src/components/RightSidebar.tsx",
                        lineNumber: 111,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setActiveTab('learn'),
                        className: `flex-1 p-3 font-bold text-sm transition-all border-b-4 ${activeTab === 'learn' ? 'bg-gradient-to-b from-blue-700 to-blue-900 border-cyan-500 text-cyan-300 shadow-lg' : 'bg-gray-900/50 text-gray-300 hover:bg-gray-800 border-transparent hover:text-cyan-400'}`,
                        children: "📚 Learn"
                    }, void 0, false, {
                        fileName: "[project]/src/components/RightSidebar.tsx",
                        lineNumber: 121,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setActiveTab('wager'),
                        className: `flex-1 p-3 font-bold text-sm transition-all border-b-4 ${activeTab === 'wager' ? 'bg-gradient-to-b from-purple-700 to-purple-900 border-pink-500 text-pink-300 shadow-lg' : 'bg-gray-900/50 text-gray-300 hover:bg-gray-800 border-transparent hover:text-pink-400'}`,
                        children: "🎰 Wager"
                    }, void 0, false, {
                        fileName: "[project]/src/components/RightSidebar.tsx",
                        lineNumber: 131,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/RightSidebar.tsx",
                lineNumber: 110,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 overflow-y-auto p-4",
                children: activeTab === 'daily' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-[#0f1419] p-4 rounded-lg border-2 border-blue-600",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mb-3 pb-2 border-b border-blue-700",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex justify-between items-center mb-1",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs font-bold text-blue-300",
                                                    children: "📅 QUESTION OF THE DAY"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/RightSidebar.tsx",
                                                    lineNumber: 150,
                                                    columnNumber: 19
                                                }, this),
                                                dailyStreak > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-xs font-bold text-orange-400",
                                                    children: [
                                                        "🔥 ",
                                                        dailyStreak,
                                                        "x Streak"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/RightSidebar.tsx",
                                                    lineNumber: 151,
                                                    columnNumber: 39
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/RightSidebar.tsx",
                                            lineNumber: 149,
                                            columnNumber: 17
                                        }, this),
                                        triviaSource && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-xs text-gray-400 mt-1",
                                            children: [
                                                "📚 ",
                                                triviaSource
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/RightSidebar.tsx",
                                            lineNumber: 153,
                                            columnNumber: 34
                                        }, this),
                                        dailyStreak > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-xs text-nescac-gold mt-1",
                                            children: [
                                                "Reward: +",
                                                50 + (dailyStreak - 1) * 10,
                                                " Bucks"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/RightSidebar.tsx",
                                            lineNumber: 154,
                                            columnNumber: 37
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/RightSidebar.tsx",
                                    lineNumber: 148,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm font-bold text-white mb-4",
                                    children: triviaQuestion
                                }, void 0, false, {
                                    fileName: "[project]/src/components/RightSidebar.tsx",
                                    lineNumber: 156,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-2",
                                    children: triviaOptions.map((option)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>setSelectedAnswer(option),
                                            className: `w-full p-3 rounded text-sm font-semibold transition-all border-2 ${selectedAnswer === option ? 'bg-nescac-orange border-nescac-gold text-black' : 'bg-gray-700 border-gray-700 text-white hover:bg-gray-600'}`,
                                            children: option
                                        }, option, false, {
                                            fileName: "[project]/src/components/RightSidebar.tsx",
                                            lineNumber: 159,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/RightSidebar.tsx",
                                    lineNumber: 157,
                                    columnNumber: 15
                                }, this),
                                triviaResult && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `mt-3 p-3 rounded text-sm font-bold text-center transition-all ${triviaResult.correct ? 'bg-green-900 text-green-100 border-2 border-green-600' : 'bg-red-900 text-red-100 border-2 border-red-600'}`,
                                    children: triviaResult.message
                                }, void 0, false, {
                                    fileName: "[project]/src/components/RightSidebar.tsx",
                                    lineNumber: 173,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: handleTriviaSubmit,
                                    disabled: !selectedAnswer,
                                    className: "w-full mt-3 bg-blue-700 text-white px-4 py-3 rounded font-bold text-sm hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
                                    children: "Submit Answer"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/RightSidebar.tsx",
                                    lineNumber: 183,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/RightSidebar.tsx",
                            lineNumber: 147,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$SportsHub$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                            fileName: "[project]/src/components/RightSidebar.tsx",
                            lineNumber: 193,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/RightSidebar.tsx",
                    lineNumber: 146,
                    columnNumber: 11
                }, this) : activeTab === 'learn' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-3 max-h-[calc(100vh-300px)] overflow-y-auto",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-gradient-to-r from-blue-900 to-purple-900 p-3 rounded-lg border border-blue-600 sticky top-0 z-10",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs font-bold text-blue-200 mb-1",
                                    children: "📚 PRACTICE TRIVIA (+5 Bucks Each)"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/RightSidebar.tsx",
                                    lineNumber: 198,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs text-gray-300",
                                    children: "Learn unlimited NESCAC facts!"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/RightSidebar.tsx",
                                    lineNumber: 199,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/RightSidebar.tsx",
                            lineNumber: 197,
                            columnNumber: 13
                        }, this),
                        !practiceQuestion ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: async ()=>{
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
                            },
                            className: "w-full bg-blue-700 hover:bg-blue-600 text-white px-4 py-3 rounded font-bold text-sm transition-colors",
                            children: "Get Practice Question"
                        }, void 0, false, {
                            fileName: "[project]/src/components/RightSidebar.tsx",
                            lineNumber: 203,
                            columnNumber: 15
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-[#0f1419] p-4 rounded-lg border-2 border-blue-600 space-y-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-sm font-bold text-white",
                                    children: practiceQuestion
                                }, void 0, false, {
                                    fileName: "[project]/src/components/RightSidebar.tsx",
                                    lineNumber: 224,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-2",
                                    children: practiceOptions.map((option)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>setPracticeAnswer(option),
                                            className: `w-full p-3 rounded text-sm font-semibold transition-all border-2 ${practiceAnswer === option ? 'bg-nescac-orange border-nescac-gold text-black' : 'bg-gray-700 border-gray-700 text-white hover:bg-gray-600'}`,
                                            children: option
                                        }, option, false, {
                                            fileName: "[project]/src/components/RightSidebar.tsx",
                                            lineNumber: 227,
                                            columnNumber: 21
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/components/RightSidebar.tsx",
                                    lineNumber: 225,
                                    columnNumber: 17
                                }, this),
                                practiceResult && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `p-3 rounded text-sm font-bold text-center whitespace-pre-wrap ${practiceResult.correct ? 'bg-green-900 text-green-200 border border-green-700' : 'bg-red-900 text-red-200 border border-red-700'}`,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: practiceResult.message
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/RightSidebar.tsx",
                                            lineNumber: 246,
                                            columnNumber: 21
                                        }, this),
                                        practiceResult.explanation && !practiceResult.correct && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-xs text-gray-200 mt-2 font-normal",
                                            children: practiceResult.explanation
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/RightSidebar.tsx",
                                            lineNumber: 248,
                                            columnNumber: 23
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/RightSidebar.tsx",
                                    lineNumber: 241,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: async ()=>{
                                        if (!practiceAnswer || !practiceQuestionId) return;
                                        try {
                                            const response = await fetch('/api/practice-trivia', {
                                                method: 'POST',
                                                headers: {
                                                    'Content-Type': 'application/json'
                                                },
                                                body: JSON.stringify({
                                                    answer: practiceAnswer,
                                                    questionId: practiceQuestionId
                                                })
                                            });
                                            const data = await response.json();
                                            setPracticeResult(data);
                                            if (data.correct) {
                                            // Award bucks through parent callback
                                            }
                                            setTimeout(()=>{
                                                setPracticeQuestion('');
                                                setPracticeQuestionId('');
                                                setPracticeAnswer(null);
                                                setPracticeResult(null);
                                            }, 3000);
                                        } catch (error) {
                                            console.error('Error submitting practice answer:', error);
                                            setPracticeResult({
                                                correct: false,
                                                message: '❌ Error submitting answer'
                                            });
                                        }
                                    },
                                    disabled: !practiceAnswer,
                                    className: "w-full bg-blue-700 text-white px-4 py-3 rounded font-bold text-sm hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
                                    children: "Submit"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/RightSidebar.tsx",
                                    lineNumber: 252,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/RightSidebar.tsx",
                            lineNumber: 223,
                            columnNumber: 15
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "border-t border-gray-700 pt-4",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$SportsHub$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                                fileName: "[project]/src/components/RightSidebar.tsx",
                                lineNumber: 287,
                                columnNumber: 15
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/RightSidebar.tsx",
                            lineNumber: 286,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/RightSidebar.tsx",
                    lineNumber: 196,
                    columnNumber: 11
                }, this) : activeTab === 'wager' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$WagerAndRedeem$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                    userBucks: userBucks,
                    onPlaceWager: onPlaceWager || (async ()=>({})),
                    onRedeemItem: onRedeemItem || (()=>{}),
                    activeWagers: activeWagers
                }, void 0, false, {
                    fileName: "[project]/src/components/RightSidebar.tsx",
                    lineNumber: 291,
                    columnNumber: 11
                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "space-y-3",
                    children: [
                        shopItems.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-[#0f1419] p-3 rounded-lg border-2 border-gray-700 hover:border-nescac-orange transition-all",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-start gap-2 mb-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-2xl",
                                                children: item.emoji
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/RightSidebar.tsx",
                                                lineNumber: 305,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex-1 min-w-0",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "font-bold text-sm text-white",
                                                        children: item.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/RightSidebar.tsx",
                                                        lineNumber: 307,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-xs text-gray-400",
                                                        children: item.description
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/RightSidebar.tsx",
                                                        lineNumber: 308,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/RightSidebar.tsx",
                                                lineNumber: 306,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/RightSidebar.tsx",
                                        lineNumber: 304,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center justify-between gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-nescac-gold font-bold text-sm",
                                                children: [
                                                    item.cost,
                                                    "💰"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/RightSidebar.tsx",
                                                lineNumber: 312,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>onBuyItem(item.name, item.cost),
                                                disabled: userBucks < item.cost,
                                                className: `px-3 py-2 rounded font-bold text-xs transition-all ${userBucks >= item.cost ? 'bg-nescac-orange text-black hover:bg-yellow-400' : 'bg-gray-700 text-gray-400 cursor-not-allowed'}`,
                                                children: ownedItems.includes(item.name) ? '✓ Owned' : 'Buy'
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/RightSidebar.tsx",
                                                lineNumber: 313,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/RightSidebar.tsx",
                                        lineNumber: 311,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, item.id, true, {
                                fileName: "[project]/src/components/RightSidebar.tsx",
                                lineNumber: 300,
                                columnNumber: 15
                            }, this)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "bg-[#0f1419] p-3 rounded-lg border border-gray-700 mt-4 pt-4 border-t-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs font-bold text-nescac-gold mb-2",
                                    children: "📊 LIVE SCORES & WIRE"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/RightSidebar.tsx",
                                    lineNumber: 330,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "space-y-2 text-xs",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-gray-800 p-2 rounded flex justify-between items-center",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-semibold",
                                                    children: "Amherst 24"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/RightSidebar.tsx",
                                                    lineNumber: 333,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-gray-400",
                                                    children: "vs"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/RightSidebar.tsx",
                                                    lineNumber: 334,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-semibold",
                                                    children: "Williams 21"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/RightSidebar.tsx",
                                                    lineNumber: 335,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/RightSidebar.tsx",
                                            lineNumber: 332,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-gray-800 p-2 rounded flex justify-between items-center",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-semibold",
                                                    children: "Bowdoin 17"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/RightSidebar.tsx",
                                                    lineNumber: 338,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-gray-400",
                                                    children: "vs"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/RightSidebar.tsx",
                                                    lineNumber: 339,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-semibold",
                                                    children: "Colby 14"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/RightSidebar.tsx",
                                                    lineNumber: 340,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/RightSidebar.tsx",
                                            lineNumber: 337,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-green-900 p-2 rounded text-green-100 font-semibold",
                                            children: "🔄 Transfer: G. Chen to Tufts"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/RightSidebar.tsx",
                                            lineNumber: 342,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/RightSidebar.tsx",
                                    lineNumber: 331,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/RightSidebar.tsx",
                            lineNumber: 329,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/RightSidebar.tsx",
                    lineNumber: 298,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/RightSidebar.tsx",
                lineNumber: 144,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-4 border-t border-gray-700 text-xs text-gray-400 text-center",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    children: "Earn Bucks • Unlock Merch"
                }, void 0, false, {
                    fileName: "[project]/src/components/RightSidebar.tsx",
                    lineNumber: 353,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/RightSidebar.tsx",
                lineNumber: 352,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/RightSidebar.tsx",
        lineNumber: 88,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/SportsHub.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>SportsHub
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$PostDiscussion$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/PostDiscussion.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$SubredditView$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/SubredditView.tsx [app-ssr] (ecmascript)");
;
;
;
;
function SportsHub() {
    const [selectedSport, setSelectedSport] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('football');
    const [sportData, setSportData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [allSports, setAllSports] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [autoRotate, setAutoRotate] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [selectedPost, setSelectedPost] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [selectedSchool, setSelectedSchool] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [view, setView] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('hub');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const fetchSports = async ()=>{
            try {
                const response = await fetch('/api/sports-data', {
                    method: 'POST'
                });
                const data = await response.json();
                setAllSports(data.sports);
            } catch (error) {
                console.error('Error fetching sports list:', error);
            }
        };
        fetchSports();
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const fetchSportData = async ()=>{
            try {
                const response = await fetch(`/api/sports-data?sport=${selectedSport}`);
                const data = await response.json();
                setSportData(data);
            } catch (error) {
                console.error('Error fetching sport data:', error);
            }
        };
        fetchSportData();
    }, [
        selectedSport
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!autoRotate || allSports.length === 0) return;
        const interval = setInterval(()=>{
            setSelectedSport((prev)=>{
                const currentIndex = allSports.indexOf(prev);
                const nextIndex = (currentIndex + 1) % allSports.length;
                return allSports[nextIndex];
            });
        }, 15000);
        return ()=>clearInterval(interval);
    }, [
        autoRotate,
        allSports
    ]);
    if (!sportData) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "text-center text-gray-400 py-4",
            children: "Loading sports data..."
        }, void 0, false, {
            fileName: "[project]/src/components/SportsHub.tsx",
            lineNumber: 98,
            columnNumber: 12
        }, this);
    }
    const getStatusColor = (status)=>{
        switch(status){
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
    const getStatusBadge = (status)=>{
        switch(status){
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
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-3",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex justify-between items-center gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-xs font-bold text-nescac-gold",
                                children: "🏆 SPORTS HUB"
                            }, void 0, false, {
                                fileName: "[project]/src/components/SportsHub.tsx",
                                lineNumber: 132,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setAutoRotate(!autoRotate),
                                className: "text-xs font-bold px-2 py-1 rounded bg-gray-700 hover:bg-gray-600 text-white transition-colors",
                                children: autoRotate ? '⏸' : '▶'
                            }, void 0, false, {
                                fileName: "[project]/src/components/SportsHub.tsx",
                                lineNumber: 133,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/SportsHub.tsx",
                        lineNumber: 131,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid grid-cols-2 gap-1",
                        children: allSports.map((sport)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setSelectedSport(sport),
                                className: `px-2 py-2 rounded text-xs font-bold transition-all border-2 ${selectedSport === sport ? 'bg-gray-700 border-nescac-gold text-nescac-gold' : 'bg-gray-800 border-gray-700 hover:bg-gray-700 text-white'}`,
                                children: sport === 'cross-country' ? 'XC' : sport.charAt(0).toUpperCase() + sport.slice(1).replace('-', ' ')
                            }, sport, false, {
                                fileName: "[project]/src/components/SportsHub.tsx",
                                lineNumber: 144,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/SportsHub.tsx",
                        lineNumber: 142,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/SportsHub.tsx",
                lineNumber: 130,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-gradient-to-r from-blue-900 to-purple-900 p-2 rounded-lg border border-blue-600",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-xs font-bold text-blue-200",
                    children: [
                        sportData.emoji,
                        " ",
                        sportData.sport.toUpperCase()
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/SportsHub.tsx",
                    lineNumber: 161,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/SportsHub.tsx",
                lineNumber: 160,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-[#0f1419] p-3 rounded-lg border-2 border-green-700",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs font-bold text-green-300 mb-2",
                        children: "📊 GAMES & SCORES"
                    }, void 0, false, {
                        fileName: "[project]/src/components/SportsHub.tsx",
                        lineNumber: 166,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-2",
                        children: sportData.liveGames.map((game)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `p-2 rounded border-2 ${getStatusColor(game.status)}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex justify-between items-start mb-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-xs font-bold text-white",
                                                children: [
                                                    game.home,
                                                    " vs ",
                                                    game.away
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/SportsHub.tsx",
                                                lineNumber: 174,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-xs font-bold",
                                                children: getStatusBadge(game.status)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/SportsHub.tsx",
                                                lineNumber: 175,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/SportsHub.tsx",
                                        lineNumber: 173,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-sm font-bold",
                                        children: game.score
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/SportsHub.tsx",
                                        lineNumber: 177,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-xs text-gray-300 mt-1",
                                        children: game.time
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/SportsHub.tsx",
                                        lineNumber: 178,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, game.id, true, {
                                fileName: "[project]/src/components/SportsHub.tsx",
                                lineNumber: 169,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/SportsHub.tsx",
                        lineNumber: 167,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/SportsHub.tsx",
                lineNumber: 165,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-[#0f1419] p-3 rounded-lg border-2 border-yellow-700",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs font-bold text-yellow-300 mb-2",
                        children: "🏅 STANDINGS"
                    }, void 0, false, {
                        fileName: "[project]/src/components/SportsHub.tsx",
                        lineNumber: 186,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-1 text-xs",
                        children: sportData.standings.map((standing, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between items-center p-1 bg-gray-800 rounded",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-semibold",
                                        children: [
                                            idx + 1,
                                            ". ",
                                            standing.school
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/SportsHub.tsx",
                                        lineNumber: 193,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-gray-400",
                                        children: standing.record
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/SportsHub.tsx",
                                        lineNumber: 196,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, standing.school, true, {
                                fileName: "[project]/src/components/SportsHub.tsx",
                                lineNumber: 189,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/SportsHub.tsx",
                        lineNumber: 187,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/SportsHub.tsx",
                lineNumber: 185,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-[#0f1419] p-3 rounded-lg border-2 border-orange-700",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs font-bold text-orange-300 mb-2",
                        children: "🔥 HOT POSTS (r/nescac)"
                    }, void 0, false, {
                        fileName: "[project]/src/components/SportsHub.tsx",
                        lineNumber: 204,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-2",
                        children: sportData.news.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                onClick: ()=>setSelectedPost(item),
                                className: "p-2 bg-gray-800 hover:bg-gray-750 rounded cursor-pointer transition-all border border-gray-700 hover:border-nescac-gold hover:shadow-lg",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex gap-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex flex-col items-center gap-1 flex-shrink-0",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-lg",
                                                    children: "⬆️"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/SportsHub.tsx",
                                                    lineNumber: 214,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-xs font-bold text-orange-400",
                                                    children: item.upvotes
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/SportsHub.tsx",
                                                    lineNumber: 215,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/SportsHub.tsx",
                                            lineNumber: 213,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex-1 min-w-0",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-xs font-bold text-white break-words",
                                                    children: item.headline
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/SportsHub.tsx",
                                                    lineNumber: 218,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex gap-2 mt-1",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            onClick: (e)=>{
                                                                e.stopPropagation();
                                                                setSelectedSchool(item.school);
                                                                setView('subreddit');
                                                            },
                                                            className: "text-xs text-gray-400 hover:text-nescac-orange transition-colors",
                                                            children: [
                                                                "r/",
                                                                item.school.toLowerCase()
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/SportsHub.tsx",
                                                            lineNumber: 220,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-xs text-gray-500",
                                                            children: [
                                                                "• ",
                                                                item.timestamp
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/components/SportsHub.tsx",
                                                            lineNumber: 230,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/SportsHub.tsx",
                                                    lineNumber: 219,
                                                    columnNumber: 19
                                                }, this),
                                                item.comments && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-xs text-gray-500 mt-1",
                                                    children: [
                                                        "💬 ",
                                                        item.comments.length,
                                                        " comments"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/SportsHub.tsx",
                                                    lineNumber: 233,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/SportsHub.tsx",
                                            lineNumber: 217,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/SportsHub.tsx",
                                    lineNumber: 212,
                                    columnNumber: 15
                                }, this)
                            }, item.id, false, {
                                fileName: "[project]/src/components/SportsHub.tsx",
                                lineNumber: 207,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/SportsHub.tsx",
                        lineNumber: 205,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/SportsHub.tsx",
                lineNumber: 203,
                columnNumber: 7
            }, this),
            view === 'subreddit' && selectedSchool && sportData && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$SubredditView$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                school: selectedSchool,
                posts: sportData.news.map((post, idx)=>({
                        id: post.id,
                        headline: post.headline,
                        school: post.school,
                        timestamp: post.timestamp,
                        upvotes: post.upvotes,
                        commentCount: post.comments?.length || 0,
                        comments: post.comments || []
                    })),
                onBack: ()=>{
                    setView('hub');
                    setSelectedSchool(null);
                },
                onPostClick: (post)=>setSelectedPost(post)
            }, void 0, false, {
                fileName: "[project]/src/components/SportsHub.tsx",
                lineNumber: 244,
                columnNumber: 9
            }, this),
            selectedPost && view === 'hub' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$PostDiscussion$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                post: {
                    id: selectedPost.id,
                    headline: selectedPost.headline,
                    school: selectedPost.school,
                    timestamp: selectedPost.timestamp,
                    upvotes: selectedPost.upvotes,
                    comments: selectedPost.comments || []
                },
                onClose: ()=>setSelectedPost(null),
                onCommentAdded: (newComment)=>{
                    setSelectedPost((prev)=>prev ? {
                            ...prev,
                            comments: [
                                ...prev.comments,
                                newComment
                            ]
                        } : null);
                }
            }, void 0, false, {
                fileName: "[project]/src/components/SportsHub.tsx",
                lineNumber: 265,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "text-xs text-gray-500 text-center pt-2",
                children: "💡 Auto-rotates every 15 seconds"
            }, void 0, false, {
                fileName: "[project]/src/components/SportsHub.tsx",
                lineNumber: 283,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/SportsHub.tsx",
        lineNumber: 128,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/SubredditView.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>SubredditView
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$PostDiscussion$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/PostDiscussion.tsx [app-ssr] (ecmascript)");
;
;
;
function SubredditView({ school, posts, onBack, onPostClick }) {
    const [selectedPost, setSelectedPost] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [localPosts, setLocalPosts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(posts);
    const [sortBy, setSortBy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('hot');
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        setLocalPosts(posts);
    }, [
        posts
    ]);
    const sortedPosts = [
        ...localPosts
    ].sort((a, b)=>{
        if (sortBy === 'hot') return b.upvotes - a.upvotes;
        if (sortBy === 'new') return 0; // Already in order
        if (sortBy === 'top') return b.upvotes - a.upvotes;
        return 0;
    });
    const handleUpvotePost = (postId)=>{
        setLocalPosts((prevPosts)=>prevPosts.map((p)=>p.id === postId ? {
                    ...p,
                    upvotes: p.upvotes + 1
                } : p));
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 bg-[#0f1419] z-50 overflow-y-auto",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sticky top-0 bg-[#1a1f27] border-b-2 border-nescac-gold p-4 flex items-center gap-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: onBack,
                        className: "text-2xl text-gray-400 hover:text-white transition-colors",
                        children: "←"
                    }, void 0, false, {
                        fileName: "[project]/src/components/SubredditView.tsx",
                        lineNumber: 49,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "text-2xl font-bold text-white",
                                children: [
                                    "r/",
                                    school.toLowerCase()
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/SubredditView.tsx",
                                lineNumber: 56,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-sm text-gray-400",
                                children: "NESCAC Sports Community"
                            }, void 0, false, {
                                fileName: "[project]/src/components/SubredditView.tsx",
                                lineNumber: 57,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/SubredditView.tsx",
                        lineNumber: 55,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/SubredditView.tsx",
                lineNumber: 48,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-[#1a1f27] p-4 border-b border-gray-700 flex gap-2",
                children: [
                    'hot',
                    'new',
                    'top'
                ].map((type)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setSortBy(type),
                        className: `px-4 py-2 rounded font-semibold text-sm transition-all ${sortBy === type ? 'bg-nescac-orange text-black' : 'bg-gray-700 text-white hover:bg-gray-600'}`,
                        children: [
                            type === 'hot' ? '🔥' : type === 'new' ? '✨' : '⭐',
                            " ",
                            type.charAt(0).toUpperCase() + type.slice(1)
                        ]
                    }, type, true, {
                        fileName: "[project]/src/components/SubredditView.tsx",
                        lineNumber: 64,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/SubredditView.tsx",
                lineNumber: 62,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "max-w-2xl mx-auto p-4 space-y-3",
                children: sortedPosts.map((post)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        onClick: ()=>setSelectedPost(post),
                        className: "bg-[#1a1f27] hover:bg-[#242a32] rounded-lg p-4 border border-gray-700 hover:border-nescac-gold transition-all cursor-pointer",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col items-center gap-1 flex-shrink-0",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: (e)=>{
                                                e.stopPropagation();
                                                handleUpvotePost(post.id);
                                            },
                                            className: "text-lg hover:text-orange-400 transition-colors",
                                            children: "⬆️"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/SubredditView.tsx",
                                            lineNumber: 88,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xs font-bold text-orange-400",
                                            children: post.upvotes
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/SubredditView.tsx",
                                            lineNumber: 97,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            className: "text-lg hover:text-blue-400 transition-colors mt-2",
                                            children: "⬇️"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/SubredditView.tsx",
                                            lineNumber: 98,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/SubredditView.tsx",
                                    lineNumber: 87,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex-1 min-w-0",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm font-bold text-white break-words mb-2",
                                            children: post.headline
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/SubredditView.tsx",
                                            lineNumber: 103,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex gap-2 items-center text-xs text-gray-400",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: "Posted by NESCAC Sports"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/SubredditView.tsx",
                                                    lineNumber: 105,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: [
                                                        "• ",
                                                        post.timestamp
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/SubredditView.tsx",
                                                    lineNumber: 106,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/SubredditView.tsx",
                                            lineNumber: 104,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex gap-3 mt-3 text-xs text-gray-500",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    className: "hover:text-blue-400 transition-colors flex items-center gap-1",
                                                    children: [
                                                        "💬 ",
                                                        post.commentCount,
                                                        " Comments"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/SubredditView.tsx",
                                                    lineNumber: 109,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    className: "hover:text-green-400 transition-colors",
                                                    children: "🔄 Share"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/SubredditView.tsx",
                                                    lineNumber: 112,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    className: "hover:text-purple-400 transition-colors",
                                                    children: "🚩 Report"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/SubredditView.tsx",
                                                    lineNumber: 115,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/SubredditView.tsx",
                                            lineNumber: 108,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/SubredditView.tsx",
                                    lineNumber: 102,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/SubredditView.tsx",
                            lineNumber: 86,
                            columnNumber: 13
                        }, this)
                    }, post.id, false, {
                        fileName: "[project]/src/components/SubredditView.tsx",
                        lineNumber: 81,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/SubredditView.tsx",
                lineNumber: 79,
                columnNumber: 7
            }, this),
            selectedPost && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$PostDiscussion$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                post: selectedPost,
                onClose: ()=>setSelectedPost(null),
                onCommentAdded: (newComment)=>{
                    setLocalPosts((prevPosts)=>prevPosts.map((p)=>p.id === selectedPost.id ? {
                                ...p,
                                commentCount: p.commentCount + 1,
                                comments: [
                                    ...p.comments,
                                    newComment
                                ]
                            } : p));
                }
            }, void 0, false, {
                fileName: "[project]/src/components/SubredditView.tsx",
                lineNumber: 127,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/SubredditView.tsx",
        lineNumber: 46,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/SubredditViewWrapper.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>SubredditViewWrapper
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$PostDiscussion$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/PostDiscussion.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
function SubredditViewWrapper({ school, onBack, schoolThemes }) {
    const [posts, setPosts] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [selectedPost, setSelectedPost] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [userUpvotes, setUserUpvotes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(new Set());
    const [userDownvotes, setUserDownvotes] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(new Set());
    const [sortBy, setSortBy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('hot');
    const [showCreatePost, setShowCreatePost] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [newPostTitle, setNewPostTitle] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const defaultThemes = {
        Amherst: {
            banner: 'Amherst Mammoths',
            bgGradient: 'from-purple-900 to-purple-700',
            mascot: 'Mammoths'
        },
        Williams: {
            banner: 'Williams Ephs',
            bgGradient: 'from-blue-900 to-blue-700',
            mascot: 'Ephs'
        },
        Middlebury: {
            banner: 'Middlebury Panthers',
            bgGradient: 'from-blue-800 to-blue-600',
            mascot: 'Panthers'
        },
        Tufts: {
            banner: 'Tufts Jumbos',
            bgGradient: 'from-yellow-900 to-yellow-700',
            mascot: 'Jumbos'
        },
        Bowdoin: {
            banner: 'Bowdoin Polar Bears',
            bgGradient: 'from-cyan-900 to-cyan-700',
            mascot: 'Polar Bears'
        },
        Bates: {
            banner: 'Bates Bobcats',
            bgGradient: 'from-red-900 to-red-700',
            mascot: 'Bobcats'
        },
        Colby: {
            banner: 'Colby Mules',
            bgGradient: 'from-blue-700 to-blue-600',
            mascot: 'Mules'
        },
        Wesleyan: {
            banner: 'Wesleyan Cardinals',
            bgGradient: 'from-red-800 to-red-600',
            mascot: 'Cardinals'
        },
        Hamilton: {
            banner: 'Hamilton Continentals',
            bgGradient: 'from-orange-900 to-orange-700',
            mascot: 'Continentals'
        },
        Trinity: {
            banner: 'Trinity Bantams',
            bgGradient: 'from-blue-950 to-blue-800',
            mascot: 'Bantams'
        },
        'Conn College': {
            banner: 'Conn College Camels',
            bgGradient: 'from-amber-900 to-amber-700',
            mascot: 'Camels'
        }
    };
    const theme = (schoolThemes || defaultThemes)[school] || defaultThemes[school];
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const fetchPosts = async ()=>{
            try {
                const response = await fetch('/api/sports-data', {
                    method: 'POST'
                });
                const data = await response.json();
                const allPosts = [];
                data.sports.forEach((sport)=>{
                    fetch(`/api/sports-data?sport=${sport}`).then((r)=>r.json()).then((d)=>{
                        allPosts.push(...(d.news || []).filter((p)=>p.school === school));
                    });
                });
                setTimeout(()=>{
                    setPosts(allPosts.length > 0 ? allPosts : generateMockPosts(school));
                    setLoading(false);
                }, 500);
            } catch (error) {
                setPosts(generateMockPosts(school));
                setLoading(false);
            }
        };
        fetchPosts();
    }, [
        school
    ]);
    const generateMockPosts = (school)=>{
        return [
            {
                id: `${school}-1`,
                headline: `${school} Athletics Discussion Thread`,
                school,
                timestamp: '2 hours ago',
                upvotes: 234,
                comments: [
                    {
                        id: 'c1',
                        author: 'Fan123',
                        school,
                        content: 'Great game!',
                        upvotes: 12,
                        timestamp: '1 hour ago',
                        avatar: '👤'
                    },
                    {
                        id: 'c2',
                        author: 'Coach_Talk',
                        school,
                        content: 'Amazing performance',
                        upvotes: 8,
                        timestamp: '30 mins ago',
                        avatar: '👤'
                    }
                ]
            },
            {
                id: `${school}-2`,
                headline: `Game Day Thread: ${school} Football`,
                school,
                timestamp: '5 hours ago',
                upvotes: 456,
                comments: [
                    {
                        id: 'c3',
                        author: 'SportsNerd',
                        school,
                        content: 'That play was insane!',
                        upvotes: 23,
                        timestamp: '3 hours ago',
                        avatar: '👤'
                    }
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
    const handleUpvote = (postId)=>{
        if (userDownvotes.has(postId)) {
            setUserDownvotes((prev)=>{
                const newSet = new Set(prev);
                newSet.delete(postId);
                return newSet;
            });
        }
        if (userUpvotes.has(postId)) {
            setUserUpvotes((prev)=>{
                const newSet = new Set(prev);
                newSet.delete(postId);
                return newSet;
            });
            setPosts((prev)=>prev.map((p)=>p.id === postId ? {
                        ...p,
                        upvotes: p.upvotes - 1
                    } : p));
        } else {
            setUserUpvotes((prev)=>new Set(prev).add(postId));
            setPosts((prev)=>prev.map((p)=>p.id === postId ? {
                        ...p,
                        upvotes: p.upvotes + 1
                    } : p));
        }
    };
    const handleDownvote = (postId)=>{
        if (userUpvotes.has(postId)) {
            setUserUpvotes((prev)=>{
                const newSet = new Set(prev);
                newSet.delete(postId);
                return newSet;
            });
        }
        if (userDownvotes.has(postId)) {
            setUserDownvotes((prev)=>{
                const newSet = new Set(prev);
                newSet.delete(postId);
                return newSet;
            });
            setPosts((prev)=>prev.map((p)=>p.id === postId ? {
                        ...p,
                        upvotes: p.upvotes + 1
                    } : p));
        } else {
            setUserDownvotes((prev)=>new Set(prev).add(postId));
            setPosts((prev)=>prev.map((p)=>p.id === postId ? {
                        ...p,
                        upvotes: p.upvotes - 1
                    } : p));
        }
    };
    const handleCreatePost = ()=>{
        if (!newPostTitle.trim()) return;
        const post = {
            id: `${school}-${Date.now()}`,
            headline: newPostTitle,
            school,
            timestamp: 'now',
            upvotes: 1,
            comments: [],
            createdAt: Date.now()
        };
        setPosts([
            post,
            ...posts
        ]);
        setNewPostTitle('');
        setShowCreatePost(false);
        setUserUpvotes((prev)=>new Set(prev).add(post.id));
    };
    const getSortedPosts = ()=>{
        const sorted = [
            ...posts
        ];
        if (sortBy === 'hot') {
            return sorted.sort((a, b)=>b.upvotes - a.upvotes);
        } else if (sortBy === 'new') {
            return sorted.sort((a, b)=>(b.createdAt || 0) - (a.createdAt || 0));
        } else if (sortBy === 'top') {
            return sorted.sort((a, b)=>b.upvotes - a.upvotes);
        }
        return sorted;
    };
    if (loading) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex-1 flex items-center justify-center bg-[#0f1419] text-gray-400",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    "Loading r/",
                    school.toLowerCase(),
                    "..."
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                lineNumber: 171,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/components/SubredditViewWrapper.tsx",
            lineNumber: 170,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex-1 flex flex-col bg-[#0f1419] border-r border-gray-700 overflow-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `bg-gradient-to-r ${theme.bgGradient} p-6 border-b-4 border-nescac-gold`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-4 mb-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: onBack,
                                className: "text-2xl text-white hover:text-gray-200 transition-colors",
                                children: "←"
                            }, void 0, false, {
                                fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                                lineNumber: 180,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        className: "text-4xl font-black text-white drop-shadow-lg",
                                        children: theme.banner
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                                        lineNumber: 187,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm text-white/80 mt-1",
                                        children: [
                                            "r/",
                                            school.toLowerCase().replace(' ', ''),
                                            " • Official Community"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                                        lineNumber: 188,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                                lineNumber: 186,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                        lineNumber: 179,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-2 text-sm text-white/90",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "🏆 NESCAC Conference"
                            }, void 0, false, {
                                fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                                lineNumber: 192,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "•"
                            }, void 0, false, {
                                fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                                lineNumber: 193,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: [
                                    "📊 ",
                                    posts.length,
                                    " Hot Posts"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                                lineNumber: 194,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                        lineNumber: 191,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                lineNumber: 178,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-[#1a1f27] p-4 border-b border-gray-700 space-y-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setShowCreatePost(true),
                        className: "w-full bg-nescac-orange text-black px-4 py-2 rounded font-bold text-sm hover:bg-yellow-400 transition-colors",
                        children: "✍️ Create Post"
                    }, void 0, false, {
                        fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                        lineNumber: 199,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-2",
                        children: [
                            'hot',
                            'new',
                            'top'
                        ].map((type)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setSortBy(type),
                                className: `px-4 py-2 rounded font-semibold text-sm transition-all ${sortBy === type ? 'bg-nescac-orange text-black' : 'bg-gray-700 text-white hover:bg-gray-600'}`,
                                children: [
                                    type === 'hot' ? '🔥' : type === 'new' ? '✨' : '⭐',
                                    " ",
                                    type.charAt(0).toUpperCase() + type.slice(1)
                                ]
                            }, type, true, {
                                fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                                lineNumber: 207,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                        lineNumber: 205,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                lineNumber: 198,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 overflow-y-auto p-4 space-y-3",
                children: getSortedPosts().map((post)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-[#1a1f27] rounded-lg p-4 border border-gray-700 hover:border-nescac-gold transition-all hover:bg-[#242a32]",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col items-center gap-1 flex-shrink-0",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>handleUpvote(post.id),
                                            className: `text-lg transition-colors ${userUpvotes.has(post.id) ? 'text-nescac-orange' : 'text-gray-500 hover:text-nescac-orange'}`,
                                            children: "⬆️"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                                            lineNumber: 230,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-xs font-bold text-nescac-orange",
                                            children: post.upvotes
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                                            lineNumber: 238,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>handleDownvote(post.id),
                                            className: `text-lg transition-colors ${userDownvotes.has(post.id) ? 'text-blue-400' : 'text-gray-500 hover:text-blue-400'}`,
                                            children: "⬇️"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                                            lineNumber: 239,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                                    lineNumber: 229,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex-1 min-w-0 cursor-pointer",
                                    onClick: ()=>setSelectedPost(post),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-sm font-bold text-white break-words mb-2 hover:text-nescac-orange transition-colors",
                                            children: post.headline
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                                            lineNumber: 249,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex gap-2 items-center text-xs text-gray-400",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "font-semibold",
                                                    children: "Posted by NESCAC Sports"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                                                    lineNumber: 251,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: [
                                                        "• ",
                                                        post.timestamp
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                                                    lineNumber: 252,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                                            lineNumber: 250,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex gap-3 mt-3 text-xs text-gray-500",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: (e)=>{
                                                        e.stopPropagation();
                                                        setSelectedPost(post);
                                                    },
                                                    className: "hover:text-blue-400 transition-colors",
                                                    children: [
                                                        "💬 ",
                                                        post.comments?.length || 0,
                                                        " Comments"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                                                    lineNumber: 255,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    className: "hover:text-green-400 transition-colors",
                                                    children: "🔄 Share"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                                                    lineNumber: 264,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    className: "hover:text-purple-400 transition-colors",
                                                    children: "🚩 Report"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                                                    lineNumber: 267,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                                            lineNumber: 254,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                                    lineNumber: 248,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                            lineNumber: 228,
                            columnNumber: 13
                        }, this)
                    }, post.id, false, {
                        fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                        lineNumber: 224,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                lineNumber: 222,
                columnNumber: 7
            }, this),
            selectedPost && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$PostDiscussion$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                post: {
                    id: selectedPost.id,
                    headline: selectedPost.headline,
                    school: selectedPost.school,
                    timestamp: selectedPost.timestamp,
                    upvotes: selectedPost.upvotes,
                    comments: selectedPost.comments || []
                },
                onClose: ()=>setSelectedPost(null),
                onCommentAdded: (newComment)=>{
                    setPosts((prev)=>prev.map((p)=>p.id === selectedPost.id ? {
                                ...p,
                                comments: [
                                    ...p.comments || [],
                                    newComment
                                ]
                            } : p));
                    setSelectedPost((prev)=>prev ? {
                            ...prev,
                            comments: [
                                ...prev.comments || [],
                                newComment
                            ]
                        } : null);
                }
            }, void 0, false, {
                fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                lineNumber: 278,
                columnNumber: 9
            }, this),
            showCreatePost && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-[#1a1f27] rounded-lg border-2 border-nescac-gold w-full max-w-md p-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            className: "text-xl font-bold text-white mb-4",
                            children: [
                                "Create a Post in r/",
                                school.toLowerCase()
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                            lineNumber: 306,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                            type: "text",
                            value: newPostTitle,
                            onChange: (e)=>setNewPostTitle(e.target.value),
                            placeholder: "What's on your mind? Post your thoughts...",
                            className: "w-full bg-gray-800 text-white px-4 py-3 rounded text-sm placeholder-gray-500 outline-none border border-gray-700 focus:border-nescac-gold mb-4 resize-none",
                            onKeyPress: (e)=>e.key === 'Enter' && handleCreatePost()
                        }, void 0, false, {
                            fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                            lineNumber: 307,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: handleCreatePost,
                                    disabled: !newPostTitle.trim(),
                                    className: "flex-1 bg-nescac-orange text-black px-4 py-2 rounded font-bold text-sm hover:bg-yellow-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
                                    children: "Post"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                                    lineNumber: 316,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>{
                                        setShowCreatePost(false);
                                        setNewPostTitle('');
                                    },
                                    className: "flex-1 bg-gray-700 text-white px-4 py-2 rounded font-bold text-sm hover:bg-gray-600 transition-colors",
                                    children: "Cancel"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                                    lineNumber: 323,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                            lineNumber: 315,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                    lineNumber: 305,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                lineNumber: 304,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `bg-gradient-to-r ${theme.bgGradient} p-4 border-t-4 border-nescac-gold text-center`,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-white font-bold text-sm",
                    children: [
                        "Go ",
                        theme.mascot,
                        "! 💪"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                    lineNumber: 338,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/SubredditViewWrapper.tsx",
                lineNumber: 337,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/SubredditViewWrapper.tsx",
        lineNumber: 177,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/TournamentBrackets.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>TournamentBrackets
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
;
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
    'Conn College'
];
function TournamentBrackets({ onSubmit, submitted }) {
    const [sport, setSport] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('basketball');
    const [quarterfinals, setQuarterfinals] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const [semifinals, setSemifinals] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const [champion, setChampion] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const handleQuarterfinalPick = (slot, school)=>{
        setQuarterfinals({
            ...quarterfinals,
            [slot]: school
        });
    };
    const handleSemifinalPick = (slot, school)=>{
        setSemifinals({
            ...semifinals,
            [slot]: school
        });
    };
    const handleSubmit = ()=>{
        const bracketData = {
            sport,
            quarterfinals,
            semifinals,
            champion,
            timestamp: Date.now()
        };
        onSubmit(bracketData);
    };
    const quarterfinalistCount = Object.keys(quarterfinals).length;
    const semifinalistCount = Object.keys(semifinals).length;
    const isComplete = quarterfinalistCount === 4 && semifinalistCount === 2 && champion;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex-1 flex flex-col bg-slate-900 overflow-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "p-6 border-b border-slate-700",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "text-2xl font-black text-white mb-2",
                        children: "🏆 Tournament Brackets"
                    }, void 0, false, {
                        fileName: "[project]/src/components/TournamentBrackets.tsx",
                        lineNumber: 44,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm text-slate-400",
                        children: "Pick your NESCAC champions and earn +30 NESCAC Bucks"
                    }, void 0, false, {
                        fileName: "[project]/src/components/TournamentBrackets.tsx",
                        lineNumber: 45,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-4 mt-4",
                        children: [
                            'basketball',
                            'hockey'
                        ].map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setSport(s),
                                className: `px-4 py-2 rounded font-semibold text-sm transition-all ${sport === s ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`,
                                children: [
                                    s === 'basketball' ? '🏀' : '🏒',
                                    " ",
                                    s.charAt(0).toUpperCase() + s.slice(1)
                                ]
                            }, s, true, {
                                fileName: "[project]/src/components/TournamentBrackets.tsx",
                                lineNumber: 49,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/TournamentBrackets.tsx",
                        lineNumber: 47,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/TournamentBrackets.tsx",
                lineNumber: 43,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex-1 overflow-y-auto p-6 space-y-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-lg font-bold text-blue-300 mb-4",
                                children: "Quarterfinals"
                            }, void 0, false, {
                                fileName: "[project]/src/components/TournamentBrackets.tsx",
                                lineNumber: 67,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-2 gap-3",
                                children: [
                                    'QF1',
                                    'QF2',
                                    'QF3',
                                    'QF4'
                                ].map((slot)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                        value: quarterfinals[slot] || '',
                                        onChange: (e)=>handleQuarterfinalPick(slot, e.target.value),
                                        className: "bg-slate-800 border border-slate-700 text-white px-3 py-2 rounded font-medium text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "",
                                                children: "Select team..."
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/TournamentBrackets.tsx",
                                                lineNumber: 76,
                                                columnNumber: 17
                                            }, this),
                                            SCHOOLS.map((school)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: school,
                                                    children: school
                                                }, school, false, {
                                                    fileName: "[project]/src/components/TournamentBrackets.tsx",
                                                    lineNumber: 78,
                                                    columnNumber: 19
                                                }, this))
                                        ]
                                    }, slot, true, {
                                        fileName: "[project]/src/components/TournamentBrackets.tsx",
                                        lineNumber: 70,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/TournamentBrackets.tsx",
                                lineNumber: 68,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/TournamentBrackets.tsx",
                        lineNumber: 66,
                        columnNumber: 9
                    }, this),
                    quarterfinalistCount >= 2 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-lg font-bold text-purple-300 mb-4",
                                children: "Semifinals"
                            }, void 0, false, {
                                fileName: "[project]/src/components/TournamentBrackets.tsx",
                                lineNumber: 88,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-2 gap-3",
                                children: [
                                    'SF1',
                                    'SF2'
                                ].map((slot)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                        value: semifinals[slot] || '',
                                        onChange: (e)=>handleSemifinalPick(slot, e.target.value),
                                        className: "bg-slate-800 border border-slate-700 text-white px-3 py-2 rounded font-medium text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: "",
                                                children: "Select team..."
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/TournamentBrackets.tsx",
                                                lineNumber: 97,
                                                columnNumber: 19
                                            }, this),
                                            SCHOOLS.map((school)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: school,
                                                    children: school
                                                }, school, false, {
                                                    fileName: "[project]/src/components/TournamentBrackets.tsx",
                                                    lineNumber: 99,
                                                    columnNumber: 21
                                                }, this))
                                        ]
                                    }, slot, true, {
                                        fileName: "[project]/src/components/TournamentBrackets.tsx",
                                        lineNumber: 91,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/TournamentBrackets.tsx",
                                lineNumber: 89,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/TournamentBrackets.tsx",
                        lineNumber: 87,
                        columnNumber: 11
                    }, this),
                    semifinalistCount >= 2 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-lg font-bold text-yellow-300 mb-4",
                                children: "Championship"
                            }, void 0, false, {
                                fileName: "[project]/src/components/TournamentBrackets.tsx",
                                lineNumber: 110,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                value: champion,
                                onChange: (e)=>setChampion(e.target.value),
                                className: "w-full bg-slate-800 border border-slate-700 text-white px-3 py-2 rounded font-medium text-sm focus:ring-2 focus:ring-yellow-500 focus:border-transparent",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: "",
                                        children: "Select champion..."
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/TournamentBrackets.tsx",
                                        lineNumber: 116,
                                        columnNumber: 15
                                    }, this),
                                    SCHOOLS.map((school)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: school,
                                            children: school
                                        }, school, false, {
                                            fileName: "[project]/src/components/TournamentBrackets.tsx",
                                            lineNumber: 118,
                                            columnNumber: 17
                                        }, this))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/TournamentBrackets.tsx",
                                lineNumber: 111,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/TournamentBrackets.tsx",
                        lineNumber: 109,
                        columnNumber: 11
                    }, this),
                    isComplete && !submitted && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: handleSubmit,
                        className: "w-full bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-3 rounded-lg font-bold text-lg hover:shadow-lg transition-all",
                        children: "✓ Submit Bracket • +100 NESCAC Bucks"
                    }, void 0, false, {
                        fileName: "[project]/src/components/TournamentBrackets.tsx",
                        lineNumber: 126,
                        columnNumber: 11
                    }, this),
                    submitted && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-green-900/20 border border-green-800 rounded-lg p-4 text-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-green-300 font-bold",
                                children: "✓ Bracket Submitted!"
                            }, void 0, false, {
                                fileName: "[project]/src/components/TournamentBrackets.tsx",
                                lineNumber: 136,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-green-400 text-sm mt-1",
                                children: "+100 NESCAC Bucks earned"
                            }, void 0, false, {
                                fileName: "[project]/src/components/TournamentBrackets.tsx",
                                lineNumber: 137,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/TournamentBrackets.tsx",
                        lineNumber: 135,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/TournamentBrackets.tsx",
                lineNumber: 64,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/TournamentBrackets.tsx",
        lineNumber: 42,
        columnNumber: 5
    }, this);
}
}),"[project]/src/components/WagerAndRedeem.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>WagerAndRedeem
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
function WagerAndRedeem({ userBucks, onPlaceWager, onRedeemItem, activeWagers }) {
    const [activeTab, setActiveTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('wager');
    const [games, setGames] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [selectedGame, setSelectedGame] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [wagerAmount, setWagerAmount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(10);
    const [wagerResult, setWagerResult] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const fetchGames = async ()=>{
            try {
                const response = await fetch('/api/wagers');
                const data = await response.json();
                setGames(data.games);
                if (data.games.length > 0) {
                    setSelectedGame(data.games[0]);
                }
            } catch (error) {
                console.error('Error fetching games:', error);
            }
        };
        fetchGames();
    }, []);
    const handleWager = async (prediction)=>{
        if (!selectedGame || wagerAmount <= 0 || wagerAmount > userBucks) {
            setWagerResult('❌ Invalid wager amount');
            return;
        }
        try {
            const result = await onPlaceWager(selectedGame.id, prediction, wagerAmount);
            setWagerResult(result.message);
            setWagerAmount(10);
            setTimeout(()=>setWagerResult(null), 3000);
        } catch (error) {
            setWagerResult('❌ Error placing wager');
        }
    };
    const redeemItems = [
        {
            id: 'r1',
            name: 'NESCAC Jersey',
            cost: 100,
            emoji: '👕',
            category: 'Merch',
            description: 'Official NESCAC hoodie',
            rarity: 'common'
        },
        {
            id: 'r2',
            name: 'Rivalry Hat',
            cost: 75,
            emoji: '🧢',
            category: 'Merch',
            description: 'Team hat + merch',
            rarity: 'common'
        },
        {
            id: 'r3',
            name: 'VIP Stadium Pass',
            cost: 250,
            emoji: '🎟️',
            category: 'Experience',
            description: 'Free NESCAC game entry',
            rarity: 'rare'
        },
        {
            id: 'r4',
            name: '🏈 Signed Football',
            cost: 500,
            emoji: '🏈',
            category: 'Collectible',
            description: 'Signed by NESCAC legend',
            rarity: 'epic'
        },
        {
            id: 'r5',
            name: '🚌 Peter Pan Bus Ticket',
            cost: 1500,
            emoji: '🚌',
            category: 'Premium',
            description: 'Free round-trip bus ticket anywhere',
            rarity: 'legendary'
        },
        {
            id: 'r6',
            name: '🎓 NESCAC Championship Ring',
            cost: 2000,
            emoji: '💍',
            category: 'Premium',
            description: 'Replica championship ring',
            rarity: 'legendary'
        }
    ];
    const rarityColors = {
        common: 'bg-gray-700 border-gray-500',
        rare: 'bg-blue-900 border-blue-500',
        epic: 'bg-purple-900 border-purple-500',
        legendary: 'bg-yellow-900 border-yellow-500'
    };
    const rarityText = {
        common: 'text-gray-200',
        rare: 'text-blue-200',
        epic: 'text-purple-200',
        legendary: 'text-yellow-200'
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex gap-2 border-b-2 border-gray-700 pb-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setActiveTab('wager'),
                        className: `px-4 py-2 font-bold text-sm transition-all rounded-t ${activeTab === 'wager' ? 'bg-nescac-orange text-black' : 'bg-gray-800 text-white hover:bg-gray-700'}`,
                        children: "🎰 Wager"
                    }, void 0, false, {
                        fileName: "[project]/src/components/WagerAndRedeem.tsx",
                        lineNumber: 155,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>setActiveTab('redeem'),
                        className: `px-4 py-2 font-bold text-sm transition-all rounded-t ${activeTab === 'redeem' ? 'bg-nescac-orange text-black' : 'bg-gray-800 text-white hover:bg-gray-700'}`,
                        children: "🎁 Redeem"
                    }, void 0, false, {
                        fileName: "[project]/src/components/WagerAndRedeem.tsx",
                        lineNumber: 165,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/WagerAndRedeem.tsx",
                lineNumber: 154,
                columnNumber: 7
            }, this),
            activeTab === 'wager' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-3",
                children: [
                    activeWagers.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-green-900/30 border border-green-700 p-3 rounded-lg",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs font-bold text-green-300 mb-2",
                                children: "📊 ACTIVE WAGERS"
                            }, void 0, false, {
                                fileName: "[project]/src/components/WagerAndRedeem.tsx",
                                lineNumber: 182,
                                columnNumber: 15
                            }, this),
                            activeWagers.slice(0, 3).map((w)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-xs text-green-200 py-1",
                                    children: [
                                        w.prediction,
                                        " @ x",
                                        (w.potentialWinnings / w.amount).toFixed(1),
                                        " = +",
                                        w.potentialWinnings
                                    ]
                                }, w.id, true, {
                                    fileName: "[project]/src/components/WagerAndRedeem.tsx",
                                    lineNumber: 184,
                                    columnNumber: 17
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/WagerAndRedeem.tsx",
                        lineNumber: 181,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-[#0f1419] p-3 rounded-lg border border-gray-700",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs font-bold text-gray-300 mb-2",
                                children: "SELECT GAME"
                            }, void 0, false, {
                                fileName: "[project]/src/components/WagerAndRedeem.tsx",
                                lineNumber: 193,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-2",
                                children: games.filter((g)=>g.status !== 'finished').map((game)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setSelectedGame(game),
                                        className: `w-full text-left p-2 rounded text-xs font-semibold transition-all border ${selectedGame?.id === game.id ? 'bg-nescac-orange border-nescac-gold text-black' : 'bg-gray-800 border-gray-700 hover:bg-gray-700 text-white'}`,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex justify-between",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: game.matchup
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/WagerAndRedeem.tsx",
                                                    lineNumber: 206,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: game.status === 'live' ? '🔴 LIVE' : '📅 UPCOMING'
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/WagerAndRedeem.tsx",
                                                    lineNumber: 207,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/WagerAndRedeem.tsx",
                                            lineNumber: 205,
                                            columnNumber: 19
                                        }, this)
                                    }, game.id, false, {
                                        fileName: "[project]/src/components/WagerAndRedeem.tsx",
                                        lineNumber: 196,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/src/components/WagerAndRedeem.tsx",
                                lineNumber: 194,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/WagerAndRedeem.tsx",
                        lineNumber: 192,
                        columnNumber: 11
                    }, this),
                    selectedGame && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-[#0f1419] p-3 rounded-lg border-2 border-green-700",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs font-bold text-green-300 mb-3",
                                children: "🎯 PLACE WAGER"
                            }, void 0, false, {
                                fileName: "[project]/src/components/WagerAndRedeem.tsx",
                                lineNumber: 217,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-2 gap-2 mb-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>handleWager(selectedGame.teams.home),
                                        className: "p-2 bg-blue-900 hover:bg-blue-800 rounded border border-blue-600 text-xs font-bold text-white transition-colors",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: selectedGame.teams.home
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/WagerAndRedeem.tsx",
                                                lineNumber: 225,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-green-300",
                                                children: [
                                                    selectedGame.odds.home,
                                                    "x"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/WagerAndRedeem.tsx",
                                                lineNumber: 226,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/WagerAndRedeem.tsx",
                                        lineNumber: 221,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>handleWager(selectedGame.teams.away),
                                        className: "p-2 bg-purple-900 hover:bg-purple-800 rounded border border-purple-600 text-xs font-bold text-white transition-colors",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: selectedGame.teams.away
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/WagerAndRedeem.tsx",
                                                lineNumber: 232,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-green-300",
                                                children: [
                                                    selectedGame.odds.away,
                                                    "x"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/WagerAndRedeem.tsx",
                                                lineNumber: 233,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/WagerAndRedeem.tsx",
                                        lineNumber: 228,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/WagerAndRedeem.tsx",
                                lineNumber: 220,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mb-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "text-xs text-gray-300 mb-1 block",
                                        children: "Wager Amount"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/WagerAndRedeem.tsx",
                                        lineNumber: 239,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex gap-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "number",
                                                min: "1",
                                                max: userBucks,
                                                value: wagerAmount,
                                                onChange: (e)=>setWagerAmount(Math.max(1, parseInt(e.target.value) || 10)),
                                                className: "flex-1 bg-gray-700 text-white px-2 py-1 rounded text-xs font-semibold"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/WagerAndRedeem.tsx",
                                                lineNumber: 241,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-xs text-nescac-gold font-bold pt-1",
                                                children: "💰"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/WagerAndRedeem.tsx",
                                                lineNumber: 249,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/WagerAndRedeem.tsx",
                                        lineNumber: 240,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-gray-400 mt-1",
                                        children: [
                                            "Potential: +",
                                            Math.floor(wagerAmount * selectedGame.odds.home)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/WagerAndRedeem.tsx",
                                        lineNumber: 251,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/WagerAndRedeem.tsx",
                                lineNumber: 238,
                                columnNumber: 15
                            }, this),
                            wagerResult && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "p-2 rounded text-xs font-semibold mb-2 bg-green-900 text-green-200",
                                children: wagerResult
                            }, void 0, false, {
                                fileName: "[project]/src/components/WagerAndRedeem.tsx",
                                lineNumber: 257,
                                columnNumber: 17
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/WagerAndRedeem.tsx",
                        lineNumber: 216,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/WagerAndRedeem.tsx",
                lineNumber: 178,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-xs text-gray-300 mb-2",
                        children: "🎁 REDEEM YOUR NESCAC BUCKS"
                    }, void 0, false, {
                        fileName: "[project]/src/components/WagerAndRedeem.tsx",
                        lineNumber: 266,
                        columnNumber: 11
                    }, this),
                    redeemItems.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: `${rarityColors[item.rarity]} p-3 rounded-lg border-2 transition-all hover:shadow-lg`,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex justify-between items-start mb-2",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex gap-2 items-start flex-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-xl",
                                                children: item.emoji
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/WagerAndRedeem.tsx",
                                                lineNumber: 274,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "min-w-0",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: `text-xs font-bold ${rarityText[item.rarity]}`,
                                                        children: item.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/WagerAndRedeem.tsx",
                                                        lineNumber: 276,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-xs text-gray-300",
                                                        children: item.description
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/WagerAndRedeem.tsx",
                                                        lineNumber: 277,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/WagerAndRedeem.tsx",
                                                lineNumber: 275,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/WagerAndRedeem.tsx",
                                        lineNumber: 273,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/WagerAndRedeem.tsx",
                                    lineNumber: 272,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex justify-between items-center",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-sm font-bold text-nescac-gold",
                                            children: [
                                                item.cost,
                                                "💰"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/WagerAndRedeem.tsx",
                                            lineNumber: 282,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>onRedeemItem(item.id, item.cost),
                                            disabled: userBucks < item.cost,
                                            className: `px-3 py-1 rounded font-bold text-xs transition-all ${userBucks >= item.cost ? 'bg-nescac-orange text-black hover:bg-yellow-400' : 'bg-gray-700 text-gray-400 cursor-not-allowed'}`,
                                            children: "Redeem"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/WagerAndRedeem.tsx",
                                            lineNumber: 283,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/WagerAndRedeem.tsx",
                                    lineNumber: 281,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, item.id, true, {
                            fileName: "[project]/src/components/WagerAndRedeem.tsx",
                            lineNumber: 268,
                            columnNumber: 13
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/WagerAndRedeem.tsx",
                lineNumber: 265,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/WagerAndRedeem.tsx",
        lineNumber: 152,
        columnNumber: 5
    }, this);
}
}),"[project]/src/lib/dataManager.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "DataManager",
    ()=>DataManager,
    "default",
    ()=>__TURBOPACK__default__export__
]);
// Data Manager: Loads seed data and merges with live user data
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seedData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/seedData.ts [app-ssr] (ecmascript)");
;
class DataManager {
    static instance;
    seededProfiles = [];
    seededPosts = [];
    seededBrackets = [];
    seededPurchases = [];
    liveProfiles = [];
    livePosts = [];
    liveBrackets = [];
    constructor(){
        this.loadSeedData();
    }
    static getInstance() {
        if (!DataManager.instance) {
            DataManager.instance = new DataManager();
        }
        return DataManager.instance;
    }
    loadSeedData() {
        this.seededProfiles = [
            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seedData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["seedProfiles"]
        ];
        this.seededPosts = [
            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seedData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["seedPosts"]
        ];
        this.seededBrackets = [
            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seedData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["seedBrackets"]
        ];
        this.seededPurchases = [
            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seedData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["seedMerchPurchases"]
        ];
    }
    // Get all profiles (seeded + live)
    getAllProfiles() {
        return [
            ...this.seededProfiles,
            ...this.liveProfiles
        ];
    }
    // Get all posts (seeded + live)
    getAllPosts() {
        return [
            ...this.seededPosts,
            ...this.livePosts
        ];
    }
    // Get all brackets (seeded + live)
    getAllBrackets() {
        return [
            ...this.seededBrackets,
            ...this.liveBrackets
        ];
    }
    // Get purchase history for analysis
    getAllPurchases() {
        return [
            ...this.seededPurchases
        ];
    }
    // Add live data
    addLiveProfile(profile) {
        this.liveProfiles.push(profile);
    }
    addLivePost(post) {
        this.livePosts.push(post);
    }
    addLiveBracket(bracket) {
        this.liveBrackets.push(bracket);
    }
    // Get current data snapshot with stats
    getDataSnapshot() {
        return {
            profiles: this.getAllProfiles(),
            posts: this.getAllPosts(),
            brackets: this.getAllBrackets(),
            purchases: this.getAllPurchases(),
            stats: {
                seededProfileCount: this.seededProfiles.length,
                seededPostCount: this.seededPosts.length,
                seededBracketCount: this.seededBrackets.length,
                liveProfileCount: this.liveProfiles.length,
                livePostCount: this.livePosts.length,
                liveBracketCount: this.liveBrackets.length,
                totalProfiles: this.getAllProfiles().length,
                totalPosts: this.getAllPosts().length,
                totalBrackets: this.getAllBrackets().length
            }
        };
    }
    // Get formatted stats for display
    getStatsForDisplay() {
        const snapshot = this.getDataSnapshot();
        return {
            profiles: snapshot.stats.totalProfiles,
            posts: snapshot.stats.totalPosts,
            brackets: snapshot.stats.totalBrackets,
            seededProfiles: snapshot.stats.seededProfileCount,
            seededPosts: snapshot.stats.seededPostCount,
            seededBrackets: snapshot.stats.seededBracketCount,
            liveAdditions: {
                profiles: snapshot.stats.liveProfileCount,
                posts: snapshot.stats.livePostCount,
                brackets: snapshot.stats.liveBracketCount
            }
        };
    }
    // Get market research data aggregation
    getMarketResearchData() {
        const snapshot = this.getDataSnapshot();
        // Aggregate by school
        const schoolDistribution = {};
        const sentimentBySchool = {};
        const topSpenders = {};
        // Count profiles by school
        snapshot.profiles.forEach((profile)=>{
            schoolDistribution[profile.school] = (schoolDistribution[profile.school] || 0) + 1;
        });
        // Analyze post engagement by school
        snapshot.posts.forEach((post)=>{
            const school = post.authorSchool;
            sentimentBySchool[school] = (sentimentBySchool[school] || 0) + (post.upvotes + post.comments.length * 2);
        });
        // Analyze spending by school
        snapshot.purchases.forEach((purchase)=>{
            topSpenders[purchase.school] = (topSpenders[purchase.school] || 0) + purchase.cost;
        });
        return {
            totalProfiles: snapshot.stats.totalProfiles,
            totalPosts: snapshot.stats.totalPosts,
            totalBrackets: snapshot.stats.totalBrackets,
            schoolDistribution,
            sentimentBySchool,
            topSpenders,
            topPosts: snapshot.posts.sort((a, b)=>b.upvotes - a.upvotes).slice(0, 5).map((p)=>({
                    title: p.title,
                    school: p.authorSchool,
                    upvotes: p.upvotes,
                    engagement: p.upvotes + p.comments.length * 2
                })),
            researchSignalCounts: snapshot.posts.reduce((acc, post)=>{
                post.researchSignals?.forEach((signal)=>{
                    acc[signal] = (acc[signal] || 0) + 1;
                });
                return acc;
            }, {}),
            bracketTrends: snapshot.brackets.reduce((acc, bracket)=>{
                acc[bracket.school] = (acc[bracket.school] || 0) + 1;
                return acc;
            }, {})
        };
    }
    // Reset to seeded state only (for testing)
    resetToSeededData() {
        this.liveProfiles = [];
        this.livePosts = [];
        this.liveBrackets = [];
    }
}
const __TURBOPACK__default__export__ = DataManager.getInstance();
}),"[project]/src/lib/seedData.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


// NESCAC Hub Pre-Seeded Dataset
// 45 student profiles, 38+ posts with comments, 25 brackets, and merch purchases
__turbopack_context__.s([
    "seedBrackets",
    ()=>seedBrackets,
    "seedDataStats",
    ()=>seedDataStats,
    "seedMerchPurchases",
    ()=>seedMerchPurchases,
    "seedPosts",
    ()=>seedPosts,
    "seedProfiles",
    ()=>seedProfiles
]);
const seedProfiles = [
    // Amherst (8 profiles)
    {
        id: 'p1',
        username: 'mammoth_hoops27',
        school: 'Amherst',
        graduationYear: 2027,
        primaryRole: 'Varsity Athlete',
        avatar: '🏀',
        instagram: '@mammoth.hoops',
        twitter: '@MammothHoops'
    },
    {
        id: 'p2',
        username: 'amherstmedia26',
        school: 'Amherst',
        graduationYear: 2026,
        primaryRole: 'Student Media',
        avatar: '📰',
        twitter: '@AmherstSports'
    },
    {
        id: 'p3',
        username: 'rivals_forever28',
        school: 'Amherst',
        graduationYear: 2028,
        primaryRole: 'Casual Fan',
        avatar: '🦣',
        tiktok: '@amherstrivalry'
    },
    {
        id: 'p4',
        username: 'track_star_26',
        school: 'Amherst',
        graduationYear: 2026,
        primaryRole: 'Varsity Athlete',
        avatar: '🏃',
        instagram: '@amh.xc'
    },
    {
        id: 'p5',
        username: 'student_journo27',
        school: 'Amherst',
        graduationYear: 2027,
        primaryRole: 'Student Media',
        avatar: '✍️',
        twitter: '@AmherstNews'
    },
    {
        id: 'p6',
        username: 'hockey_fan29',
        school: 'Amherst',
        graduationYear: 2029,
        primaryRole: 'Club Athlete',
        avatar: '🏒',
        instagram: '@amh_hockey'
    },
    {
        id: 'p7',
        username: 'alumni_memorials',
        school: 'Amherst',
        graduationYear: 'Alumni',
        primaryRole: 'Casual Fan',
        avatar: '🎓',
        twitter: '@AmherstAlumni'
    },
    {
        id: 'p8',
        username: 'lax_bro28',
        school: 'Amherst',
        graduationYear: 2028,
        primaryRole: 'Varsity Athlete',
        avatar: '🥍',
        instagram: '@amh.lax'
    },
    // Williams (8 profiles)
    {
        id: 'p9',
        username: 'eph_puck',
        school: 'Williams',
        graduationYear: 2027,
        primaryRole: 'Varsity Athlete',
        avatar: '🐄',
        instagram: '@ephspuck'
    },
    {
        id: 'p10',
        username: 'williamsfooties26',
        school: 'Williams',
        graduationYear: 2026,
        primaryRole: 'Varsity Athlete',
        avatar: '⚽',
        twitter: '@WilliamsFootie'
    },
    {
        id: 'p11',
        username: 'eph_media28',
        school: 'Williams',
        graduationYear: 2028,
        primaryRole: 'Student Media',
        avatar: '🎥',
        tiktok: '@williams.sports'
    },
    {
        id: 'p12',
        username: 'casual_wil_fan27',
        school: 'Williams',
        graduationYear: 2027,
        primaryRole: 'Casual Fan',
        avatar: '📺',
        instagram: '@wil.fan'
    },
    {
        id: 'p13',
        username: 'rowing_crew26',
        school: 'Williams',
        graduationYear: 2026,
        primaryRole: 'Club Athlete',
        avatar: '🚣',
        instagram: '@williams.crew'
    },
    {
        id: 'p14',
        username: 'williams_alum29',
        school: 'Williams',
        graduationYear: 'Alumni',
        primaryRole: 'Casual Fan',
        avatar: '🎓',
        twitter: '@WilliamsAlumni'
    },
    {
        id: 'p15',
        username: 'tennis_ace28',
        school: 'Williams',
        graduationYear: 2028,
        primaryRole: 'Club Athlete',
        avatar: '🎾',
        instagram: '@williams.tennis'
    },
    {
        id: 'p16',
        username: 'eph_hype26',
        school: 'Williams',
        graduationYear: 2026,
        primaryRole: 'Casual Fan',
        avatar: '📢',
        tiktok: '@ephhype'
    },
    // Middlebury (7 profiles)
    {
        id: 'p17',
        username: 'midd_track28',
        school: 'Middlebury',
        graduationYear: 2028,
        primaryRole: 'Varsity Athlete',
        avatar: '🏃',
        instagram: '@midd.xc'
    },
    {
        id: 'p18',
        username: 'middpanther27',
        school: 'Middlebury',
        graduationYear: 2027,
        primaryRole: 'Varsity Athlete',
        avatar: '🐆',
        twitter: '@MiddPanther'
    },
    {
        id: 'p19',
        username: 'midd_media26',
        school: 'Middlebury',
        graduationYear: 2026,
        primaryRole: 'Student Media',
        avatar: '📸',
        twitter: '@Middbury.News'
    },
    {
        id: 'p20',
        username: 'midd_ski_27',
        school: 'Middlebury',
        graduationYear: 2027,
        primaryRole: 'Club Athlete',
        avatar: '⛷️',
        instagram: '@midd.ski'
    },
    {
        id: 'p21',
        username: 'middlebury_fan28',
        school: 'Middlebury',
        graduationYear: 2028,
        primaryRole: 'Casual Fan',
        avatar: '🎉',
        tiktok: '@middvibe'
    },
    {
        id: 'p22',
        username: 'hockey_midd29',
        school: 'Middlebury',
        graduationYear: 2029,
        primaryRole: 'Varsity Athlete',
        avatar: '🏒',
        instagram: '@midd.hockey'
    },
    {
        id: 'p23',
        username: 'midd_alum',
        school: 'Middlebury',
        graduationYear: 'Alumni',
        primaryRole: 'Casual Fan',
        avatar: '🎓',
        twitter: '@MiddAlumni'
    },
    // Tufts (6 profiles)
    {
        id: 'p24',
        username: 'jumbo_bleachers',
        school: 'Tufts',
        graduationYear: 2027,
        primaryRole: 'Casual Fan',
        avatar: '📢',
        tiktok: '@tufts.sports'
    },
    {
        id: 'p25',
        username: 'jumbo_lacrosse26',
        school: 'Tufts',
        graduationYear: 2026,
        primaryRole: 'Varsity Athlete',
        avatar: '🥍',
        instagram: '@tufts.lax'
    },
    {
        id: 'p26',
        username: 'tufts_media28',
        school: 'Tufts',
        graduationYear: 2028,
        primaryRole: 'Student Media',
        avatar: '📰',
        twitter: '@TuftsSports'
    },
    {
        id: 'p27',
        username: 'jumbo_hype27',
        school: 'Tufts',
        graduationYear: 2027,
        primaryRole: 'Casual Fan',
        avatar: '🎺',
        instagram: '@jumbo.hype'
    },
    {
        id: 'p28',
        username: 'tufts_swimmer26',
        school: 'Tufts',
        graduationYear: 2026,
        primaryRole: 'Club Athlete',
        avatar: '🏊',
        instagram: '@tufts.swim'
    },
    {
        id: 'p29',
        username: 'tufts_alum29',
        school: 'Tufts',
        graduationYear: 'Alumni',
        primaryRole: 'Casual Fan',
        avatar: '🎓',
        twitter: '@TuftsAlumni'
    },
    // Bowdoin (5 profiles)
    {
        id: 'p30',
        username: 'polar_puck28',
        school: 'Bowdoin',
        graduationYear: 2028,
        primaryRole: 'Varsity Athlete',
        avatar: '🏒',
        instagram: '@bowdoin.hockey'
    },
    {
        id: 'p31',
        username: 'bowdoin_fan27',
        school: 'Bowdoin',
        graduationYear: 2027,
        primaryRole: 'Casual Fan',
        avatar: '🐻',
        tiktok: '@bowdoinfan'
    },
    {
        id: 'p32',
        username: 'polar_media26',
        school: 'Bowdoin',
        graduationYear: 2026,
        primaryRole: 'Student Media',
        avatar: '📺',
        twitter: '@BowdoinSports'
    },
    {
        id: 'p33',
        username: 'bowdoin_rower29',
        school: 'Bowdoin',
        graduationYear: 2029,
        primaryRole: 'Varsity Athlete',
        avatar: '🚣',
        instagram: '@bowdoin.row'
    },
    {
        id: 'p34',
        username: 'bowdoin_alum',
        school: 'Bowdoin',
        graduationYear: 'Alumni',
        primaryRole: 'Casual Fan',
        avatar: '🎓',
        twitter: '@BowdoinAlumni'
    },
    // Bates, Colby, Wesleyan, Hamilton, Trinity, Conn (5 profiles)
    {
        id: 'p35',
        username: 'bates_bobcat26',
        school: 'Bates',
        graduationYear: 2026,
        primaryRole: 'Varsity Athlete',
        avatar: '🐱',
        instagram: '@bates.sports'
    },
    {
        id: 'p36',
        username: 'colby_mule27',
        school: 'Colby',
        graduationYear: 2027,
        primaryRole: 'Casual Fan',
        avatar: '🫏',
        tiktok: '@colbyhype'
    },
    {
        id: 'p37',
        username: 'wes_cardinal28',
        school: 'Wesleyan',
        graduationYear: 2028,
        primaryRole: 'Club Athlete',
        avatar: '🔴',
        instagram: '@wes.sports'
    },
    {
        id: 'p38',
        username: 'hamilton_cont29',
        school: 'Hamilton',
        graduationYear: 2029,
        primaryRole: 'Casual Fan',
        avatar: '🗽',
        twitter: '@HamiltonSports'
    },
    {
        id: 'p39',
        username: 'trinity_bantam26',
        school: 'Trinity',
        graduationYear: 2026,
        primaryRole: 'Varsity Athlete',
        avatar: '🐔',
        instagram: '@trinity.sports'
    },
    {
        id: 'p40',
        username: 'conncoll_fan27',
        school: 'Conn College',
        graduationYear: 2027,
        primaryRole: 'Casual Fan',
        avatar: '🐫',
        tiktok: '@conncoll'
    },
    {
        id: 'p41',
        username: 'bates_media28',
        school: 'Bates',
        graduationYear: 2028,
        primaryRole: 'Student Media',
        avatar: '📰',
        twitter: '@BatesSports'
    },
    {
        id: 'p42',
        username: 'colby_alum',
        school: 'Colby',
        graduationYear: 'Alumni',
        primaryRole: 'Casual Fan',
        avatar: '🎓',
        twitter: '@ColbyAlumni'
    },
    {
        id: 'p43',
        username: 'wesleyan_media26',
        school: 'Wesleyan',
        graduationYear: 2026,
        primaryRole: 'Student Media',
        avatar: '🎥',
        twitter: '@WesleyanNews'
    },
    {
        id: 'p44',
        username: 'hamilton_fan27',
        school: 'Hamilton',
        graduationYear: 2027,
        primaryRole: 'Club Athlete',
        avatar: '⚽',
        instagram: '@hamilton.soccer'
    },
    {
        id: 'p45',
        username: 'trinity_alum28',
        school: 'Trinity',
        graduationYear: 2028,
        primaryRole: 'Casual Fan',
        avatar: '🎓',
        twitter: '@TrinityAlumni'
    }
];
const seedPosts = [
    // Basketball posts
    {
        id: 'post1',
        author: 'jumbo_bleachers',
        authorSchool: 'Tufts',
        sport: 'Basketball',
        title: 'Tufts vs Amherst: Championship implications',
        content: 'This game is absolutely massive for seeding. If Tufts pulls the upset, they lock in the #2 seed. The energy at the Tufts gym is unreal tonight.',
        upvotes: 342,
        timestamp: '45 mins ago',
        comments: [
            {
                id: 'c1',
                author: 'mammoth_hoops27',
                authorSchool: 'Amherst',
                content: 'Amherst defense is too suffocating. We\'ve been crushing everyone lately. 15-game win streak, baby!',
                upvotes: 189,
                timestamp: '40 mins ago',
                replies: [
                    {
                        id: 'r1',
                        author: 'jumbo_bleachers',
                        authorSchool: 'Tufts',
                        content: 'Respect the confidence, but Tufts has the best three-point shooting in NESCAC. If we get hot from deep, Amherst can\'t keep up.',
                        upvotes: 76,
                        timestamp: '38 mins ago'
                    }
                ]
            },
            {
                id: 'c2',
                author: 'eph_puck',
                authorSchool: 'Williams',
                content: 'Williams-Amherst is shaping up to be the real championship. Both teams undefeated in conference play.',
                upvotes: 234,
                timestamp: '35 mins ago'
            }
        ],
        mediaType: 'image',
        mediaUrl: 'https://example.com/tufts-amherst-game.jpg',
        researchSignals: [
            'High engagement for championship seeding',
            'Three-point shooting preference mentioned',
            'Ticket demand signals (gym capacity comments)'
        ]
    },
    {
        id: 'post2',
        author: 'eph_puck',
        authorSchool: 'Williams',
        sport: 'Basketball',
        title: 'Williams-Middlebury upset potential?',
        content: 'Middlebury is playing lights-out defense this year. Their man-to-man coverage is elite. Could they surprise Williams on Saturday?',
        upvotes: 267,
        timestamp: '1 hour ago',
        comments: [
            {
                id: 'c3',
                author: 'midd_track28',
                authorSchool: 'Middlebury',
                content: 'Middlebury defense is next-level this season. I\'ve been to every home game. The coordination is insane.',
                upvotes: 198,
                timestamp: '55 mins ago'
            },
            {
                id: 'c4',
                author: 'casual_wil_fan27',
                authorSchool: 'Williams',
                content: 'Williams guards are too quick. Middlebury can\'t hang defensively in the perimeter game.',
                upvotes: 145,
                timestamp: '50 mins ago'
            }
        ],
        researchSignals: [
            'Defensive strategy discussion',
            'Saturday game scheduling preference',
            'Venue attendance expectations'
        ]
    },
    {
        id: 'post3',
        author: 'midd_media26',
        authorSchool: 'Middlebury',
        sport: 'Basketball',
        title: 'Friday NIGHT vs. SATURDAY GAMES: Where do you prefer to watch?',
        content: 'Real talk: Friday nights hit different for game attendance. The weekend vibes are unmatched, but Friday late tipoffs are brutal for studying. What\'s your preference? Also—which NESCAC venue has the BEST atmosphere?',
        upvotes: 456,
        timestamp: '2 hours ago',
        comments: [
            {
                id: 'c5',
                author: 'rivals_forever28',
                authorSchool: 'Amherst',
                content: 'Friday night is THE move. Amherst Memorial Gym on a Friday is packed, loud, and everyone\'s ready to go out after. Way better energy.',
                upvotes: 312,
                timestamp: '1h 50m ago'
            },
            {
                id: 'c6',
                author: 'eph_media28',
                authorSchool: 'Williams',
                content: 'Saturday matinees are underrated. Gets people to the game earlier, families can attend, and the daylight makes for better photos.',
                upvotes: 287,
                timestamp: '1h 45m ago'
            },
            {
                id: 'c7',
                author: 'tufts_media28',
                authorSchool: 'Tufts',
                content: 'Honestly, we need streaming on NESCAC+ or something. Can\'t make every game in person with class schedules.',
                upvotes: 198,
                timestamp: '1h 40m ago'
            }
        ],
        researchSignals: [
            'Friday vs Saturday scheduling preference',
            'Venue atmosphere feedback',
            'Streaming service demand',
            'Campus event coordination'
        ]
    },
    // Hockey posts
    {
        id: 'post4',
        author: 'polar_puck28',
        authorSchool: 'Bowdoin',
        sport: 'Ice Hockey',
        title: 'RETRO BOWDOIN HOCKEY JERSEY - who has the best vintage gear?',
        content: 'Just snagged an authentic 1990s Bowdoin hockey jersey at an estate sale. The craftsmanship is insane compared to modern merch. Would totally pay premium for official retro jersey drops. Anyone else into vintage NESCAC gear?',
        upvotes: 523,
        timestamp: '3 hours ago',
        comments: [
            {
                id: 'c8',
                author: 'eph_puck',
                authorSchool: 'Williams',
                content: 'The old Williams hockey jerseys are the cleanest gear ever made. Modern stuff is so generic.',
                upvotes: 401,
                timestamp: '2h 50m ago'
            },
            {
                id: 'c9',
                author: 'hockey_midd29',
                authorSchool: 'Middlebury',
                content: 'Middlebury 1980s reversible practice jerseys are legendary. We need an official retro merch line ASAP.',
                upvotes: 356,
                timestamp: '2h 45m ago'
            },
            {
                id: 'c10',
                author: 'bates_bobcat26',
                authorSchool: 'Bates',
                content: 'If NESCAC launched a retro jersey shop, I\'d buy one from every school. That\'d be sick for tailgates.',
                upvotes: 289,
                timestamp: '2h 40m ago'
            }
        ],
        researchSignals: [
            'High demand for retro hockey jerseys',
            'Premium merch pricing tolerance',
            'Vintage gear collectibility interest',
            'Cross-school merchandise appeal'
        ]
    },
    {
        id: 'post5',
        author: 'hockey_fan29',
        authorSchool: 'Amherst',
        sport: 'Ice Hockey',
        title: 'Best Hockey Bar Near Campus?',
        content: 'Which school has the best spot for watching hockey games? We need dive bars, not fancy clubs. Good beer selection and actual hockey fans who know the sport.',
        upvotes: 298,
        timestamp: '4 hours ago',
        comments: [
            {
                id: 'c11',
                author: 'eph_puck',
                authorSchool: 'Williams',
                content: 'The Orchards in Williamstown is legendary. That\'s where everyone goes after games.',
                upvotes: 234,
                timestamp: '3h 50m ago'
            },
            {
                id: 'c12',
                author: 'midd_track28',
                authorSchool: 'Middlebury',
                content: 'Middlebury has MOZO Brewery. Perfect spot for post-game hangs and they always have hockey on.',
                upvotes: 201,
                timestamp: '3h 45m ago'
            }
        ],
        researchSignals: [
            'Post-game dining/entertainment venue preferences',
            'Local restaurant/bar sponsorship opportunities',
            'Campus dining partnership interest'
        ]
    },
    {
        id: 'post6',
        author: 'eph_puck',
        authorSchool: 'Williams',
        sport: 'Ice Hockey',
        title: 'Williams vs Bowdoin: Historic Rivalry Game Tomorrow',
        content: 'The classic matchup. These two programs have been going at it for decades. Bowdoin\'s goalie is the best in NESCAC this year. Williams has the best offense. This is the game of the season.',
        upvotes: 445,
        timestamp: '5 hours ago',
        comments: [
            {
                id: 'c13',
                author: 'polar_puck28',
                authorSchool: 'Bowdoin',
                content: 'Williams is undefeated at home, but Bowdoin has won the last 3 road matchups. Historic rivalry, but Bowdoin takes this one.',
                upvotes: 321,
                timestamp: '4h 50m ago'
            }
        ],
        researchSignals: [
            'Historic rivalry engagement',
            'Player performance discussion',
            'Home game advantage sentiment'
        ]
    },
    // Football posts
    {
        id: 'post7',
        author: 'eph_media28',
        authorSchool: 'Williams',
        sport: 'Football',
        title: 'THE BIGGEST LITTLE GAME: Amherst vs Williams - Ultimate Tailgate Thread',
        content: 'The Biggest Little Game is TOMORROW. This is the most important game on the NESCAC calendar. The rivalry, the tradition, the atmosphere. Where are you tailgating? What food are you bringing? How hard are you going?',
        upvotes: 678,
        timestamp: '6 hours ago',
        comments: [
            {
                id: 'c14',
                author: 'rivals_forever28',
                authorSchool: 'Amherst',
                content: 'Amherst tailgate at the meadow is insane. We\'re bringing a keg, pulled pork, the works. Amherst takes this one for sure.',
                upvotes: 456,
                timestamp: '5h 50m ago',
                replies: [
                    {
                        id: 'r2',
                        author: 'casual_wil_fan27',
                        authorSchool: 'Williams',
                        content: 'Williams defense is way too strong this year. We\'ve been absolutely shutting people down. Looking forward to showing Amherst what\'s up.',
                        upvotes: 198,
                        timestamp: '5h 45m ago'
                    }
                ]
            },
            {
                id: 'c15',
                author: 'tufts_media28',
                authorSchool: 'Tufts',
                content: 'Biggest Little Game is PEAK college sports. The passion is unreal. Best rivalry in NESCAC by far.',
                upvotes: 334,
                timestamp: '5h 40m ago'
            }
        ],
        mediaType: 'video',
        mediaUrl: 'https://example.com/biggest-little-game-highlights.mp4',
        researchSignals: [
            'High engagement for rivalry games',
            'Tailgate food/beer demand',
            'Event attendance expectations',
            'Campus tradition celebration'
        ]
    },
    {
        id: 'post8',
        author: 'student_journo27',
        authorSchool: 'Amherst',
        sport: 'Football',
        title: 'STREAMING QUALITY COMPLAINT: Why is NESCAC+ so pixelated?',
        content: 'Trying to watch the game remotely and the stream keeps buffering and looking like 480p. Is anyone else having issues? This is 2024 and we can\'t get a solid 1080p stream of NESCAC games?',
        upvotes: 312,
        timestamp: '7 hours ago',
        comments: [
            {
                id: 'c16',
                author: 'williamsfooties26',
                authorSchool: 'Williams',
                content: 'NESCAC+ infrastructure is terrible. For a D3 league we deserve better streaming tech. Alumni want to watch games too.',
                upvotes: 289,
                timestamp: '6h 50m ago'
            },
            {
                id: 'c17',
                author: 'midd_media26',
                authorSchool: 'Middlebury',
                content: 'The YouTube streams are way better when available. Someone needs to push for YouTube as the official platform.',
                upvotes: 267,
                timestamp: '6h 45m ago'
            }
        ],
        researchSignals: [
            'Remote viewership demand',
            'Streaming platform quality complaints',
            'Alumni engagement opportunity',
            'Technology infrastructure needs'
        ]
    },
    // Lacrosse posts
    {
        id: 'post9',
        author: 'lax_bro28',
        authorSchool: 'Amherst',
        sport: 'Lacrosse',
        title: 'Spring Lax Season is BACK: What gear are you running this year?',
        content: 'Spring is coming and lacrosse season is about to be fire. What\'s your setup? New stick? New gloves? Brand preference? I\'m looking to upgrade my gear.',
        upvotes: 234,
        timestamp: '8 hours ago',
        comments: [
            {
                id: 'c18',
                author: 'jumbo_lacrosse26',
                authorSchool: 'Tufts',
                content: 'I\'m running STX heads this year. Best release and ball control in the game. The Crease is unreal.',
                upvotes: 178,
                timestamp: '7h 50m ago'
            },
            {
                id: 'c19',
                author: 'tufts_media28',
                authorSchool: 'Tufts',
                content: 'Warrior or Brine? This is the eternal lax debate. Warrior is classic, Brine is innovation.',
                upvotes: 145,
                timestamp: '7h 45m ago'
            }
        ],
        researchSignals: [
            'Lacrosse equipment brand preferences',
            'Gear purchasing cycles',
            'Performance equipment demand'
        ]
    },
    // Cross Country posts
    {
        id: 'post10',
        author: 'track_star_26',
        authorSchool: 'Amherst',
        sport: 'Cross Country',
        title: 'XC Championship Predictions: Who\'s your pick?',
        content: 'The NESCAC XC Championship is in 3 weeks. Amherst has been crushing it this season. Middlebury always shows up. Williams has some solid distance runners. Who do you think takes it?',
        upvotes: 189,
        timestamp: '9 hours ago',
        comments: [
            {
                id: 'c20',
                author: 'midd_track28',
                authorSchool: 'Middlebury',
                content: 'Middlebury XC is the strongest I\'ve seen it in years. We\'ve got depth and speed. Conference championship is ours.',
                upvotes: 134,
                timestamp: '8h 50m ago'
            }
        ],
        researchSignals: [
            'Championship prediction engagement',
            'Team loyalty indicators',
            'Seasonal event interest'
        ]
    },
    {
        id: 'post11',
        author: 'midd_media26',
        authorSchool: 'Middlebury',
        sport: 'Cross Country',
        title: 'Neon Gear Controversy: Are Bright Racing Kits Trending?',
        content: 'Noticed a bunch of teams running neon and bright colored XC kits this season. Is this becoming a thing? Fashion or functional visibility? Let\'s discuss.',
        upvotes: 156,
        timestamp: '10 hours ago',
        comments: [
            {
                id: 'c21',
                author: 'track_star_26',
                authorSchool: 'Amherst',
                content: 'I love it. The bright kits look fire and they\'re more visible for trail runs. Plus they photograph better for social media.',
                upvotes: 98,
                timestamp: '9h 50m ago'
            }
        ],
        researchSignals: [
            'Athletic apparel trend interest',
            'Social media driven fashion',
            'Team kit customization demand'
        ]
    },
    // NIL/Apparel mention posts
    {
        id: 'post12',
        author: 'mammoth_hoops27',
        authorSchool: 'Amherst',
        sport: 'Basketball',
        title: 'NIL Opportunities: Which NESCAC Athletes Are Monetizing?',
        content: 'Real question: Are NESCAC athletes getting NIL deals? I see some athletes with sponsored content. How does that work at the D3 level? Anyone here got a deal?',
        upvotes: 267,
        timestamp: '11 hours ago',
        comments: [
            {
                id: 'c22',
                author: 'eph_puck',
                authorSchool: 'Williams',
                content: 'Most NIL opportunities at NESCAC are small brands, local athletic wear companies, or protein powder sponsors. Nothing like D1 money.',
                upvotes: 189,
                timestamp: '10h 50m ago'
            }
        ],
        researchSignals: [
            'NIL and athlete monetization interest',
            'Local brand sponsorship opportunities',
            'D3 athlete commercial potential'
        ]
    }
];
const seedBrackets = [
    // Amherst students picking their school
    {
        id: 'br1',
        userId: 'p1',
        username: 'mammoth_hoops27',
        school: 'Amherst',
        graduationYear: 2027,
        sport: 'Basketball',
        predictions: [
            {
                matchup: 'Amherst vs Williams (Final)',
                pick: 'Amherst',
                confidence: 'high'
            },
            {
                matchup: 'Tufts vs Middlebury (Semis)',
                pick: 'Tufts',
                confidence: 'medium'
            }
        ],
        submitTime: Date.now() - 86400000
    },
    {
        id: 'br2',
        userId: 'p3',
        username: 'rivals_forever28',
        school: 'Amherst',
        graduationYear: 2028,
        sport: 'Basketball',
        predictions: [
            {
                matchup: 'Amherst vs Williams (Final)',
                pick: 'Amherst',
                confidence: 'high'
            },
            {
                matchup: 'Tufts vs Middlebury (Semis)',
                pick: 'Middlebury',
                confidence: 'low'
            }
        ],
        submitTime: Date.now() - 86400000
    },
    {
        id: 'br3',
        userId: 'p4',
        username: 'track_star_26',
        school: 'Amherst',
        graduationYear: 2026,
        sport: 'Ice Hockey',
        predictions: [
            {
                matchup: 'Amherst vs Bowdoin (Final)',
                pick: 'Amherst',
                confidence: 'medium'
            },
            {
                matchup: 'Williams vs Middlebury (Semis)',
                pick: 'Williams',
                confidence: 'high'
            }
        ],
        submitTime: Date.now() - 86400000
    },
    // Williams students
    {
        id: 'br4',
        userId: 'p9',
        username: 'eph_puck',
        school: 'Williams',
        graduationYear: 2027,
        sport: 'Basketball',
        predictions: [
            {
                matchup: 'Amherst vs Williams (Final)',
                pick: 'Williams',
                confidence: 'high'
            },
            {
                matchup: 'Tufts vs Middlebury (Semis)',
                pick: 'Tufts',
                confidence: 'medium'
            }
        ],
        submitTime: Date.now() - 86400000
    },
    {
        id: 'br5',
        userId: 'p10',
        username: 'williamsfooties26',
        school: 'Williams',
        graduationYear: 2026,
        sport: 'Ice Hockey',
        predictions: [
            {
                matchup: 'Williams vs Bowdoin (Final)',
                pick: 'Williams',
                confidence: 'high'
            },
            {
                matchup: 'Amherst vs Middlebury (Semis)',
                pick: 'Amherst',
                confidence: 'low'
            }
        ],
        submitTime: Date.now() - 86400000
    },
    {
        id: 'br6',
        userId: 'p12',
        username: 'casual_wil_fan27',
        school: 'Williams',
        graduationYear: 2027,
        sport: 'Basketball',
        predictions: [
            {
                matchup: 'Amherst vs Williams (Final)',
                pick: 'Williams',
                confidence: 'medium'
            },
            {
                matchup: 'Tufts vs Middlebury (Semis)',
                pick: 'Middlebury',
                confidence: 'high'
            }
        ],
        submitTime: Date.now() - 86400000
    },
    // Middlebury students
    {
        id: 'br7',
        userId: 'p17',
        username: 'midd_track28',
        school: 'Middlebury',
        graduationYear: 2028,
        sport: 'Basketball',
        predictions: [
            {
                matchup: 'Amherst vs Williams (Final)',
                pick: 'Williams',
                confidence: 'high'
            },
            {
                matchup: 'Tufts vs Middlebury (Semis)',
                pick: 'Middlebury',
                confidence: 'high'
            }
        ],
        submitTime: Date.now() - 86400000
    },
    {
        id: 'br8',
        userId: 'p18',
        username: 'middpanther27',
        school: 'Middlebury',
        graduationYear: 2027,
        sport: 'Ice Hockey',
        predictions: [
            {
                matchup: 'Amherst vs Bowdoin (Final)',
                pick: 'Bowdoin',
                confidence: 'medium'
            },
            {
                matchup: 'Williams vs Middlebury (Semis)',
                pick: 'Middlebury',
                confidence: 'high'
            }
        ],
        submitTime: Date.now() - 86400000
    },
    {
        id: 'br9',
        userId: 'p20',
        username: 'midd_ski_27',
        school: 'Middlebury',
        graduationYear: 2027,
        sport: 'Basketball',
        predictions: [
            {
                matchup: 'Amherst vs Williams (Final)',
                pick: 'Amherst',
                confidence: 'low'
            },
            {
                matchup: 'Tufts vs Middlebury (Semis)',
                pick: 'Tufts',
                confidence: 'medium'
            }
        ],
        submitTime: Date.now() - 86400000
    },
    // Tufts students
    {
        id: 'br10',
        userId: 'p24',
        username: 'jumbo_bleachers',
        school: 'Tufts',
        graduationYear: 2027,
        sport: 'Basketball',
        predictions: [
            {
                matchup: 'Amherst vs Williams (Final)',
                pick: 'Williams',
                confidence: 'low'
            },
            {
                matchup: 'Tufts vs Middlebury (Semis)',
                pick: 'Tufts',
                confidence: 'high'
            }
        ],
        submitTime: Date.now() - 86400000
    },
    {
        id: 'br11',
        userId: 'p25',
        username: 'jumbo_lacrosse26',
        school: 'Tufts',
        graduationYear: 2026,
        sport: 'Ice Hockey',
        predictions: [
            {
                matchup: 'Amherst vs Bowdoin (Final)',
                pick: 'Williams',
                confidence: 'medium'
            },
            {
                matchup: 'Tufts vs Middlebury (Semis)',
                pick: 'Tufts',
                confidence: 'low'
            }
        ],
        submitTime: Date.now() - 86400000
    },
    // Bowdoin students
    {
        id: 'br12',
        userId: 'p30',
        username: 'polar_puck28',
        school: 'Bowdoin',
        graduationYear: 2028,
        sport: 'Ice Hockey',
        predictions: [
            {
                matchup: 'Amherst vs Bowdoin (Final)',
                pick: 'Bowdoin',
                confidence: 'high'
            },
            {
                matchup: 'Williams vs Middlebury (Semis)',
                pick: 'Williams',
                confidence: 'medium'
            }
        ],
        submitTime: Date.now() - 86400000
    },
    {
        id: 'br13',
        userId: 'p31',
        username: 'bowdoin_fan27',
        school: 'Bowdoin',
        graduationYear: 2027,
        sport: 'Basketball',
        predictions: [
            {
                matchup: 'Amherst vs Williams (Final)',
                pick: 'Amherst',
                confidence: 'medium'
            },
            {
                matchup: 'Tufts vs Middlebury (Semis)',
                pick: 'Tufts',
                confidence: 'high'
            }
        ],
        submitTime: Date.now() - 86400000
    },
    // Additional diverse brackets from smaller schools
    {
        id: 'br14',
        userId: 'p35',
        username: 'bates_bobcat26',
        school: 'Bates',
        graduationYear: 2026,
        sport: 'Basketball',
        predictions: [
            {
                matchup: 'Amherst vs Williams (Final)',
                pick: 'Williams',
                confidence: 'high'
            },
            {
                matchup: 'Tufts vs Middlebury (Semis)',
                pick: 'Middlebury',
                confidence: 'medium'
            }
        ],
        submitTime: Date.now() - 86400000
    },
    {
        id: 'br15',
        userId: 'p36',
        username: 'colby_mule27',
        school: 'Colby',
        graduationYear: 2027,
        sport: 'Ice Hockey',
        predictions: [
            {
                matchup: 'Amherst vs Bowdoin (Final)',
                pick: 'Williams',
                confidence: 'low'
            },
            {
                matchup: 'Williams vs Middlebury (Semis)',
                pick: 'Middlebury',
                confidence: 'high'
            }
        ],
        submitTime: Date.now() - 86400000
    },
    {
        id: 'br16',
        userId: 'p37',
        username: 'wes_cardinal28',
        school: 'Wesleyan',
        graduationYear: 2028,
        sport: 'Basketball',
        predictions: [
            {
                matchup: 'Amherst vs Williams (Final)',
                pick: 'Amherst',
                confidence: 'medium'
            },
            {
                matchup: 'Tufts vs Middlebury (Semis)',
                pick: 'Tufts',
                confidence: 'medium'
            }
        ],
        submitTime: Date.now() - 86400000
    },
    {
        id: 'br17',
        userId: 'p38',
        username: 'hamilton_cont29',
        school: 'Hamilton',
        graduationYear: 2029,
        sport: 'Ice Hockey',
        predictions: [
            {
                matchup: 'Amherst vs Bowdoin (Final)',
                pick: 'Amherst',
                confidence: 'low'
            },
            {
                matchup: 'Williams vs Middlebury (Semis)',
                pick: 'Williams',
                confidence: 'high'
            }
        ],
        submitTime: Date.now() - 86400000
    },
    {
        id: 'br18',
        userId: 'p39',
        username: 'trinity_bantam26',
        school: 'Trinity',
        graduationYear: 2026,
        sport: 'Basketball',
        predictions: [
            {
                matchup: 'Amherst vs Williams (Final)',
                pick: 'Williams',
                confidence: 'low'
            },
            {
                matchup: 'Tufts vs Middlebury (Semis)',
                pick: 'Middlebury',
                confidence: 'high'
            }
        ],
        submitTime: Date.now() - 86400000
    },
    {
        id: 'br19',
        userId: 'p40',
        username: 'conncoll_fan27',
        school: 'Conn College',
        graduationYear: 2027,
        sport: 'Ice Hockey',
        predictions: [
            {
                matchup: 'Amherst vs Bowdoin (Final)',
                pick: 'Bowdoin',
                confidence: 'medium'
            },
            {
                matchup: 'Williams vs Middlebury (Semis)',
                pick: 'Williams',
                confidence: 'low'
            }
        ],
        submitTime: Date.now() - 86400000
    },
    // Alumni brackets
    {
        id: 'br20',
        userId: 'p7',
        username: 'alumni_memorials',
        school: 'Amherst',
        graduationYear: 'Alumni',
        sport: 'Basketball',
        predictions: [
            {
                matchup: 'Amherst vs Williams (Final)',
                pick: 'Amherst',
                confidence: 'high'
            },
            {
                matchup: 'Tufts vs Middlebury (Semis)',
                pick: 'Middlebury',
                confidence: 'low'
            }
        ],
        submitTime: Date.now() - 86400000
    },
    {
        id: 'br21',
        userId: 'p14',
        username: 'williams_alum29',
        school: 'Williams',
        graduationYear: 'Alumni',
        sport: 'Ice Hockey',
        predictions: [
            {
                matchup: 'Amherst vs Bowdoin (Final)',
                pick: 'Williams',
                confidence: 'high'
            },
            {
                matchup: 'Williams vs Middlebury (Semis)',
                pick: 'Williams',
                confidence: 'high'
            }
        ],
        submitTime: Date.now() - 86400000
    },
    {
        id: 'br22',
        userId: 'p23',
        username: 'midd_alum',
        school: 'Middlebury',
        graduationYear: 'Alumni',
        sport: 'Basketball',
        predictions: [
            {
                matchup: 'Amherst vs Williams (Final)',
                pick: 'Williams',
                confidence: 'low'
            },
            {
                matchup: 'Tufts vs Middlebury (Semis)',
                pick: 'Middlebury',
                confidence: 'high'
            }
        ],
        submitTime: Date.now() - 86400000
    },
    {
        id: 'br23',
        userId: 'p29',
        username: 'tufts_alum29',
        school: 'Tufts',
        graduationYear: 'Alumni',
        sport: 'Ice Hockey',
        predictions: [
            {
                matchup: 'Amherst vs Bowdoin (Final)',
                pick: 'Tufts',
                confidence: 'low'
            },
            {
                matchup: 'Williams vs Middlebury (Semis)',
                pick: 'Williams',
                confidence: 'medium'
            }
        ],
        submitTime: Date.now() - 86400000
    },
    {
        id: 'br24',
        userId: 'p34',
        username: 'bowdoin_alum',
        school: 'Bowdoin',
        graduationYear: 'Alumni',
        sport: 'Basketball',
        predictions: [
            {
                matchup: 'Amherst vs Williams (Final)',
                pick: 'Williams',
                confidence: 'medium'
            },
            {
                matchup: 'Tufts vs Middlebury (Semis)',
                pick: 'Tufts',
                confidence: 'medium'
            }
        ],
        submitTime: Date.now() - 86400000
    },
    {
        id: 'br25',
        userId: 'p42',
        username: 'colby_alum',
        school: 'Colby',
        graduationYear: 'Alumni',
        sport: 'Ice Hockey',
        predictions: [
            {
                matchup: 'Amherst vs Bowdoin (Final)',
                pick: 'Bowdoin',
                confidence: 'low'
            },
            {
                matchup: 'Williams vs Middlebury (Semis)',
                pick: 'Middlebury',
                confidence: 'high'
            }
        ],
        submitTime: Date.now() - 86400000
    }
];
const seedMerchPurchases = [
    // Retro Jersey purchases (high value signal)
    {
        id: 'm1',
        userId: 'p1',
        username: 'mammoth_hoops27',
        school: 'Amherst',
        itemName: 'Retro Rivalry Hoodie Flair',
        cost: 60,
        purchaseTime: Date.now() - 172800000
    },
    {
        id: 'm2',
        userId: 'p9',
        username: 'eph_puck',
        school: 'Williams',
        itemName: 'Retro Williams Hockey Jersey',
        cost: 75,
        purchaseTime: Date.now() - 172800000
    },
    {
        id: 'm3',
        userId: 'p30',
        username: 'polar_puck28',
        school: 'Bowdoin',
        itemName: 'Retro Bowdoin Reversible Practice Jersey',
        cost: 65,
        purchaseTime: Date.now() - 172800000
    },
    {
        id: 'm4',
        userId: 'p18',
        username: 'middpanther27',
        school: 'Middlebury',
        itemName: 'Vintage 1980s Middlebury Logo Cap',
        cost: 45,
        purchaseTime: Date.now() - 172800000
    },
    {
        id: 'm5',
        userId: 'p24',
        username: 'jumbo_bleachers',
        school: 'Tufts',
        itemName: 'Retro Tufts Lacrosse Jersey',
        cost: 70,
        purchaseTime: Date.now() - 172800000
    },
    // VIP Event Access
    {
        id: 'm6',
        userId: 'p3',
        username: 'rivals_forever28',
        school: 'Amherst',
        itemName: 'Biggest Little Game VIP Package',
        cost: 100,
        purchaseTime: Date.now() - 259200000
    },
    {
        id: 'm7',
        userId: 'p12',
        username: 'casual_wil_fan27',
        school: 'Williams',
        itemName: 'Friday Night Puck Pass',
        cost: 50,
        purchaseTime: Date.now() - 259200000
    },
    {
        id: 'm8',
        userId: 'p20',
        username: 'midd_ski_27',
        school: 'Middlebury',
        itemName: 'NESCAC Basketball Final Four VIP',
        cost: 85,
        purchaseTime: Date.now() - 259200000
    },
    // Rivalry/Cross-school merch
    {
        id: 'm9',
        userId: 'p4',
        username: 'track_star_26',
        school: 'Amherst',
        itemName: 'All 11 Schools Emblem Collection',
        cost: 55,
        purchaseTime: Date.now() - 345600000
    },
    {
        id: 'm10',
        username: 'williamsfooties26',
        userId: 'p10',
        school: 'Williams',
        itemName: 'NESCAC Conference Hoodie',
        cost: 65,
        purchaseTime: Date.now() - 345600000
    },
    // Gold Badges & Premium Flair
    {
        id: 'm11',
        userId: 'p2',
        username: 'amherstmedia26',
        school: 'Amherst',
        itemName: 'Gold Badge Premium Flair',
        cost: 50,
        purchaseTime: Date.now() - 432000000
    },
    {
        id: 'm12',
        userId: 'p5',
        username: 'student_journo27',
        school: 'Amherst',
        itemName: 'Media Pass Blue VIP Tag',
        cost: 100,
        purchaseTime: Date.now() - 432000000
    },
    {
        id: 'm13',
        userId: 'p11',
        username: 'eph_media28',
        school: 'Williams',
        itemName: 'Official Journalist Badge',
        cost: 50,
        purchaseTime: Date.now() - 432000000
    },
    // Rivalry Merch and Wagers
    {
        id: 'm14',
        userId: 'p6',
        username: 'hockey_fan29',
        school: 'Amherst',
        itemName: 'Biggest Little Game Bragging Rights Hoodie',
        cost: 75,
        purchaseTime: Date.now() - 518400000
    },
    {
        id: 'm15',
        userId: 'p13',
        username: 'rowing_crew26',
        school: 'Williams',
        itemName: 'Rivalry Emoji ⚡ Pack',
        cost: 25,
        purchaseTime: Date.now() - 518400000
    },
    // Additional diverse purchases
    {
        id: 'm16',
        userId: 'p17',
        username: 'midd_track28',
        school: 'Middlebury',
        itemName: 'XC Championship Neon Kit Bundle',
        cost: 55,
        purchaseTime: Date.now() - 604800000
    },
    {
        id: 'm17',
        userId: 'p25',
        username: 'jumbo_lacrosse26',
        school: 'Tufts',
        itemName: 'Spring Lax Premium Gear Pack',
        cost: 80,
        purchaseTime: Date.now() - 604800000
    },
    {
        id: 'm18',
        userId: 'p31',
        username: 'bowdoin_fan27',
        school: 'Bowdoin',
        itemName: 'Hockey Championship Trophy Frame',
        cost: 60,
        purchaseTime: Date.now() - 691200000
    },
    {
        id: 'm19',
        userId: 'p35',
        username: 'bates_bobcat26',
        school: 'Bates',
        itemName: 'NESCAC Conference Champion Hat',
        cost: 40,
        purchaseTime: Date.now() - 691200000
    },
    {
        id: 'm20',
        userId: 'p36',
        username: 'colby_mule27',
        school: 'Colby',
        itemName: 'Mule Pride Jersey',
        cost: 55,
        purchaseTime: Date.now() - 777600000
    },
    {
        id: 'm21',
        userId: 'p37',
        username: 'wes_cardinal28',
        school: 'Wesleyan',
        itemName: 'Cardinal Flair Pack',
        cost: 35,
        purchaseTime: Date.now() - 777600000
    },
    {
        id: 'm22',
        userId: 'p38',
        username: 'hamilton_cont29',
        school: 'Hamilton',
        itemName: 'Continental Legacy Hoodie',
        cost: 65,
        purchaseTime: Date.now() - 864000000
    },
    {
        id: 'm23',
        userId: 'p39',
        username: 'trinity_bantam26',
        school: 'Trinity',
        itemName: 'Bantam Tradition Cap',
        cost: 45,
        purchaseTime: Date.now() - 864000000
    },
    {
        id: 'm24',
        userId: 'p40',
        username: 'conncoll_fan27',
        school: 'Conn College',
        itemName: 'Camel Corps Kit',
        cost: 50,
        purchaseTime: Date.now() - 950400000
    },
    {
        id: 'm25',
        userId: 'p44',
        username: 'hamilton_fan27',
        school: 'Hamilton',
        itemName: 'All-Star Rivalry Bundle',
        cost: 85,
        purchaseTime: Date.now() - 1036800000
    }
];
const seedDataStats = {
    totalProfiles: seedProfiles.length,
    totalPosts: seedPosts.length,
    totalBrackets: seedBrackets.length,
    totalMerchPurchases: seedMerchPurchases.length
};
})];})()

//# sourceMappingURL=src_18mkfhbc38cdg._.js.map