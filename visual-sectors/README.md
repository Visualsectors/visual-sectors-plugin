# Visual Sectors

Visual Sectors market data and three strategies for US-listed stock research: support and resistance, 25 options
indicators, technicals, fundamentals, price history, news and sentiment, and macro series.

This plugin gives Claude five things:

- **The Visual Sectors connector.** Claude reads the Visual Sectors Data API for any US-listed stock: support and resistance levels and their hold rates over past sessions, technical indicators, fundamentals, daily price history, news with its sentiment score, macro series, the market regime, the options indicators, the gamma regime, the expected move and the per-stock volatility index. Every tool is read-only.
- **The Confirmed Pullback skill.** It shows Claude how to run Visual Sectors' first AI strategy for a week: the list, the AI review's verdicts and the model account's plan, held one calendar quarter, with the strategy's record and its caveats.
- **The Breakout skill.** It shows Claude how to run the Breakout strategy, a lead hypothesis, not proven: each session's breakout signals and the model book's trade plan with stops, targets and exit days, sized down when market volatility is high, with the record and its caveats.
- **The market data skill.** It shows Claude which Visual Sectors tool answers which question about a stock, how to show a stock's chart card with its support and resistance levels where Claude shows app cards, and to ask which symbol you meant when a symbol has no current prices.
- **The 1DTE gamma skill.** It shows Claude how to read the 1DTE gamma card (options that expire the next trading day): the session's trade or no-trade call, the expected move and the condor strikes. It has no formal verdict yet.

Each trade plan is the strategy's model account: the same plan goes to every subscriber, and its shares are for a model account that started with 100,000 dollars. The skills never ask for your account size or holdings, and the plugin cannot place orders.

## Install

In Claude Code (2.1.275 or later), install Visual Sectors from the plugin directory, or add this repository, Visualsectors/visual-sectors-plugin on GitHub, as a marketplace in the plugin manager and install the plugin from it.

In Claude on the web or the desktop app, open claude.ai/customize/connectors, select Add, then Add custom connector, and give it the URL https://api.visualsectors.com/mcp. Keep the sign-in method OAuth, sign in to your Visual Sectors account and allow read-only access. On a Team or Enterprise plan, an Owner adds it at claude.ai/admin-settings/connectors.

## Access

Connect with your Visual Sectors account. Signing in takes you to visualsectors.com and asks you to approve read-only access. Your plan decides what you can read, and a tool says so when something is not included:

- Supporting datasets, such as levels, technicals, fundamentals, price history, news and macro series, come with your Data API plan and its limits. Options indicators need Data API Pro.
- Each strategy's rules and record are free.
- The strategies' weekly and daily lists, AI verdicts, trade plans and the 1DTE card need web Pro or Data API Pro.

Plans are bought on the Visual Sectors website, never in the chat.

## What the plugin runs, sends and fetches

- It runs no code on your computer. It contains four skills (text), one icon and the address of one remote MCP server.
- Claude sends each tool request, such as a ticker, dates and field names, to https://api.visualsectors.com/mcp, and nowhere else. Sign-in runs on https://visualsectors.com.
- With the same read-only permission, Claude can also read your saved Monitor risk lists, the ledger from each list's latest risk brief, and your alerts. It cannot create, change or delete them.
- The server records each request for your plan's limits and billing. It never receives your conversation, Claude's memory or your files. The [privacy policy](https://api.visualsectors.com/legal/privacy) has the details.

## Not investment advice

Market data and derived indicators for information only. Not investment advice. Past results, backtested or live, do not predict future returns. The plugin cannot place trades, reach a brokerage account or move money.

Not personal investment advice: every subscriber gets the same plan. No company pays us to cover or promote its stock, and Visual Sectors staff may hold positions in names the plan covers.

## Links

- Documentation: https://api.visualsectors.com/dashboard/docs/mcp
- Support: support@visualsectors.com or https://api.visualsectors.com/dashboard/support
- Privacy policy: https://api.visualsectors.com/legal/privacy
- Terms: https://api.visualsectors.com/legal/api-plan
