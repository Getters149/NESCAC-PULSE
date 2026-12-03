// Data Manager: Loads seed data and merges with live user data
import {
  seedProfiles,
  seedPosts,
  seedBrackets,
  seedMerchPurchases,
  seedDataStats,
  SeedProfile,
  SeedPost,
  SeedBracket,
  SeedMerchPurchase,
} from './seedData';

export interface DataSnapshot {
  profiles: SeedProfile[];
  posts: SeedPost[];
  brackets: SeedBracket[];
  purchases: SeedMerchPurchase[];
  stats: {
    seededProfileCount: number;
    seededPostCount: number;
    seededBracketCount: number;
    liveProfileCount: number;
    livePostCount: number;
    liveBracketCount: number;
    totalProfiles: number;
    totalPosts: number;
    totalBrackets: number;
  };
}

export class DataManager {
  private static instance: DataManager;
  private seededProfiles: SeedProfile[] = [];
  private seededPosts: SeedPost[] = [];
  private seededBrackets: SeedBracket[] = [];
  private seededPurchases: SeedMerchPurchase[] = [];
  private liveProfiles: any[] = [];
  private livePosts: any[] = [];
  private liveBrackets: any[] = [];

  private constructor() {
    this.loadSeedData();
  }

  static getInstance(): DataManager {
    if (!DataManager.instance) {
      DataManager.instance = new DataManager();
    }
    return DataManager.instance;
  }

  private loadSeedData() {
    this.seededProfiles = [...seedProfiles];
    this.seededPosts = [...seedPosts];
    this.seededBrackets = [...seedBrackets];
    this.seededPurchases = [...seedMerchPurchases];
  }

  // Get all profiles (seeded + live)
  getAllProfiles(): SeedProfile[] {
    return [...this.seededProfiles, ...this.liveProfiles];
  }

  // Get all posts (seeded + live)
  getAllPosts(): SeedPost[] {
    return [...this.seededPosts, ...this.livePosts];
  }

  // Get all brackets (seeded + live)
  getAllBrackets(): SeedBracket[] {
    return [...this.seededBrackets, ...this.liveBrackets];
  }

  // Get purchase history for analysis
  getAllPurchases(): SeedMerchPurchase[] {
    return [...this.seededPurchases];
  }

  // Add live data
  addLiveProfile(profile: any) {
    this.liveProfiles.push(profile);
  }

  addLivePost(post: any) {
    this.livePosts.push(post);
  }

  addLiveBracket(bracket: any) {
    this.liveBrackets.push(bracket);
  }

  // Get current data snapshot with stats
  getDataSnapshot(): DataSnapshot {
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
        totalBrackets: this.getAllBrackets().length,
      },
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
        brackets: snapshot.stats.liveBracketCount,
      },
    };
  }

  // Get market research data aggregation
  getMarketResearchData() {
    const snapshot = this.getDataSnapshot();

    // Aggregate by school
    const schoolDistribution: Record<string, number> = {};
    const sentimentBySchool: Record<string, number> = {};
    const topSpenders: Record<string, number> = {};

    // Count profiles by school
    snapshot.profiles.forEach(profile => {
      schoolDistribution[profile.school] = (schoolDistribution[profile.school] || 0) + 1;
    });

    // Analyze post engagement by school
    snapshot.posts.forEach(post => {
      const school = post.authorSchool;
      sentimentBySchool[school] = (sentimentBySchool[school] || 0) + (post.upvotes + post.comments.length * 2);
    });

    // Analyze spending by school
    snapshot.purchases.forEach(purchase => {
      topSpenders[purchase.school] = (topSpenders[purchase.school] || 0) + purchase.cost;
    });

    return {
      totalProfiles: snapshot.stats.totalProfiles,
      totalPosts: snapshot.stats.totalPosts,
      totalBrackets: snapshot.stats.totalBrackets,
      schoolDistribution,
      sentimentBySchool,
      topSpenders,
      topPosts: snapshot.posts
        .sort((a, b) => b.upvotes - a.upvotes)
        .slice(0, 5)
        .map(p => ({
          title: p.title,
          school: p.authorSchool,
          upvotes: p.upvotes,
          engagement: p.upvotes + p.comments.length * 2,
        })),
      researchSignalCounts: snapshot.posts.reduce(
        (acc, post) => {
          post.researchSignals?.forEach(signal => {
            acc[signal] = (acc[signal] || 0) + 1;
          });
          return acc;
        },
        {} as Record<string, number>
      ),
      bracketTrends: snapshot.brackets
        .reduce((acc, bracket) => {
          acc[bracket.school] = (acc[bracket.school] || 0) + 1;
          return acc;
        }, {} as Record<string, number>),
    };
  }

  // Reset to seeded state only (for testing)
  resetToSeededData() {
    this.liveProfiles = [];
    this.livePosts = [];
    this.liveBrackets = [];
  }
}

export default DataManager.getInstance();
