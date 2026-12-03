module.exports=["[project]/src/app/api/wagers/route.ts [app-route] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST,
    "PUT",
    ()=>PUT
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
;
const liveGames = [
    {
        id: 'g1',
        matchup: 'Amherst vs Williams',
        teams: {
            home: 'Amherst',
            away: 'Williams'
        },
        odds: {
            home: 1.8,
            away: 2.1
        },
        status: 'live'
    },
    {
        id: 'g2',
        matchup: 'Bowdoin vs Colby',
        teams: {
            home: 'Bowdoin',
            away: 'Colby'
        },
        odds: {
            home: 1.9,
            away: 2.0
        },
        status: 'live'
    },
    {
        id: 'g3',
        matchup: 'Middlebury vs Tufts',
        teams: {
            home: 'Middlebury',
            away: 'Tufts'
        },
        odds: {
            home: 2.1,
            away: 1.8
        },
        status: 'upcoming'
    },
    {
        id: 'g4',
        matchup: 'Trinity vs Wesleyan',
        teams: {
            home: 'Trinity',
            away: 'Wesleyan'
        },
        odds: {
            home: 2.0,
            away: 1.9
        },
        status: 'upcoming'
    }
];
const userWagers = {};
async function GET() {
    try {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            games: liveGames
        });
    } catch (error) {
        console.error('Error fetching games:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to fetch games'
        }, {
            status: 500
        });
    }
}
async function POST(request) {
    try {
        const { gameId, prediction, amount, userId } = await request.json();
        const game = liveGames.find((g)=>g.id === gameId);
        if (!game) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Game not found'
            }, {
                status: 404
            });
        }
        const odds = prediction === game.teams.home ? game.odds.home : game.odds.away;
        const potentialWinnings = Math.floor(amount * odds);
        const wager = {
            id: `w_${Date.now()}`,
            gameId,
            prediction,
            amount,
            potentialWinnings,
            status: 'pending',
            timestamp: Date.now()
        };
        if (!userWagers[userId]) {
            userWagers[userId] = [];
        }
        userWagers[userId].push(wager);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            wager,
            message: `🎯 Wager placed! ${prediction} at ${odds}x odds. Potential win: +${potentialWinnings} Bucks`
        });
    } catch (error) {
        console.error('Error placing wager:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to place wager'
        }, {
            status: 500
        });
    }
}
async function PUT(request) {
    try {
        const { gameId, winner } = await request.json();
        const game = liveGames.find((g)=>g.id === gameId);
        if (!game) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Game not found'
            }, {
                status: 404
            });
        }
        game.status = 'finished';
        const results = [];
        for(const userId in userWagers){
            const wagers = userWagers[userId];
            wagers.forEach((w)=>{
                if (w.gameId === gameId && w.status === 'pending') {
                    w.status = w.prediction === winner ? 'won' : 'lost';
                    results.push({
                        wagerId: w.id,
                        prediction: w.prediction,
                        winner,
                        status: w.status,
                        winnings: w.status === 'won' ? w.potentialWinnings : -w.amount
                    });
                }
            });
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            message: `Game finished. ${winner} wins!`,
            results
        });
    } catch (error) {
        console.error('Error resolving wagers:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to resolve wagers'
        }, {
            status: 500
        });
    }
}
}),"[externals]/crypto [external] (crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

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

//# sourceMappingURL=%5Broot-of-the-server%5D__1-smezr-fdrkb._.js.map