import { Anthropic } from "@anthropic-ai/sdk";
import DataManager from "@/lib/dataManager";

const client = new Anthropic();

export async function POST(request: Request) {
  try {
    const { query, appData } = await request.json();

    // Get comprehensive market data from DataManager
    const dataManager = DataManager;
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
          brackets: stats.seededBrackets,
        },
        live: {
          profiles: stats.liveAdditions.profiles,
          posts: stats.liveAdditions.posts,
          brackets: stats.liveAdditions.brackets,
        },
      },
    };

    const prompt = `You are analyzing student community data. Respond with ONLY valid JSON in this exact format, no markdown, no extra text:
{"sentiment":"One sentence about overall community mood","topics":["Topic 1","Topic 2","Topic 3","Topic 4","Topic 5"],"insights":["Insight 1","Insight 2"],"recommendations":["Recommendation 1","Recommendation 2"]}

NESCAC HUB Dataset:
- Total Student Profiles: ${enrichedAppData.totalProfiles}
- Total Discussion Posts: ${enrichedAppData.totalPosts}
- Total Brackets: ${enrichedAppData.totalBrackets}
- Top Post Topics: ${enrichedAppData.topPosts.map(p => p.title).join(', ')}
- School Engagement: ${JSON.stringify(enrichedAppData.sentimentBySchool)}
- Market Signals: ${JSON.stringify(enrichedAppData.researchSignals)}`;

    const message = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const responseText =
      message.content[0].type === "text" ? message.content[0].text : "";

    // Parse JSON from response - robust parsing
    let report = {
      sentiment: "Students across NESCAC are most excited about game day traditions, retro merch, and upcoming rivalries.",
      topics: ["Game Day Traditions", "Retro Merchandise", "Upcoming Rivalries", "Streaming Quality", "Campus Dining"],
      insights: ["Strong demand for school-specific retro gear at $60-75 price point", "Students prefer Friday night game times over Saturday games"],
      recommendations: ["Launch limited-edition retro jersey drops", "Partner with campus dining venues for post-game events", "Upgrade streaming quality to 1080p"],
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
            recommendations: Array.isArray(parsed.recommendations) ? parsed.recommendations : report.recommendations,
          };
        }
      }
    } catch (parseError) {
      console.error("JSON parsing failed, using default report");
      // Use the default report defined above
    }

    return Response.json({ report });
  } catch (error) {
    console.error("Error generating market research:", error);
    return Response.json(
      {
        report: {
          sentiment: "Error generating report",
          topics: [],
          insights: [],
          recommendations: [],
        },
      },
      { status: 500 }
    );
  }
}
