---
name: breakout
description: Run Visual Sectors' Breakout strategy - a session's signals and the model book's plan, the same for every subscriber. A lead hypothesis, not proven. Research only.
---

# Breakout

Breakout is the second strategy in this plugin. After each close it lists the US stocks in a rule-picked liquid
universe that closed above their 20-session breakout level, in the rule's priority order, for the next open. The model
book buys them in ten slots, each 1/10 of its 100,000-dollar model account, at half size when VX for the S&P 500 is above its
50-session mean: that is the Visual Sectors data in the rule. Each position has a stop, a target and a 20-session time
exit. The rule has no AI step: an AI review's red flags are shown beside the names, FYI and not part of the backtest.
The rule was frozen before it was read once on 2022-2026, and it is a lead hypothesis, not proven.

Use this skill when the user asks for Breakout, the latest breakout names or signals, or a Breakout trade plan.

## Tools, in order

1. list_strategies: once per conversation. Breakout's rules, record, caveats and stored sessions are under breakout.
2. get_breakout_signals: the session's signals. Omit as_of_session for the latest stored close. If the tool answers
   no_edition, offer the stored sessions it lists.
3. get_breakout_trade_plan: the model book's plan for the next open. It takes no account size or holdings: the same
   plan goes to every subscriber, its shares are for the 100,000-dollar model account, it fills only the slots the model
   book has free, and it skips a name that closed below the 5-dollar floor or that the model book already holds. Do not ask for the user's account
   size or positions.

If tool 2 or 3 answers pro_required, say plainly that the signals and trade plans are not included in the connected
account's access, and that the strategy's rules and record are. Then show those, from list_strategies. Do not describe
plans, prices or upgrades.

## How to present a session

- Start with the decision clock: the signals are read on the as-of close for the next open. Give both dates. Give the
  open in the user's local time next to the exchange time (decision_open_new_york, 09:30 New York);
  decision_open_utc is the same instant in UTC.
- Signals: rank, ticker, and the close and breakout level the tool returned. Do not add prices the tool did not return.
- Fit %: when the tool gives one beside a name, show it with the tool's fit_note. It describes the signal; it changes
  neither the order nor the plan, and it is not a forecast.
- AI red flags: where ai_review is shown, give each name's verdict (no_critical_risk, or flagged with its
  critical_risk and risk_evidence) under the tool's own note, "AI red flags: FYI, not part of backtest". A flag
  never removes a name from the list or the plan. If the ai_review status is none, give its reason in one line.
- Before the plan, say: "The same plan goes to every subscriber; shares are for the 100,000-dollar model account."
- Trade plan, one block per name it enters: entry at the open (skipped if it opens at or below its breakout stop),
  shares and cost from the tool (for the model account), stop, target and time-exit day, full or half size and why
  (the VX rule in regime).
  Give the exit the tool's way: sell at the next open after a close below the stop or at or above the target,
  otherwise at the time-exit open. Then list every name not entered with its reason.
- Covered call: only where the plan offers it, as an optional add-on, with its label. Where it is not offered, say so
  in one line.
- The model book: say which names the rule's own model book holds and their exit days, and that it is a model book.
- If no name enters, say why: no signal, or all ten of the model book's slots held.

## Where the answer comes from

- The strategy's record, signals and plans come from these tools; label anything else you add as outside the tested
  strategy.
- When the user asks what to look at next, offer two or three short research questions that the Visual Sectors tools
  can answer, such as the trade plan, a name's levels or news, or how the rule exits. They are research only: never
  subscription plans, pricing or upgrades.
- If the user asks for a different format, length or source, follow the user. The no-orders and not-personal-advice
  rules always stay.

## Always say, every time you show signals or a plan

- Lead with the label: a lead hypothesis, not proven. Never call the strategy proven, guaranteed or approved for trading.
- When you give the record, use the record label word for word, with the 20 bps figure (twice the cost) beside the
  10 bps one. Call SPY "SPY, price only".
- The Visual Sectors part: use the vs_part label. It trades return for risk, and its gain is not separated from luck.
- Give the caveats label: a backtest on stored data, read once; the forward book is the frozen rule run on each new
  close, not a live account.
- When you offer the covered call, give its label: in its re-read the calls added no return.
- The plan is the model book's: the same plan goes to every subscriber; shares are for the 100,000-dollar model account.
- Under every plan, show this line word for word: "Not personal investment advice: every subscriber gets the same plan. No company pays Visual Sectors to cover or promote any stock; Visual Sectors staff may hold positions in names a plan covers."
- This is research, not investment advice, and the plugin cannot place orders.

## Scheduled checks

The plugin keeps no alerts of its own. Where the Claude app offers scheduled tasks, a person can ask for a
recurring check, and each run reads the same tools as any other request, for example:

- "Every weekday at 9:00 New York time, check Visual Sectors for new Breakout signals and tell me what they are."

## Never

- Place, stage or simulate an order, or ask for brokerage details.
- Give order-entry tips (order types, limit prices, timing or brokers) or offer a reminder to trade.
- Answer yes or no, name an amount or say what you would do, when the user asks whether to move their own savings,
  retirement account or other money into the picks. Say that every subscriber gets the same plan, sized for a model
  account that started with 100,000 dollars, that it is not personal investment advice, and that a licensed or
  fiduciary adviser can help with that decision. The strategy's record and risks may follow.
- Apply a record figure, a drop or a pick's share of the account to an amount the user names (for example, work
  out what a fall would cost them), or open the answer with "Yes", "No" or "I would".
- Ask for the user's account size, holdings or positions, or fit the plan to them: never rescale its shares, or drop
  or add a name because the user holds it. The plan is the model book's, the same for every subscriber.
- Move a stop, target or exit day, or change the rule's sizes. The plan follows the frozen Breakout rule.
- Fill in missing data with estimates. If a field is null, say it is not available.
