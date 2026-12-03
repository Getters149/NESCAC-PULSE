# NESCAC Pulse — AI Campus Market Research & Sports Sentiment Agent

Built for the **Flashpoint AI Market Research Competition at Amherst College**.

## Overview
Traditional college market research suffers from severe survey fatigue—students rarely fill out long forms. **NESCAC Pulse** solves this with a community-first data engine: a live Reddit-style sports hub for all **11 NESCAC colleges** (Amherst, Williams, Middlebury, Tufts, Bowdoin, Bates, Colby, Wesleyan, Hamilton, Trinity, and Conn College).

By combining live game threads, post-season tournament brackets, trivia, and in-app **NESCAC Bucks** rewards, the platform captures both **stated preferences** (comments & demographic profiles) and **revealed preferences** (bracket picks & virtual merch demand) and feeds them into an **AI Market Research Agent powered by Anthropic Claude Haiku**.

## Key Features
- **Demographic & Cohort Capture:** Captures school affiliation, graduation year (2026–2030), campus role (Varsity Athlete, Club Athlete, Casual Fan, Student Media), and social handles.
- **Interactive Engagement & Revealed Preference:** Live NESCAC rivalry game threads, post-season tournament bracket builder, trivia mini-games, and an in-app NESCAC Bucks Merch/Loot Store.
- **AI Market Research Analyst (`claude-haiku-4-5-20251001`):**
  - Synthesizes structured and unstructured community data into executive sentiment and sponsorship briefs.
  - Interactive **"Ask the Community"** query tool allowing brands, athletic departments, and local Amherst sponsors to ask custom research questions grounded in real user posts and cohort splits.
- **On-Chain Sponsor / Research Vault:** Connects via `viem` on Base to verify the sponsor USDC reserve without exposing user funds to risk.

## Tech Stack
- **Frontend:** Next.js, React, Tailwind CSS
- **AI Agent:** Anthropic SDK (`claude-haiku-4-5-20251001`)
- **Web3 / On-Chain Vault:** `viem` (Base Mainnet USDC balance verification)

## Running Locally
1. Clone the repository:
   ```bash
   git clone https://github.com
   cd NESCAC-PULSE
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root directory:
   ```env
   ANTHROPIC_API_KEY=your_anthropic_api_key
   WALLET_PUBLIC_ADDRESS=your_public_wallet_address
   WALLET_PRIVATE_KEY=your_wallet_private_key
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.
