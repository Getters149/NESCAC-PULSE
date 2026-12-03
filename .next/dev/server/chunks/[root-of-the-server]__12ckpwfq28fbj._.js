module.exports=["[project]/src/app/api/practice-trivia/route.ts [app-route] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
;
const triviaQuestions = [
    // Mascot & Identity
    {
        id: 'q1',
        question: 'What is the name of the famous rivalry game between Amherst and Williams?',
        correct: 'The Biggest Little Game',
        options: [
            'The Biggest Little Game',
            'The Eastern Classic',
            'The Mountain Rivalry',
            'The New England Battle'
        ],
        source: 'NESCAC.org - Historic Rivalry'
    },
    {
        id: 'q2',
        question: 'Which NESCAC school is nicknamed the Polar Bears?',
        correct: 'Bowdoin',
        options: [
            'Bowdoin',
            'Colby',
            'Bates',
            'Williams'
        ],
        source: 'Bowdoin College Athletics'
    },
    {
        id: 'q3',
        question: 'What is Colby College\'s NESCAC mascot?',
        correct: 'Mules',
        options: [
            'Mules',
            'Panthers',
            'Cardinals',
            'Jumbos'
        ],
        source: 'Colby College Athletics'
    },
    {
        id: 'q4',
        question: 'Which NESCAC school is nicknamed the Jumbos?',
        correct: 'Tufts',
        options: [
            'Bowdoin',
            'Tufts',
            'Williams',
            'Amherst'
        ],
        source: 'Tufts University Athletics'
    },
    {
        id: 'q5',
        question: 'Which NESCAC school\'s mascot is the Bobcats?',
        correct: 'Bates',
        options: [
            'Colby',
            'Bates',
            'Bowdoin',
            'Trinity'
        ],
        source: 'Bates College Athletics'
    },
    // Geographic Location
    {
        id: 'q6',
        question: 'Which NESCAC school is located in Medford, MA?',
        correct: 'Tufts',
        options: [
            'Tufts',
            'Amherst',
            'Bowdoin',
            'Wesleyan'
        ],
        source: 'NESCAC School Directory'
    },
    {
        id: 'q7',
        question: 'Bowdoin College is located in which Maine city?',
        correct: 'Brunswick',
        options: [
            'Portland',
            'Brunswick',
            'Bangor',
            'Augusta'
        ],
        source: 'Bowdoin College - About'
    },
    {
        id: 'q8',
        question: 'Middlebury College is located in which state?',
        correct: 'Vermont',
        options: [
            'New Hampshire',
            'Vermont',
            'Maine',
            'Massachusetts'
        ],
        source: 'Middlebury College - Location'
    },
    {
        id: 'q9',
        question: 'Wesleyan University is located in which Connecticut city?',
        correct: 'Middletown',
        options: [
            'Hartford',
            'New Haven',
            'Middletown',
            'Stamford'
        ],
        source: 'Wesleyan University - About'
    },
    {
        id: 'q10',
        question: 'Trinity College is located in which Connecticut city?',
        correct: 'Hartford',
        options: [
            'Hartford',
            'New Haven',
            'Middletown',
            'Stamford'
        ],
        source: 'Trinity College - Location'
    },
    // Founding & History
    {
        id: 'q11',
        question: 'What year was the NESCAC conference officially founded?',
        correct: '1971',
        options: [
            '1963',
            '1971',
            '1985',
            '2000'
        ],
        source: 'NESCAC.org - About NESCAC'
    },
    {
        id: 'q12',
        question: 'How many schools are in the NESCAC conference?',
        correct: '11',
        options: [
            '10',
            '11',
            '12',
            '13'
        ],
        source: 'NESCAC.org'
    },
    {
        id: 'q13',
        question: 'Amherst College was founded in which year?',
        correct: '1821',
        options: [
            '1807',
            '1821',
            '1835',
            '1850'
        ],
        source: 'Amherst College - History'
    },
    {
        id: 'q14',
        question: 'Williams College was founded in which year?',
        correct: '1793',
        options: [
            '1783',
            '1793',
            '1803',
            '1813'
        ],
        source: 'Williams College - History'
    },
    // Academic & Athletic Facts
    {
        id: 'q15',
        question: 'Does NESCAC football have a postseason championship tournament?',
        correct: 'No',
        options: [
            'Yes',
            'No',
            'Only in odd years',
            'Only in spring'
        ],
        source: 'NESCAC.org - Football Rules'
    },
    {
        id: 'q16',
        question: 'NESCAC schools are primarily located in which region?',
        correct: 'New England',
        options: [
            'Mid-Atlantic',
            'New England',
            'Northeast',
            'Great Lakes'
        ],
        source: 'NESCAC.org'
    },
    {
        id: 'q17',
        question: 'Which NESCAC school is located closest to Boston?',
        correct: 'Tufts',
        options: [
            'Tufts',
            'Williams',
            'Bowdoin',
            'Middlebury'
        ],
        source: 'NESCAC Geography'
    },
    {
        id: 'q18',
        question: 'Colby College is located in which Maine city?',
        correct: 'Waterville',
        options: [
            'Portland',
            'Brunswick',
            'Waterville',
            'Bangor'
        ],
        source: 'Colby College - Location'
    },
    // School Identity & Traditions
    {
        id: 'q19',
        question: 'Hamilton College\'s mascot Continentals is named after what historical reference?',
        correct: 'Continental Army of the American Revolution',
        options: [
            'Continental Airlines',
            'Continental Drift Theory',
            'Continental Army of the American Revolution',
            'Continents of the World'
        ],
        source: 'Hamilton College - Traditions'
    },
    {
        id: 'q20',
        question: 'Tufts University\'s mascot Jumbo is named after what?',
        correct: 'P.T. Barnum\'s famous circus elephant',
        options: [
            'A large building on campus',
            'P.T. Barnum\'s famous circus elephant',
            'The size of the student body',
            'A historical university president'
        ],
        source: 'Tufts University - Traditions'
    },
    {
        id: 'q21',
        question: 'Bates College is located in which Maine city?',
        correct: 'Lewiston',
        options: [
            'Portland',
            'Brunswick',
            'Waterville',
            'Lewiston'
        ],
        source: 'Bates College - Location'
    },
    {
        id: 'q22',
        question: 'Connecticut College is located in which town?',
        correct: 'New London',
        options: [
            'Hartford',
            'New Haven',
            'New London',
            'Stamford'
        ],
        source: 'Connecticut College - Location'
    },
    // Notable Facts
    {
        id: 'q23',
        question: 'Which NESCAC school\'s name appears in a famous rivalry game name?',
        correct: 'Amherst',
        options: [
            'Amherst',
            'Trinity',
            'Colby',
            'Bates'
        ],
        source: 'NESCAC.org - Traditions'
    },
    {
        id: 'q24',
        question: 'Middlebury College is known for its strong programs in which of these?',
        correct: 'Languages and Winter Sports',
        options: [
            'Engineering Programs',
            'Marine Biology',
            'Languages and Winter Sports',
            'Business School'
        ],
        source: 'Middlebury College - Academics'
    },
    {
        id: 'q25',
        question: 'Which NESCAC school is located in New York?',
        correct: 'Hamilton',
        options: [
            'Trinity',
            'Williams',
            'Hamilton',
            'Bowdoin'
        ],
        source: 'NESCAC School Directory'
    },
    {
        id: 'q26',
        question: 'Which of these NESCAC schools is located in Massachusetts?',
        correct: 'Amherst',
        options: [
            'Amherst',
            'Bowdoin',
            'Middlebury',
            'Colby'
        ],
        source: 'NESCAC School Directory'
    }
];
async function GET() {
    try {
        const randomQuestion = triviaQuestions[Math.floor(Math.random() * triviaQuestions.length)];
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            question: randomQuestion.question,
            options: randomQuestion.options.sort(()=>Math.random() - 0.5),
            questionId: randomQuestion.id,
            source: randomQuestion.source
        });
    } catch (error) {
        console.error('Error fetching practice trivia:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to fetch practice trivia question'
        }, {
            status: 500
        });
    }
}
async function POST(request) {
    try {
        const { answer, questionId } = await request.json();
        if (!questionId) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Question ID required'
            }, {
                status: 400
            });
        }
        const question = triviaQuestions.find((q)=>q.id === questionId);
        if (!question) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Question not found'
            }, {
                status: 404
            });
        }
        const isCorrect = answer.trim().toLowerCase() === question.correct.trim().toLowerCase();
        const explanations = {
            // Mascot & Identity
            q1: 'The Biggest Little Game is one of the most famous rivalries in Division III football, played between Amherst and Williams since 1884.',
            q2: 'Bowdoin College\'s athletic teams are known as the Polar Bears, reflecting Maine\'s climate and wildlife.',
            q3: 'Colby\'s mascot is the Mule, chosen as a tribute to the hardy work animals that built the college in rural Maine.',
            q4: 'Tufts University\'s mascot is the Jumbo, referencing P.T. Barnum\'s famous circus elephant Jumbo.',
            q5: 'Bates College\'s athletic teams are the Bobcats, known for their agility and fierce competition.',
            // Geographic Location
            q6: 'Tufts University is located in Medford, Massachusetts, just outside Boston.',
            q7: 'Bowdoin College is located in Brunswick, Maine, one of the most beautiful college towns in New England.',
            q8: 'Middlebury College is situated in Middlebury, Vermont, in the Green Mountains, known for outdoor recreation.',
            q9: 'Wesleyan University is located in Middletown, Connecticut, in the Connecticut River Valley.',
            q10: 'Trinity College is located in Hartford, Connecticut, the state capital.',
            // Founding & History
            q11: 'NESCAC was founded in 1971 to promote academic excellence alongside athletics in New England small colleges.',
            q12: 'The 11 NESCAC schools are Amherst, Bates, Bowdoin, Colby, Conn College, Hamilton, Middlebury, Trinity, Tufts, Wesleyan, and Williams.',
            q13: 'Amherst College was founded in 1821 and is one of the oldest continuously operating colleges in the United States.',
            q14: 'Williams College was founded in 1793, one of the earliest colleges in New England.',
            // Academic & Athletic Facts
            q15: 'Unlike Division I, NESCAC football emphasizes regular season competition without a postseason tournament championship.',
            q16: 'All 11 NESCAC schools are primarily located in New England, making it a cohesive regional athletic conference.',
            q17: 'Tufts University, located just outside Boston, is the NESCAC school closest to the city.',
            q18: 'Colby College is located in Waterville, Maine, a historic mill town on the Kennebec River.',
            // School Identity & Traditions
            q19: 'Hamilton College\'s mascot Continentals is named after the Continental Army of the American Revolution.',
            q20: 'Tufts University\'s mascot Jumbo is named after P.T. Barnum\'s famous circus elephant that toured in the 1800s.',
            q21: 'Bates College is located in Lewiston, Maine, in the Southern Maine region.',
            q22: 'Connecticut College is located in New London, Connecticut, home to the U.S. Coast Guard Academy.',
            // Notable Facts
            q23: 'The Biggest Little Game, one of college football\'s most famous rivalries, features Amherst and Williams.',
            q24: 'Middlebury College is renowned for its exceptional language programs and winter sports, particularly skiing.',
            q25: 'Hamilton College is located in Clinton, New York, in the picturesque Mohawk Valley.',
            q26: 'Amherst College is located in Amherst, Massachusetts, in Western Massachusetts Pioneer Valley.'
        };
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            correct: isCorrect,
            correctAnswer: question.correct,
            question: question.question,
            explanation: explanations[question.id] || 'Great question!',
            message: isCorrect ? '🎓 Correct! +5 NESCAC Bucks!' : `❌ Wrong answer.\n\n✓ Correct: ${question.correct}\n\n📖 ${explanations[question.id] || 'Learn more about NESCAC!'}`,
            reward: isCorrect ? 5 : 0,
            source: question.source
        });
    } catch (error) {
        console.error('Error in practice trivia:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to process practice trivia'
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

//# sourceMappingURL=%5Broot-of-the-server%5D__12ckpwfq28fbj._.js.map