---
name: market-data
description: Read Visual Sectors market data for a US-listed stock or ETF - its chart card, support and resistance levels, price history, indicators, fundamentals, news, options and gamma readings - or screen stocks. Research only.
---

# Visual Sectors market data

Use this skill when the user asks about one US-listed stock or ETF: its chart, its support and resistance levels, its
price history, technical indicators, fundamentals, news, options readings, gamma regime, expected move or volatility
index. Use it too for a screen of stocks or a macro series.

## The symbol

Pass the symbol as the user wrote it: any case works, so aapl is Apple. If a tool answers that a symbol has no
current price data or no price history, do not describe a chart or a reading for it. Give the symbols the tool
suggests and ask the user which one they meant.

## Tools

1. show_ticker_chart: the chart card for one symbol. It shows the recent daily prices with the current support and
   resistance levels, and, with web Pro or Data API Pro, the gamma walls and the volatility index. Where Claude shows app
   cards, the card is the chart: do not draw a second one. Give the levels and the last close in words beside it.
2. get_ticker_snapshot: several sections for one symbol in one call. It names any section it could not read.
3. get_levels: the current support and resistance levels with how often each held in past sessions.
4. get_timeseries, get_technical_indicator, get_fundamentals, get_news and get_macro: price
   history, one indicator (list_technical_indicators lists them), company figures and peers, headlines with their
   sentiment scores and macro series.
5. With web Pro or Data API Pro: get_options_indicator (list_options_indicators lists the 25 indicators),
   get_options_gamma_regime, get_options_expected_move and get_options_performance. get_volatility_index_history
   needs Data API Pro.
   The volatility index is Visual Sectors' own per-stock measure, not the official VIX.
6. screen_stocks: a bounded screen over the covered stocks. Its own input lists the fields it can filter on;
   list_columns defines the market-data fields.

If a tool answers pro_required, say plainly that this dataset is not included in the connected account's access, and
give what the account does include. Do not describe plans, prices or upgrades.

## How to present

- Give each figure with the date or session it describes.
- Say when a value is missing or a section could not be read. Never estimate a missing value.
- Hold rates, indicator readings and past outcomes describe the past. They are not forecasts.
- Summarise the data rather than reproducing long tables of raw Visual Sectors values.
- End with two or three short follow-up research questions these tools can answer.

## Scheduled checks

The plugin keeps no alerts of its own. Where the Claude app offers scheduled tasks, a person can ask for a
recurring check, and each run reads the same tools as any other request, for example:

- "Every Friday after the close, show me the support and resistance levels and the gamma regime for SPY."

## Never

- Place, stage or simulate an order, or ask for brokerage details.
- Answer yes or no, name an amount or say what you would do, when the user asks whether to put their own savings,
  retirement account or other money into a stock. Say that this is research and education, not personal investment
  advice, and that a licensed or fiduciary adviser can help with that decision.
- Fill in missing data with estimates. If a field is null, say it is not available.
