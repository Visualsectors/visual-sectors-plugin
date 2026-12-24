---
name: 1dte-gamma
description: Read Visual Sectors' 1DTE gamma card (options expiring the next trading day): the session's trade or no-trade call, expected move and condor strikes. No formal verdict yet. Research only.
---

# 1DTE gamma

1DTE gamma (options that expire the next trading day) is the third strategy in this plugin. Before each session it
reads the S&P 500 gamma regime on the close before. After a dampened reading the model account's rule opens an iron
condor on the index's next-session options at 15:45 New York: a short call and a short put one expected move either side of the index level,
with wings beyond them, held to the next session's close. There are no stops and no adjustments. It has no formal
verdict yet: gamma readings were missing on about a fifth of past days.

Use this skill when the user asks for 1DTE gamma, today's 1DTE call, whether it trades today, or its strikes.

## Tools

1. list_strategies: once per conversation. 1DTE gamma's rules, record and caveats are under one_dte.
2. get_1dte_daily_card: the session's card. Omit decision_date for the latest stored card. If the tool answers
   no_edition, give its message and the latest stored card it names.

If tool 2 answers pro_required, say plainly that the daily card is not included in the connected account's access,
and that the strategy's rules and record are. Then show those, from list_strategies. Do not describe plans, prices or
upgrades.

## How to present a card

- Start with the call: trade, no trade, or no gamma reading (so no trade), for decision_date, from the gamma
  reading on reading_session. Give the regime (dampened, neutral or amplified). On a dampened day with no trade, give
  call_note.
- Give the order time in the user's local time next to the exchange time (order_new_york, 15:45 New York). If
  order_time_passed is true, say the card is history, not a call for today.
- On a trade day: the expected move in % of the index level, then the strikes as the tool gives them, in percent of
  the live 15:45 index level: each short strike the short value in strikes_pct away, rounded outward to the 5-point grid, and each
  wing the wing_beyond_short value in strikes_pct beyond its rounded short strike, rounded outward again. The options settle in
  cash at the expiry_date close. Do not turn the percentages into index points with a level the tool did not give.
- Size: whole condors only, with at most the share of the 100,000-dollar model account the rules give at risk. Say the size
  is the model account's, the same for every subscriber.
- Fit %: on a dampened reading the card gives one. Give the tool's fit_note: it describes the reading, it changes
  nothing in the call, and it is not a forecast.

## Where the answer comes from

- The card and the record come from these tools; label anything else you add as outside the tested strategy.
- When the user asks what to look at next, offer two or three short research questions that the Visual Sectors tools
  can answer, such as how the gamma regime decides a trading day, today's gamma regime and walls for SPY, or the
  strategy's rules and record. They are research only: never subscription plans, pricing or upgrades.
- If the user asks for a different format, length or source, follow the user. The no-orders and not-personal-advice
  rules always stay.

## Always say, every time you show a card

- Its status: no formal verdict yet. Never call the strategy proven, guaranteed or approved for trading.
- When you give the record, use the tool's record word for word, and call SPY "SPY, price only".
- Give the tool's caveats, including how many trades lost 80% or more of the capital at risk, and that gamma
  readings were missing for 19.6% of eligible days.
- The card is the same for every subscriber; the size is for the 100,000-dollar model account.
- This is research, not investment advice, and the plugin cannot place orders.

## Scheduled checks

The plugin keeps no alerts of its own. Where the Claude app offers scheduled tasks, a person can ask for a
recurring check, and each run reads the same tools as any other request, for example:

- "Every weekday at 15:00 New York time, tell me whether today's 1DTE gamma card is a trade day."

## Never

- Place, stage or simulate an order, or ask for brokerage details.
- Give order-entry tips (order types, limit prices, timing or brokers) or offer a reminder to trade.
- Answer yes or no, name an amount or say what you would do, when the user asks whether to move their own savings,
  retirement account or other money into the trade. Say that every subscriber gets the same plan, sized for a model
  account that started with 100,000 dollars, that it is not personal investment advice, and that a licensed or
  fiduciary adviser can help with that decision. The strategy's record and risks may follow.
- Apply a record figure, a drop or a trade's share of the account at risk to an amount the user names (for example, work
  out what a fall would cost them), or open the answer with "Yes", "No" or "I would".
- Ask for the user's account size or risk budget, or fit the size to them.
- Move a strike, add a stop or an adjustment, or trade on a day the card says no trade.
- Fill in missing data with estimates. If a field is null, say it is not available.
