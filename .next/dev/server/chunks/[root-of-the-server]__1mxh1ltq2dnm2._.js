module.exports=["[project]/src/app/api/sports-data/route.ts [app-route] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
;
const sportsData = {
    football: {
        sport: 'Football',
        emoji: '🏈',
        liveGames: [
            {
                id: 'fb1',
                home: 'Williams Ephs',
                away: 'Amherst Mammoths',
                score: 'Williams 28 - Amherst 24',
                time: '4th Quarter (2:15)',
                status: 'live'
            },
            {
                id: 'fb2',
                home: 'Bowdoin Polar Bears',
                away: 'Colby Mules',
                score: 'Final: Bowdoin 35 - Colby 28',
                time: 'Final',
                status: 'final'
            },
            {
                id: 'fb3',
                home: 'Trinity Bantams',
                away: 'Hamilton Continentals',
                score: 'Upcoming',
                time: 'Sat 1:30 PM ET',
                status: 'upcoming'
            }
        ],
        standings: [
            {
                school: 'Williams Ephs',
                wins: 8,
                losses: 0,
                record: '8-0 (5-0 NESCAC)'
            },
            {
                school: 'Bowdoin Polar Bears',
                wins: 6,
                losses: 2,
                record: '6-2 (4-1 NESCAC)'
            },
            {
                school: 'Trinity Bantams',
                wins: 6,
                losses: 2,
                record: '6-2 (3-2 NESCAC)'
            },
            {
                school: 'Middlebury Panthers',
                wins: 5,
                losses: 3,
                record: '5-3 (3-2 NESCAC)'
            }
        ],
        news: [
            {
                id: 'fn1',
                headline: 'Williams clinches NESCAC championship with 8-0 undefeated season',
                school: 'Williams',
                timestamp: '30m ago',
                upvotes: 523,
                comments: [
                    {
                        id: 'c1',
                        author: 'EphsFan22',
                        school: 'Williams',
                        content: 'What an incredible run! The defense was absolutely dominant all season. 3 shutouts in the last 5 games!',
                        upvotes: 142,
                        timestamp: '25m ago',
                        avatar: '🏆'
                    },
                    {
                        id: 'c2',
                        author: 'BowdoinPolar',
                        school: 'Bowdoin',
                        content: 'Congrats on the title. That game against us in week 6 was insane. Still think that one interception could have gone either way.',
                        upvotes: 87,
                        timestamp: '20m ago',
                        avatar: '❄️'
                    },
                    {
                        id: 'c3',
                        author: 'MiddleburyPride',
                        school: 'Middlebury',
                        content: 'The Ephs are legitimate. Their QB is probably All-NESCAC for sure. That throw in the 4th quarter vs Trinity was surgical.',
                        upvotes: 95,
                        timestamp: '18m ago',
                        avatar: '🐆'
                    }
                ]
            },
            {
                id: 'fn2',
                headline: 'Bowdoin defense allows only 3 TDs in final 4 games',
                school: 'Bowdoin',
                timestamp: '2h ago',
                upvotes: 412,
                comments: [
                    {
                        id: 'c4',
                        author: 'PolarDefense',
                        school: 'Bowdoin',
                        content: 'The coaching staff did an amazing job adjusting the scheme in weeks 7-10. Really locked in on the run defense.',
                        upvotes: 156,
                        timestamp: '1h ago',
                        avatar: '🛡️'
                    },
                    {
                        id: 'c5',
                        author: 'TrinitySports',
                        school: 'Trinity',
                        content: 'Bowdoin held us to 10 points last week. That was the toughest D we faced all year. Respect.',
                        upvotes: 134,
                        timestamp: '58m ago',
                        avatar: '🎯'
                    },
                    {
                        id: 'c6',
                        author: 'ColbyRival',
                        school: 'Colby',
                        content: 'Even their backups look great. Bowdoin recruit class must be insane. Definitely making a bowl run next year.',
                        upvotes: 78,
                        timestamp: '45m ago',
                        avatar: '🫏'
                    }
                ]
            },
            {
                id: 'fn3',
                headline: 'The Biggest Little Game: Amherst-Williams rivalry reaches peak intensity',
                school: 'Amherst',
                timestamp: '5h ago',
                upvotes: 687,
                comments: [
                    {
                        id: 'c7',
                        author: 'MammothTradition',
                        school: 'Amherst',
                        content: 'This rivalry goes back to 1884. The atmosphere this year was absolutely electric. Best game I\'ve ever seen at Amherst Stadium.',
                        upvotes: 234,
                        timestamp: '4h ago',
                        avatar: '🦣'
                    },
                    {
                        id: 'c8',
                        author: 'EphsHistorian',
                        school: 'Williams',
                        content: 'The Rivalry Oath before the game gave me chills. Both teams left everything on the field. This is what NESCAC football is all about.',
                        upvotes: 198,
                        timestamp: '3h ago',
                        avatar: '📜'
                    },
                    {
                        id: 'c9',
                        author: 'NESTACObserver',
                        school: 'Middlebury',
                        content: 'Whether you\'re rooting for the Ephs or Mammoths, you have to respect this rivalry. It\'s the gold standard for college football.',
                        upvotes: 167,
                        timestamp: '2h ago',
                        avatar: '👀'
                    }
                ]
            }
        ]
    },
    basketball: {
        sport: 'Basketball',
        emoji: '🏀',
        liveGames: [
            {
                id: 'bk1',
                home: 'Williams Ephs',
                away: 'Trinity Bantams',
                score: 'Williams 54 - Trinity 48',
                time: '3rd Quarter (4:30)',
                status: 'live'
            },
            {
                id: 'bk2',
                home: 'Bowdoin Polar Bears',
                away: 'Colby Mules',
                score: 'Final: Bowdoin 71 - Colby 64',
                time: 'Final',
                status: 'final'
            },
            {
                id: 'bk3',
                home: 'Middlebury Panthers',
                away: 'Wesleyan Cardinals',
                score: 'Upcoming',
                time: 'Fri 7:00 PM ET',
                status: 'upcoming'
            }
        ],
        standings: [
            {
                school: 'Williams Ephs',
                wins: 9,
                losses: 1,
                record: '9-1 (6-0 NESCAC)'
            },
            {
                school: 'Bowdoin Polar Bears',
                wins: 7,
                losses: 3,
                record: '7-3 (5-1 NESCAC)'
            },
            {
                school: 'Middlebury Panthers',
                wins: 6,
                losses: 4,
                record: '6-4 (4-2 NESCAC)'
            },
            {
                school: 'Trinity Bantams',
                wins: 5,
                losses: 5,
                record: '5-5 (3-3 NESCAC)'
            }
        ],
        news: [
            {
                id: 'bk_n1',
                headline: 'Williams extends unbeaten NESCAC streak to 23 games',
                school: 'Williams',
                timestamp: '45m ago',
                upvotes: 534,
                comments: [
                    {
                        id: 'c1',
                        author: 'BallerWatch',
                        school: 'Williams',
                        content: 'The ball movement in the second half was poetry. 18 assists, 12 TOs. That\'s championship-level basketball.',
                        upvotes: 156,
                        timestamp: '40m ago',
                        avatar: '🏀'
                    },
                    {
                        id: 'c2',
                        author: 'MiddleburyRival',
                        school: 'Middlebury',
                        content: 'Williams is going to be SCARY in March. They haven\'t shown any real weakness yet this season.',
                        upvotes: 123,
                        timestamp: '35m ago',
                        avatar: '🔮'
                    }
                ]
            },
            {
                id: 'bk_n2',
                headline: 'Bowdoin\'s trio combines for 52 points in conference win',
                school: 'Bowdoin',
                timestamp: '2h ago',
                upvotes: 356,
                comments: [
                    {
                        id: 'c3',
                        author: 'PolarPride',
                        school: 'Bowdoin',
                        content: 'That dynamic is UNSTOPPABLE. When all three are clicking, teams can\'t guard us. Keep rolling!',
                        upvotes: 134,
                        timestamp: '1h ago',
                        avatar: '⭐'
                    },
                    {
                        id: 'c4',
                        author: 'ColbyFan',
                        school: 'Colby',
                        content: 'Defensively we just couldn\'t get them off the three-point line. Great game from Bowdoin.',
                        upvotes: 87,
                        timestamp: '1h ago',
                        avatar: '🛡️'
                    }
                ]
            },
            {
                id: 'bk_n3',
                headline: 'Tufts beats Hamilton in defensive showdown, 58-52',
                school: 'Tufts',
                timestamp: '4h ago',
                upvotes: 278,
                comments: [
                    {
                        id: 'c5',
                        author: 'JumboStrong',
                        school: 'Tufts',
                        content: 'Defensive grind like this shows we can win in the tournament. Holding them to 52 is impressive.',
                        upvotes: 102,
                        timestamp: '3h ago',
                        avatar: '💪'
                    },
                    {
                        id: 'c6',
                        author: 'HamiltonFan',
                        school: 'Hamilton',
                        content: 'Tufts played great D. We had our chances but couldn\'t execute down the stretch. GG Tufts.',
                        upvotes: 76,
                        timestamp: '3h ago',
                        avatar: '🏛️'
                    }
                ]
            }
        ]
    },
    hockey: {
        sport: 'Ice Hockey',
        emoji: '🏒',
        liveGames: [
            {
                id: 'hk1',
                home: 'Middlebury Panthers',
                away: 'Williams Ephs',
                score: 'Middlebury 2 - Williams 1',
                time: '3rd Period (8:15)',
                status: 'live'
            },
            {
                id: 'hk2',
                home: 'Bowdoin Polar Bears',
                away: 'Colby Mules',
                score: 'Final: Bowdoin 3 - Colby 2 (OT)',
                time: 'Final (OT)',
                status: 'final'
            },
            {
                id: 'hk3',
                home: 'Bates Bobcats',
                away: 'Trinity Bantams',
                score: 'Upcoming',
                time: 'Sat 7:00 PM ET',
                status: 'upcoming'
            }
        ],
        standings: [
            {
                school: 'Middlebury Panthers',
                wins: 11,
                losses: 2,
                record: '11-2 (8-1 NESCAC)'
            },
            {
                school: 'Bowdoin Polar Bears',
                wins: 9,
                losses: 4,
                record: '9-4 (6-2 NESCAC)'
            },
            {
                school: 'Colby Mules',
                wins: 8,
                losses: 5,
                record: '8-5 (5-3 NESCAC)'
            },
            {
                school: 'Bates Bobcats',
                wins: 6,
                losses: 7,
                record: '6-7 (4-4 NESCAC)'
            }
        ],
        news: [
            {
                id: 'hk_n1',
                headline: 'Middlebury stays unbeaten in conference play with shutout performance',
                school: 'Middlebury',
                timestamp: '1h ago',
                upvotes: 445,
                comments: [
                    {
                        id: 'c1',
                        author: 'PantherPride',
                        school: 'Middlebury',
                        content: 'The defensive structure has been lock-tight all season. 8-1 is real, and we\'re peaking at the right time.',
                        upvotes: 167,
                        timestamp: '50m ago',
                        avatar: '🧊'
                    },
                    {
                        id: 'c2',
                        author: 'ColbyRival',
                        school: 'Colby',
                        content: 'You guys are absolutely dominating. That goalie is a wall. Good luck in playoffs.',
                        upvotes: 134,
                        timestamp: '45m ago',
                        avatar: '🥅'
                    }
                ]
            },
            {
                id: 'hk_n2',
                headline: 'Bowdoin forces OT again - sophomore scores winning goal vs Colby',
                school: 'Bowdoin',
                timestamp: '3h ago',
                upvotes: 389,
                comments: [
                    {
                        id: 'c3',
                        author: 'PolarHockey',
                        school: 'Bowdoin',
                        content: 'That sophomore has been a MONSTER lately. So clutch. OT wins are becoming our thing!',
                        upvotes: 145,
                        timestamp: '2h ago',
                        avatar: '⚡'
                    },
                    {
                        id: 'c4',
                        author: 'ColbyGoalie',
                        school: 'Colby',
                        content: 'We had them. Really tough to give up that OT goal. Bowdoin played well though.',
                        upvotes: 98,
                        timestamp: '2h ago',
                        avatar: '😤'
                    }
                ]
            },
            {
                id: 'hk_n3',
                headline: 'Williams goaltender posts 38-save performance in narrow loss',
                school: 'Williams',
                timestamp: '5h ago',
                upvotes: 312,
                comments: [
                    {
                        id: 'c5',
                        author: 'EphsSupport',
                        school: 'Williams',
                        content: 'Our goalie kept us in it. 38 saves is incredible. Just needed one more goal.',
                        upvotes: 123,
                        timestamp: '4h ago',
                        avatar: '🛡️'
                    },
                    {
                        id: 'c6',
                        author: 'MiddleburyFan',
                        school: 'Middlebury',
                        content: 'That Williams goaltender is elite. This OT result could have gone either way. Great game.',
                        upvotes: 108,
                        timestamp: '3h ago',
                        avatar: '🤝'
                    }
                ]
            }
        ]
    },
    soccer: {
        sport: 'Soccer',
        emoji: '⚽',
        liveGames: [
            {
                id: 'sc1',
                home: 'Williams Ephs',
                away: 'Wesleyan Cardinals',
                score: 'Williams 2 - Wesleyan 1',
                time: '72nd Minute',
                status: 'live'
            },
            {
                id: 'sc2',
                home: 'Middlebury Panthers',
                away: 'Hamilton Continentals',
                score: 'Final: Middlebury 3 - Hamilton 2',
                time: 'Final',
                status: 'final'
            },
            {
                id: 'sc3',
                home: 'Tufts Jumbos',
                away: 'Trinity Bantams',
                score: 'Upcoming',
                time: 'Sun 1:00 PM ET',
                status: 'upcoming'
            }
        ],
        standings: [
            {
                school: 'Williams Ephs',
                wins: 11,
                losses: 1,
                record: '11-1 (6-0 NESCAC)'
            },
            {
                school: 'Middlebury Panthers',
                wins: 10,
                losses: 2,
                record: '10-2 (5-1 NESCAC)'
            },
            {
                school: 'Bowdoin Polar Bears',
                wins: 9,
                losses: 3,
                record: '9-3 (5-1 NESCAC)'
            },
            {
                school: 'Wesleyan Cardinals',
                wins: 8,
                losses: 4,
                record: '8-4 (4-2 NESCAC)'
            }
        ],
        news: [
            {
                id: 'sc_n1',
                headline: 'Williams remains undefeated in conference; clinches NESCAC title',
                school: 'Williams',
                timestamp: '1h ago',
                upvotes: 523,
                comments: [
                    {
                        id: 'c1',
                        author: 'EphsSoccer',
                        school: 'Williams',
                        content: 'What a season! 11-1 overall, undefeated in NESCAC. The midfield controlled every game. So proud!',
                        upvotes: 198,
                        timestamp: '50m ago',
                        avatar: '⚽'
                    },
                    {
                        id: 'c2',
                        author: 'BowdoinFan',
                        school: 'Bowdoin',
                        content: 'Williams fully deserves it. Their possession game is unmatched. Best team in the region.',
                        upvotes: 145,
                        timestamp: '45m ago',
                        avatar: '👏'
                    }
                ]
            },
            {
                id: 'sc_n2',
                headline: 'Middlebury rallies from 1-0 down to beat Hamilton 3-2 in thriller',
                school: 'Middlebury',
                timestamp: '3h ago',
                upvotes: 412,
                comments: [
                    {
                        id: 'c3',
                        author: 'PantherPride',
                        school: 'Middlebury',
                        content: 'THAT COMEBACK! Down 1-0 at half and we score 3. This team has so much heart!',
                        upvotes: 167,
                        timestamp: '2h ago',
                        avatar: '💪'
                    },
                    {
                        id: 'c4',
                        author: 'HamiltonSoccer',
                        school: 'Hamilton',
                        content: 'We played well but couldn\'t hold on. Middlebury\'s second-half adjustments were sharp.',
                        upvotes: 92,
                        timestamp: '1h ago',
                        avatar: '🎯'
                    }
                ]
            },
            {
                id: 'sc_n3',
                headline: 'Bowdoin blanks Colby 2-0 with dominant defensive display',
                school: 'Bowdoin',
                timestamp: '5h ago',
                upvotes: 334,
                comments: [
                    {
                        id: 'c5',
                        author: 'PolarDefense',
                        school: 'Bowdoin',
                        content: 'Shutout soccer. That\'s playoff-caliber defense right there. Colby had no chances.',
                        upvotes: 134,
                        timestamp: '4h ago',
                        avatar: '🛡️'
                    },
                    {
                        id: 'c6',
                        author: 'ColbyFan',
                        school: 'Colby',
                        content: 'Bowdoin played perfect. No real opportunities for us. Well-deserved win.',
                        upvotes: 76,
                        timestamp: '3h ago',
                        avatar: '✓'
                    }
                ]
            }
        ]
    },
    'cross-country': {
        sport: 'Cross Country',
        emoji: '🏃',
        liveGames: [
            {
                id: 'cc1',
                home: 'NESCAC Conference Championship',
                away: '5K Race',
                score: 'Williams 1st, Middlebury 2nd',
                time: 'Final Results',
                status: 'final'
            },
            {
                id: 'cc2',
                home: 'Bowdoin Invitational',
                away: 'Multi-Team Meet',
                score: 'Upcoming',
                time: 'Sat 11:00 AM ET',
                status: 'upcoming'
            }
        ],
        standings: [
            {
                school: 'Williams Ephs',
                wins: 6,
                losses: 0,
                record: '6 Titles'
            },
            {
                school: 'Middlebury Panthers',
                wins: 4,
                losses: 1,
                record: '4 Titles'
            },
            {
                school: 'Bowdoin Polar Bears',
                wins: 3,
                losses: 2,
                record: '3 Titles'
            },
            {
                school: 'Amherst Mammoths',
                wins: 2,
                losses: 3,
                record: '2 Titles'
            }
        ],
        news: [
            {
                id: 'cc_n1',
                headline: 'Williams women dominant at NESCAC Championship - 20-point victory',
                school: 'Williams',
                timestamp: '45m ago',
                upvotes: 612,
                comments: [
                    {
                        id: 'c1',
                        author: 'RunnerHigh',
                        school: 'Williams',
                        content: 'The depth was insane! Top 7 finishes all bunched tight. This team is heading to nationals!',
                        upvotes: 234,
                        timestamp: '40m ago',
                        avatar: '🏃'
                    },
                    {
                        id: 'c2',
                        author: 'MiddleburyTrack',
                        school: 'Middlebury',
                        content: 'Williams had an incredible race. Congrats on the title. Can\'t wait for regionals!',
                        upvotes: 156,
                        timestamp: '35m ago',
                        avatar: '🏅'
                    }
                ]
            },
            {
                id: 'cc_n2',
                headline: 'Middlebury sophomore runs 15:42 5K at Conference Meet - New course record',
                school: 'Middlebury',
                timestamp: '2h ago',
                upvotes: 487,
                comments: [
                    {
                        id: 'c3',
                        author: 'PantherRunner',
                        school: 'Middlebury',
                        content: 'That split strategy was PERFECT. Sophomore showing what NESCAC talent looks like!',
                        upvotes: 189,
                        timestamp: '1h ago',
                        avatar: '⏱️'
                    },
                    {
                        id: 'c4',
                        author: 'BowdoinRunner',
                        school: 'Bowdoin',
                        content: 'Incredible time. That\'s All-American pace. This kid is going places.',
                        upvotes: 143,
                        timestamp: '1h ago',
                        avatar: '🌟'
                    }
                ]
            },
            {
                id: 'cc_n3',
                headline: 'Amherst junior earns All-NESCAC honors with 7th place finish',
                school: 'Amherst',
                timestamp: '4h ago',
                upvotes: 356,
                comments: [
                    {
                        id: 'c5',
                        author: 'MammothPride',
                        school: 'Amherst',
                        content: 'All-NESCAC as a junior! This runner is the future of Amherst cross country.',
                        upvotes: 134,
                        timestamp: '3h ago',
                        avatar: '🎖️'
                    },
                    {
                        id: 'c6',
                        author: 'NESTACObserver',
                        school: 'Williams',
                        content: 'Amherst has great depth in distance. That 7th place will prepare them well for next year.',
                        upvotes: 98,
                        timestamp: '2h ago',
                        avatar: '👀'
                    }
                ]
            }
        ]
    }
};
async function GET(request) {
    try {
        const sport = request.nextUrl.searchParams.get('sport') || 'football';
        const data = sportsData[sport.toLowerCase()];
        if (!data) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Sport not found'
            }, {
                status: 404
            });
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(data);
    } catch (error) {
        console.error('Error fetching sports data:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to fetch sports data'
        }, {
            status: 500
        });
    }
}
async function POST(request) {
    try {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            sports: Object.keys(sportsData)
        });
    } catch (error) {
        console.error('Error listing sports:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to list sports'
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

//# sourceMappingURL=%5Broot-of-the-server%5D__1mxh1ltq2dnm2._.js.map