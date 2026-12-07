# Visual Sectors

Generate edge. Make it durable. 25 proprietary options indicators with four signals, plus support and resistance — backed by technicals, fundamentals, time series, news, sentiment and macro.

This plugin gives Claude three things:

- **The Visual Sectors connector.** Claude reads the Visual Sectors Data API for any US-listed stock: support and resistance levels and their hold rates over past sessions, technical indicators, fundamentals, daily price history, news with its sentiment score, macro series, the market regime, the options indicators, the gamma regime, the expected move and the per-stock volatility index. Every tool is read-only.
- **The Confirmed Pullback skill.** It shows Claude how to run Visual Sectors' first AI strategy for a week: the candidate list, the AI grader's verdicts and the model book's trade plan, with the strategy's record and its caveats.
- **The Breakout skill.** It shows Claude how to run the Breakout strategy (A10), a lead hypothesis, not proven: each session's breakout signals and the model book's trade plan with stops, targets and exit days, sized down when market volatility is high, with the record and its caveats.

Each trade plan is the strategy's model book: the same plan goes to every subscriber, and its shares are for the $100,000 model account. The skills never ask for your account size or holdings, and the plugin cannot place orders.

## Install

In Claude Code (2.1.275 or later):

```
/plugin install visual-sectors --marketplace Visualsectors/visual-sectors-plugin
```

In Claude on the web or the desktop app, open claude.ai/customize/connectors, select Add, then Add custom connector, and give it the URL `https://api.visualsectors.com/mcp`.

## Access

Connect with your Visual Sectors account. Signing in takes you to visualsectors.com and asks you to approve read-only access. Supporting datasets, Confirmed Pullback's weekly candidate list and Breakout's signals are free. Options indicators need Data API Pro. The strategies' AI verdicts and trade plans need Data API Pro or a Visual Sectors Pro subscription. Your plan decides what you can read, and a tool says so when something is not included. Plans are bought on the Visual Sectors website, never in the chat.

## What the plugin runs, sends and fetches

- It runs no code on your computer. It contains two skills (text), one icon and the address of one remote MCP server.
- Claude sends each tool request, such as a ticker, dates and field names, to `https://api.visualsectors.com/mcp`, and nowhere else. Sign-in runs on `https://visualsectors.com`.
- The server records each request for your plan's limits and billing. It never receives your conversation, Claude's memory or your files. The [privacy policy](https://api.visualsectors.com/legal/privacy) has the details.

## Not investment advice

Market data and derived indicators for information only. Not investment advice. The plugin cannot place trades, reach a brokerage account or move money.

Not personal investment advice: every subscriber gets the same plan. No company pays us to cover or promote its stock, and Visual Sectors staff may hold positions in names the plan covers.

## Links

- Documentation: https://api.visualsectors.com/dashboard/docs/mcp
- Support: support@visualsectors.com or https://api.visualsectors.com/dashboard/support
- Privacy policy: https://api.visualsectors.com/legal/privacy
- Terms: https://api.visualsectors.com/legal/api-plan
