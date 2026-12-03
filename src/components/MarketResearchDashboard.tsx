'use client';

import { useState } from 'react';

interface MarketResearchDashboardProps {
  onClose: () => void;
  onGenerateReport: () => void;
  researchLoading: boolean;
  researchReport: any;
  datasetStats: any;
  focusGroupQuestion: string;
  onFocusGroupQuestionChange: (q: string) => void;
  onRunFocusGroup: () => void;
  focusGroupLoading: boolean;
  focusGroupResponses: any[];
  usdcPaidOut: number;
  onClaimReward: () => void;
}

const COHORT_DATA = {
  schools: [
    { school: 'Williams', profiles: 8, sentiment: 'High' },
    { school: 'Amherst', profiles: 8, sentiment: 'High' },
    { school: 'Middlebury', profiles: 7, sentiment: 'Very High' },
    { school: 'Bowdoin', profiles: 5, sentiment: 'High' },
  ],
  graduationYears: [
    { year: '2026', count: 11, spending: '$850' },
    { year: '2027', count: 12, spending: '$920' },
    { year: '2028', count: 11, spending: '$780' },
    { year: '2029', count: 11, spending: '$650' },
  ],
  roles: [
    { role: 'Varsity Athlete', count: 18, engagement: 'Highest' },
    { role: 'Casual Fan', count: 14, engagement: 'High' },
    { role: 'Student Media', count: 9, engagement: 'Very High' },
    { role: 'Club Athlete', count: 4, engagement: 'Medium' },
  ],
};

const TOP_MERCH_DEMANDS = [
  { item: 'Retro Rivalry Hoodies', demand: '★★★★★', price: '500 🏦' },
  { item: 'Vintage Hockey Jerseys', demand: '★★★★★', price: '550 🏦' },
  { item: 'All-Star Rivalry Bundle', demand: '★★★★★', price: '650 🏦' },
  { item: 'VIP Rivalry Badges', demand: '★★★★☆', price: '350 🏦' },
  { item: 'Campus Dining Pass', demand: '★★★☆☆', price: '300 🏦' },
  { item: 'Lifetime Premium Flair', demand: '★★★★☆', price: '450 🏦' },
];

export default function MarketResearchDashboard({
  onClose,
  onGenerateReport,
  researchLoading,
  researchReport,
  datasetStats,
  focusGroupQuestion,
  onFocusGroupQuestionChange,
  onRunFocusGroup,
  focusGroupLoading,
  focusGroupResponses,
  usdcPaidOut,
  onClaimReward,
}: MarketResearchDashboardProps) {
  const handleCopyBrief = () => {
    const briefText = `
NESCAC HUB - EXECUTIVE BRIEF
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Datasets: ${datasetStats?.profiles || 0} Profiles | ${datasetStats?.posts || 0} Posts | ${datasetStats?.brackets || 0} Brackets

Community Sentiment: ${researchReport?.sentiment || 'Analyzing...'}

Top Trends:
${researchReport?.topics?.slice(0, 5).map((t: string, i: number) => `${i + 1}. ${t}`).join('\n') || 'Loading...'}

Key Insights:
${researchReport?.insights?.slice(0, 2).map((i: string) => `• ${i}`).join('\n') || 'Loading...'}

Recommendations:
${researchReport?.recommendations?.slice(0, 3).map((r: string) => `• ${r}`).join('\n') || 'Loading...'}
    `;
    navigator.clipboard.writeText(briefText);
    alert('✓ Executive Brief copied to clipboard!');
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div
        className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-700"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-slate-800 to-slate-900 border-b border-slate-700 p-6 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-black text-white">📊 Community Insights</h1>
            <p className="text-sm text-blue-300 mt-1">AI-Powered Market Research Dashboard</p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors text-3xl"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Dataset Stats */}
          {datasetStats && (
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
              <p className="text-xs font-bold text-blue-300 uppercase tracking-wider mb-3">Dataset Snapshot</p>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-3xl font-black text-white">{datasetStats.profiles}</p>
                  <p className="text-xs text-slate-400">Student Profiles</p>
                </div>
                <div>
                  <p className="text-3xl font-black text-white">{datasetStats.posts}</p>
                  <p className="text-xs text-slate-400">Discussion Posts</p>
                </div>
                <div>
                  <p className="text-3xl font-black text-white">{datasetStats.brackets}</p>
                  <p className="text-xs text-slate-400">Bracket Submissions</p>
                </div>
              </div>
            </div>
          )}

          {/* Research Report */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-white">What's Trending</h2>
              <button
                onClick={onGenerateReport}
                disabled={researchLoading}
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold text-sm hover:shadow-lg disabled:opacity-50 transition-all"
              >
                {researchLoading ? 'Analyzing...' : '🤖 Generate Report'}
              </button>
            </div>

            {researchReport && (
              <div className="space-y-4">
                {researchReport.sentiment && (
                  <div className="bg-blue-900/20 border border-blue-800 rounded-lg p-4">
                    <p className="text-xs font-bold text-blue-300 uppercase mb-2">Community Sentiment</p>
                    <p className="text-white leading-relaxed">{researchReport.sentiment}</p>
                  </div>
                )}

                {researchReport.topics && researchReport.topics.length > 0 && (
                  <div>
                    <p className="text-sm font-bold text-slate-300 mb-2">Top Interests</p>
                    <div className="space-y-2">
                      {researchReport.topics.slice(0, 5).map((topic: string, idx: number) => (
                        <div key={idx} className="flex items-center gap-3 bg-slate-800/50 p-2 rounded border border-slate-700">
                          <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">
                            {idx + 1}
                          </div>
                          <p className="text-white text-sm">{topic}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {researchReport.insights && researchReport.insights.length > 0 && (
                  <div className="bg-green-900/20 border border-green-800 rounded-lg p-4">
                    <p className="text-xs font-bold text-green-300 uppercase mb-2">💡 Key Insights</p>
                    <div className="space-y-2">
                      {researchReport.insights.slice(0, 2).map((insight: string, idx: number) => (
                        <p key={idx} className="text-green-200 text-sm">• {insight}</p>
                      ))}
                    </div>
                  </div>
                )}

                {researchReport.recommendations && researchReport.recommendations.length > 0 && (
                  <div className="bg-purple-900/20 border border-purple-800 rounded-lg p-4">
                    <p className="text-xs font-bold text-purple-300 uppercase mb-2">✓ Recommendations</p>
                    <div className="space-y-2">
                      {researchReport.recommendations.slice(0, 3).map((rec: string, idx: number) => (
                        <p key={idx} className="text-purple-200 text-sm">• {rec}</p>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {!researchReport && !researchLoading && (
              <div className="bg-slate-800/50 rounded-lg p-6 text-center border border-slate-700">
                <p className="text-slate-400 text-sm">Click "Generate Report" to analyze community trends</p>
              </div>
            )}
          </div>

          {/* Cohort Breakdown */}
          <div>
            <h2 className="text-xl font-bold text-white mb-4">Cohort & Demographics</h2>
            <div className="grid grid-cols-3 gap-4">
              {/* Schools */}
              <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
                <p className="text-xs font-bold text-yellow-300 uppercase mb-3">By School</p>
                <div className="space-y-2">
                  {COHORT_DATA.schools.map((s, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span className="text-white">{s.school}</span>
                      <span className="text-blue-300 font-bold">{s.profiles}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Graduation Years */}
              <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
                <p className="text-xs font-bold text-purple-300 uppercase mb-3">By Year</p>
                <div className="space-y-2">
                  {COHORT_DATA.graduationYears.map((g, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span className="text-white">Class of {g.year}</span>
                      <span className="text-purple-300">{g.count}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Roles */}
              <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
                <p className="text-xs font-bold text-green-300 uppercase mb-3">By Role</p>
                <div className="space-y-2">
                  {COHORT_DATA.roles.map((r, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span className="text-white">{r.role}</span>
                      <span className="text-green-300">{r.count}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Top Merch Demands */}
          <div>
            <h2 className="text-xl font-bold text-white mb-4">🛍️ Top Demanded Products</h2>
            <div className="grid grid-cols-2 gap-3">
              {TOP_MERCH_DEMANDS.map((item, i) => (
                <div key={i} className="bg-gradient-to-r from-gold-900/30 to-yellow-900/30 border border-yellow-800 rounded-lg p-3">
                  <p className="text-white font-bold text-sm">{item.item}</p>
                  <div className="flex justify-between mt-2 text-xs">
                    <span className="text-yellow-300">Demand: {item.demand}</span>
                    <span className="text-gold-300">{item.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Copy Brief Button */}
          <button
            onClick={handleCopyBrief}
            className="w-full bg-gradient-to-r from-gold-600 to-yellow-600 text-black px-6 py-3 rounded-lg font-bold text-lg hover:shadow-lg transition-all"
          >
            📋 Copy Executive Brief
          </button>
        </div>
      </div>
    </div>
  );
}
