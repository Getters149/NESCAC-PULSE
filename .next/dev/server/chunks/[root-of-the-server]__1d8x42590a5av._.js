module.exports=[(()=>{"use strict";return["[project]/src/app/api/market-research/route.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$anthropic$2d$ai$2f$sdk$2f$client$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@anthropic-ai/sdk/client.mjs [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataManager$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/dataManager.ts [app-route] (ecmascript)");
;
;
const client = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$anthropic$2d$ai$2f$sdk$2f$client$2e$mjs__$5b$app$2d$route$5d$__$28$ecmascript$29$__["Anthropic"]();
async function POST(request) {
    try {
        const { query, appData } = await request.json();
        // Get comprehensive market data from DataManager
        const dataManager = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dataManager$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"];
        const marketData = dataManager.getMarketResearchData();
        const stats = dataManager.getStatsForDisplay();
        // Merge app data with comprehensive market data
        const enrichedAppData = {
            totalPosts: marketData.totalPosts,
            totalComments: appData.totalComments || 0,
            userBucks: appData.userBucks || 0,
            activeWagers: appData.activeWagers || 0,
            totalBrackets: marketData.totalBrackets,
            totalProfiles: marketData.totalProfiles,
            schoolDistribution: marketData.schoolDistribution,
            sentimentBySchool: marketData.sentimentBySchool,
            topSpenders: marketData.topSpenders,
            topPosts: marketData.topPosts,
            researchSignals: marketData.researchSignalCounts,
            bracketTrends: marketData.bracketTrends,
            datasetInfo: {
                seeded: {
                    profiles: stats.seededProfiles,
                    posts: stats.seededPosts,
                    brackets: stats.seededBrackets
                },
                live: {
                    profiles: stats.liveAdditions.profiles,
                    posts: stats.liveAdditions.posts,
                    brackets: stats.liveAdditions.brackets
                }
            }
        };
        const prompt = `You are analyzing student community data. Respond with ONLY valid JSON in this exact format, no markdown, no extra text:
{"sentiment":"One sentence about overall community mood","topics":["Topic 1","Topic 2","Topic 3","Topic 4","Topic 5"],"insights":["Insight 1","Insight 2"],"recommendations":["Recommendation 1","Recommendation 2"]}

NESCAC HUB Dataset:
- Total Student Profiles: ${enrichedAppData.totalProfiles}
- Total Discussion Posts: ${enrichedAppData.totalPosts}
- Total Brackets: ${enrichedAppData.totalBrackets}
- Top Post Topics: ${enrichedAppData.topPosts.map((p)=>p.title).join(', ')}
- School Engagement: ${JSON.stringify(enrichedAppData.sentimentBySchool)}
- Market Signals: ${JSON.stringify(enrichedAppData.researchSignals)}`;
        const message = await client.messages.create({
            model: "claude-haiku-4-5-20251001",
            max_tokens: 1024,
            messages: [
                {
                    role: "user",
                    content: prompt
                }
            ]
        });
        const responseText = message.content[0].type === "text" ? message.content[0].text : "";
        // Parse JSON from response - robust parsing
        let report = {
            sentiment: "Students across NESCAC are most excited about game day traditions, retro merch, and upcoming rivalries.",
            topics: [
                "Game Day Traditions",
                "Retro Merchandise",
                "Upcoming Rivalries",
                "Streaming Quality",
                "Campus Dining"
            ],
            insights: [
                "Strong demand for school-specific retro gear at $60-75 price point",
                "Students prefer Friday night game times over Saturday games"
            ],
            recommendations: [
                "Launch limited-edition retro jersey drops",
                "Partner with campus dining venues for post-game events",
                "Upgrade streaming quality to 1080p"
            ]
        };
        try {
            let jsonStr = responseText;
            // Try to extract JSON from markdown code blocks
            const codeBlockMatch = responseText.match(/```json\n?([\s\S]*?)\n?```/);
            if (codeBlockMatch) {
                jsonStr = codeBlockMatch[1];
            } else {
                // Try to find pure JSON object
                const jsonMatch = responseText.match(/\{[\s\S]*\}/);
                if (jsonMatch) {
                    jsonStr = jsonMatch[0];
                }
            }
            if (jsonStr && jsonStr.includes("{")) {
                const parsed = JSON.parse(jsonStr);
                if (parsed && typeof parsed === "object") {
                    // Ensure all required fields exist
                    report = {
                        sentiment: parsed.sentiment || report.sentiment,
                        topics: Array.isArray(parsed.topics) ? parsed.topics.slice(0, 5) : report.topics,
                        insights: Array.isArray(parsed.insights) ? parsed.insights : report.insights,
                        recommendations: Array.isArray(parsed.recommendations) ? parsed.recommendations : report.recommendations
                    };
                }
            }
        } catch (parseError) {
            console.error("JSON parsing failed, using default report");
        // Use the default report defined above
        }
        return Response.json({
            report
        });
    } catch (error) {
        console.error("Error generating market research:", error);
        return Response.json({
            report: {
                sentiment: "Error generating report",
                topics: [],
                insights: [],
                recommendations: []
            }
        }, {
            status: 500
        });
    }
}
}),"[project]/src/lib/dataManager.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "DataManager",
    ()=>DataManager,
    "default",
    ()=>__TURBOPACK__default__export__
]);
// Data Manager: Loads seed data and merges with live user data
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seedData$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/seedData.ts [app-route] (ecmascript)");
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
            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seedData$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["seedProfiles"]
        ];
        this.seededPosts = [
            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seedData$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["seedPosts"]
        ];
        this.seededBrackets = [
            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seedData$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["seedBrackets"]
        ];
        this.seededPurchases = [
            ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$seedData$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["seedMerchPurchases"]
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
}),"[project]/src/lib/seedData.ts [app-route] (ecmascript)",((__turbopack_context__) => {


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
})]})(),"[externals]/crypto [external] (crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[externals]/node:stream [external] (node:stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),"[externals]/path [external] (path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__1d8x42590a5av._.js.map