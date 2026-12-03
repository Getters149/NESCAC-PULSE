module.exports=["[project]/src/app/api/trivia/route.ts [app-route] (ecmascript)",((__turbopack_context__) => {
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
const triviaQuestions = [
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
        id: 'q3',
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
        id: 'q4',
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
        id: 'q5',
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
        question: 'What is Wesleyan University\'s NESCAC mascot?',
        correct: 'Cardinals',
        options: [
            'Ephs',
            'Cardinals',
            'Continentals',
            'Bantams'
        ],
        source: 'Wesleyan University Athletics'
    },
    {
        id: 'q8',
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
        id: 'q9',
        question: 'What is Hamilton College\'s NESCAC mascot?',
        correct: 'Continentals',
        options: [
            'Continentals',
            'Mules',
            'Bantams',
            'Camels'
        ],
        source: 'Hamilton College Athletics'
    },
    {
        id: 'q10',
        question: 'Which NESCAC school is nicknamed the Bantams?',
        correct: 'Trinity',
        options: [
            'Trinity',
            'Colby',
            'Bates',
            'Conn College'
        ],
        source: 'Trinity College Athletics'
    },
    {
        id: 'q11',
        question: 'What is Conn College\'s NESCAC mascot?',
        correct: 'Camels',
        options: [
            'Bobcats',
            'Camels',
            'Mammoths',
            'Mules'
        ],
        source: 'Connecticut College Athletics'
    },
    {
        id: 'q12',
        question: 'Which NESCAC school is nicknamed the Mammoths?',
        correct: 'Amherst',
        options: [
            'Amherst',
            'Williams',
            'Middlebury',
            'Bowdoin'
        ],
        source: 'Amherst College Athletics'
    },
    {
        id: 'q13',
        question: 'What is Middlebury College\'s NESCAC mascot?',
        correct: 'Panthers',
        options: [
            'Panthers',
            'Mules',
            'Cardinals',
            'Ephs'
        ],
        source: 'Middlebury College Athletics'
    },
    {
        id: 'q14',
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
    {
        id: 'q15',
        question: 'What is Tufts University\'s NESCAC mascot?',
        correct: 'Jumbos',
        options: [
            'Jumbos',
            'Ephs',
            'Mules',
            'Cardinals'
        ],
        source: 'Tufts University Athletics'
    },
    {
        id: 'q16',
        question: 'Which NESCAC school is nicknamed the Ephs?',
        correct: 'Williams',
        options: [
            'Williams',
            'Amherst',
            'Bowdoin',
            'Trinity'
        ],
        source: 'Williams College Athletics'
    }
];
function getDayOfYearQuestionId() {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now.getTime() - start.getTime();
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay);
    const questionIndex = dayOfYear % triviaQuestions.length;
    return triviaQuestions[questionIndex].id;
}
function getTodayQuestion() {
    const dayQuestionId = getDayOfYearQuestionId();
    const question = triviaQuestions.find((q)=>q.id === dayQuestionId);
    return question || triviaQuestions[0];
}
async function GET() {
    try {
        const todayQuestion = getTodayQuestion();
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            question: todayQuestion.question,
            options: todayQuestion.options.sort(()=>Math.random() - 0.5),
            questionId: todayQuestion.id,
            source: todayQuestion.source
        });
    } catch (error) {
        console.error('Error fetching trivia:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to fetch trivia question'
        }, {
            status: 500
        });
    }
}
async function POST(request) {
    try {
        const { answer, questionId } = await request.json();
        const todayQuestion = getTodayQuestion();
        if (questionId && questionId !== todayQuestion.id) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                correct: false,
                message: '⏰ Question has changed! Check back tomorrow for a new question.'
            });
        }
        const isCorrect = answer.trim().toLowerCase() === todayQuestion.correct.trim().toLowerCase();
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            correct: isCorrect,
            correctAnswer: todayQuestion.correct,
            message: isCorrect ? '🎉 Correct! +50 NESCAC Bucks!' : `❌ Wrong answer. The correct answer is: ${todayQuestion.correct}`,
            source: todayQuestion.source
        });
    } catch (error) {
        console.error('Error in trivia:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'Failed to process trivia answer'
        }, {
            status: 500
        });
    }
}
async function PUT(request) {
    try {
        const { answer } = await request.json();
        const randomQuestion = triviaQuestions[Math.floor(Math.random() * triviaQuestions.length)];
        const isCorrect = answer.trim().toLowerCase() === randomQuestion.correct.trim().toLowerCase();
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            correct: isCorrect,
            correctAnswer: randomQuestion.correct,
            question: randomQuestion.question,
            options: randomQuestion.options.sort(()=>Math.random() - 0.5),
            message: isCorrect ? '🎓 Correct! +5 NESCAC Bucks!' : `❌ Wrong! The answer was: ${randomQuestion.correct}`,
            reward: isCorrect ? 5 : 0,
            source: randomQuestion.source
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

//# sourceMappingURL=%5Broot-of-the-server%5D__05ccr8kkn1a6e._.js.map