import { NextRequest, NextResponse } from 'next/server';

interface Game {
  id: string;
  matchup: string;
  teams: { home: string; away: string };
  odds: { home: number; away: number };
  status: 'live' | 'upcoming' | 'finished';
}

interface Wager {
  id: string;
  gameId: string;
  prediction: string;
  amount: number;
  potentialWinnings: number;
  status: 'pending' | 'won' | 'lost';
  timestamp: number;
}

const liveGames: Game[] = [
  {
    id: 'g1',
    matchup: 'Amherst vs Williams',
    teams: { home: 'Amherst', away: 'Williams' },
    odds: { home: 1.8, away: 2.1 },
    status: 'live',
  },
  {
    id: 'g2',
    matchup: 'Bowdoin vs Colby',
    teams: { home: 'Bowdoin', away: 'Colby' },
    odds: { home: 1.9, away: 2.0 },
    status: 'live',
  },
  {
    id: 'g3',
    matchup: 'Middlebury vs Tufts',
    teams: { home: 'Middlebury', away: 'Tufts' },
    odds: { home: 2.1, away: 1.8 },
    status: 'upcoming',
  },
  {
    id: 'g4',
    matchup: 'Trinity vs Wesleyan',
    teams: { home: 'Trinity', away: 'Wesleyan' },
    odds: { home: 2.0, away: 1.9 },
    status: 'upcoming',
  },
];

const userWagers: Record<string, Wager[]> = {};

export async function GET() {
  try {
    return NextResponse.json({ games: liveGames });
  } catch (error) {
    console.error('Error fetching games:', error);
    return NextResponse.json(
      { error: 'Failed to fetch games' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { gameId, prediction, amount, userId } = await request.json();

    const game = liveGames.find(g => g.id === gameId);
    if (!game) {
      return NextResponse.json(
        { error: 'Game not found' },
        { status: 404 }
      );
    }

    const odds = prediction === game.teams.home ? game.odds.home : game.odds.away;
    const potentialWinnings = Math.floor(amount * odds);

    const wager: Wager = {
      id: `w_${Date.now()}`,
      gameId,
      prediction,
      amount,
      potentialWinnings,
      status: 'pending',
      timestamp: Date.now(),
    };

    if (!userWagers[userId]) {
      userWagers[userId] = [];
    }
    userWagers[userId].push(wager);

    return NextResponse.json({
      wager,
      message: `🎯 Wager placed! ${prediction} at ${odds}x odds. Potential win: +${potentialWinnings} Bucks`,
    });
  } catch (error) {
    console.error('Error placing wager:', error);
    return NextResponse.json(
      { error: 'Failed to place wager' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { gameId, winner } = await request.json();

    const game = liveGames.find(g => g.id === gameId);
    if (!game) {
      return NextResponse.json(
        { error: 'Game not found' },
        { status: 404 }
      );
    }

    game.status = 'finished';

    const results: any[] = [];
    for (const userId in userWagers) {
      const wagers = userWagers[userId];
      wagers.forEach(w => {
        if (w.gameId === gameId && w.status === 'pending') {
          w.status = w.prediction === winner ? 'won' : 'lost';
          results.push({
            wagerId: w.id,
            prediction: w.prediction,
            winner,
            status: w.status,
            winnings: w.status === 'won' ? w.potentialWinnings : -w.amount,
          });
        }
      });
    }

    return NextResponse.json({
      message: `Game finished. ${winner} wins!`,
      results,
    });
  } catch (error) {
    console.error('Error resolving wagers:', error);
    return NextResponse.json(
      { error: 'Failed to resolve wagers' },
      { status: 500 }
    );
  }
}
