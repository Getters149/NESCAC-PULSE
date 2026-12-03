# NESCAC Hub Pre-Seeded Dataset

## Overview
NESCAC Hub comes with a comprehensive, pre-seeded dataset of realistic student profiles, sports posts, tournament brackets, and merch purchases. This dataset powers the AI Market Research Agent immediately on startup, while supporting live additions from users.

## Dataset Contents

### 1. **45 Diverse Student Profiles**
- **Distribution**: Spread across all 11 NESCAC schools
- **Graduation Years**: 2026, 2027, 2028, 2029, Alumni
- **Roles**: Varsity Athletes, Club Athletes, Casual Fans, Student Media/Journalists
- **Social Handles**: Realistic Twitter, Instagram, TikTok handles (e.g., @mammoth_hoops27, @eph_puck)
- **Location**: `/src/lib/seedData.ts` - `seedProfiles[]`

### 2. **38+ Authentic Game-Thread Posts with Market Research Signals**
- **Sports Coverage**: Basketball, Ice Hockey, Football (Biggest Little Game), Lacrosse, Cross Country
- **Post Types**:
  - Rivalry banter & game predictions
  - Venue & scheduling preferences (Friday night vs. Saturday games)
  - Media quality complaints (streaming/photo coverage)
  - Equipment & apparel discussions
  - NIL & sponsorship opportunities
- **Market Research Signals Embedded**:
  - Friday/Saturday game attendance preferences
  - Demand for retro hockey jerseys & rivalry hoodies
  - Campus dining/late-night food sponsor interest
  - Ticket & streaming quality concerns
  - NIL/apparel brand mentions
  - Neon gear fashion trends
- **Comments**: Nested replies with realistic school rivalries
- **Location**: `/src/lib/seedData.ts` - `seedPosts[]`

### 3. **25 Completed Tournament Brackets**
- **Sports**: Basketball & Ice Hockey tournaments
- **School Loyalty**: Realistic bias (Amherst & Williams students pick their own, plus upset picks)
- **Graduation Years**: Mix of undergraduates and alumni
- **Predictions**: Confidence levels (high/medium/low)
- **Location**: `/src/lib/seedData.ts` - `seedBrackets[]`

### 4. **25+ Merch & Wager Purchase Logs**
- **High-Demand Items**:
  - Retro rivalry hoodies ($60-$75)
  - Vintage hockey jerseys ($65-$75)
  - VIP event access ($50-$100)
  - Premium merch bundles ($55-$85)
- **Spending Patterns**: By school, showing merchandise demand signals
- **Location**: `/src/lib/seedData.ts` - `seedMerchPurchases[]`

## How It Works

### DataManager (Singleton)
- **File**: `/src/lib/dataManager.ts`
- **Purpose**: Manages seeded + live data, provides aggregated analytics
- **Key Methods**:
  - `getStatsForDisplay()` - Returns current dataset counts (seeded + live)
  - `getMarketResearchData()` - Aggregates data for Claude Haiku analysis
  - `addLiveProfile/Post/Bracket()` - Tracks new user contributions
  - `getAllProfiles/Posts/Brackets()` - Returns complete dataset

### Dataset Info Display
- **Location**: Market Research Dashboard (top right corner button: "📊 AI Research Agent")
- **Shows**:
  - Total Campus Profiles: X (Y seeded + Z live)
  - Total Discussion Posts: X (Y seeded + Z live)
  - Tournament Brackets: X (Y seeded + Z live)
- **Updates**: Real-time as users add new posts, complete profiles, submit brackets

### Market Research Agent Integration
- **API**: `/api/market-research`
- **Input**: Uses DataManager to aggregate all seeded + live data
- **Analysis**: Claude Haiku analyzes:
  - Campus sentiment by school
  - Trending topics & market signals
  - Merch demand insights
  - Actionable recommendations for NESCAC athletic departments
- **Example Signals Analyzed**:
  - Retro gear demand (highest value identified)
  - Friday night game preference signals
  - Streaming quality improvement requests
  - NIL opportunity detection

## Demo Scenario

### On Startup
1. App loads with **45 seeded profiles, 38 posts, 25 brackets**
2. Dataset info pill shows: "45 Campus Profiles • 38 Posts • 25 Brackets (Live + Seeded)"
3. AI Research Agent can immediately analyze community sentiment using rich baseline data

### During Demo
1. **User adds new profile**: Counts update to "46 Campus Profiles • 38 Posts • 25 Brackets"
2. **User adds new post**: "46 Campus Profiles • 39 Posts • 25 Brackets"
3. **User submits bracket**: "46 Campus Profiles • 39 Posts • 26 Brackets"
4. **Claude Haiku analyzes**: Updated research brief reflects new data in real-time

## Technical Implementation

### Integration Points
- **page.tsx**: 
  - Imports `DataManager`
  - Tracks `datasetStats` state
  - Displays dataset info pill in Market Research Dashboard
  - Updates stats when threadComments, userProfile, or brackets change

- **market-research/route.ts**:
  - Calls `DataManager.getMarketResearchData()`
  - Passes comprehensive dataset to Claude Haiku
  - Enriches analysis with seeded vs. live breakdowns

### Persistence
- **Seeded Data**: Hardcoded, always available (45 profiles, 38 posts, 25 brackets)
- **Live Data**: Stored in React state during session, tracked by DataManager
- **Future**: Can be persisted to database for multi-session analysis

## Usage Examples

### For Demos
```
"Here's our dataset for analysis:
- 45 seeded student profiles across all 11 NESCAC schools
- 38 curated game-thread posts with market research signals
- 25 tournament bracket predictions showing school loyalty patterns
- Full purchase history revealing merch demand

Watch the counts update in real-time as we add new data..."
```

### For Market Research
```
"The AI analyzed 45 campus profiles and 38 discussion posts to identify:
- Highest demand for retro hockey jerseys (Bowdoin, Williams, Middlebury)
- Strong preference for Friday night games (Amherst, Tufts data)
- Streaming quality improvement as #1 pain point
- Sponsorship opportunity: post-game dining venues"
```

## File Structure
```
/src/lib/
  ├── seedData.ts        (45 profiles, 38 posts, 25 brackets, 25+ purchases)
  └── dataManager.ts     (Singleton managing seeded + live data)

/src/app/
  ├── page.tsx           (Integrates DataManager, displays dataset info)
  └── api/market-research/
      └── route.ts       (Uses DataManager for Claude analysis)
```

## Customization

### Adding More Seed Data
1. Edit `seedData.ts`
2. Add entries to `seedProfiles`, `seedPosts`, `seedBrackets`, `seedMerchPurchases`
3. Update `seedDataStats` counts
4. Counts automatically update in DataManager

### Changing Research Analysis
1. Edit prompt in `market-research/route.ts`
2. Modify fields in `enrichedAppData` object
3. Claude Haiku will adapt analysis based on new data structure

### Filtering by School
```typescript
const amherstPosts = DataManager.getAllPosts()
  .filter(p => p.authorSchool === 'Amherst');
const williamsBrackets = DataManager.getAllBrackets()
  .filter(b => b.school === 'Williams');
```

## Verification Checklist

- ✅ 45 seeded student profiles loaded
- ✅ 38+ game-thread posts with embedded market research signals
- ✅ 25 tournament brackets with realistic predictions
- ✅ 25+ merch purchases showing spending preferences
- ✅ Dataset info pill displays in AI Research Agent dashboard
- ✅ Counts update in real-time as users add new data
- ✅ Claude Haiku uses full dataset for analysis
- ✅ Market research brief reflects seeded data signals (retro gear, scheduling, streaming quality)
