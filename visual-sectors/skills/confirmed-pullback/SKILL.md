---
name: confirmed-pullback
description: Run Visual Sectors' Confirmed Pullback AI strategy for a week - the candidates, the pinned AI grader's verdicts and the model book's plan, the same for every subscriber. Research only.
---

# Confirmed Pullback

Confirmed Pullback is Visual Sectors' first AI strategy. Each week it takes a published list of stocks in an uptrend
that pulled back and confirmed, checks the trend, and skips any name that a pinned AI grader (Opus 4.6) flagged with
a critical risk. It then takes the first two names left. The plugin serves the 2W X5+S1 book: each lot is 1/8 of the
$100,000 model account; if the entry day's close and the next close are both below the fill, it sells at the third
open, otherwise at the 2-week close. Every verdict was stored and hashed when it was made, so the answers you show are
the same ones the strategy's record tracks.

Use this skill when the user asks for Confirmed Pullback, this week's candidates or picks, the AI verdicts on the
list, or a trade plan for the strategy.

## Tools, in order

1. `list_strategies`: once per conversation. It gives the rules, the record (including the checks that failed), the
   grader, the stored weeks and what each account can read.
2. `get_strategy_candidates`: the week's list. Omit `decision_date` for the latest stored week. If the user
   names a week, pass that Monday as `decision_date`. If the tool answers `no_edition`, offer the stored weeks it lists.
3. `get_strategy_verdicts`: the grader's verdict on each name. Use it when the user wants to know why a name was
   kept or skipped.
4. `get_strategy_trade_plan`: the model book's plan for the week. It takes no account size or holdings: the same
   plan goes to every subscriber, its shares are for the $100,000 model account, and it skips a name only when the
   model book already holds it. Do not ask for the user's account size or holdings. It plans the served 2W X5+S1
   book (`hold` X5S1) unless the user asks for another hold.

## The served book and the variants

The served book is `hold` X5S1. Give its exit the tool's way: "if the <day 1> and <day 2> closes are both below the
fill, sell at the <day 3> open; otherwise at the <2W day> close". Only those first two closes count. There is no stop.

The quarter hold approved on 29 Nov 2026 (`hold` 1Q) is now a labelled variant. The same weekly verdicts are also
tracked at 1 month (1M), 2 weeks (2W) and 1 week (1W). Use them only when the user asks about another hold, and then:
- say each time that it is a tracked variant, not the approved strategy, and that it is exploratory: the holds were
  chosen after seeing the record, and nothing was tested for luck;
- use the tool's slots, shares and exit day for that hold. Shorter holds put more of the model account in each name;
  at 1W each lot is half of it;
- you may show `exits_by_hold` side by side, but keep X5S1 first and label it as the served book.

If tool 2, 3 or 4 answers `pro_required`, say plainly that the candidates, verdicts and trade plans are not included in
the connected account's access, and that the strategy's rules and record are. Then show those, from `list_strategies`.
Do not describe plans, prices or upgrades.

## How to present a week

- Start with the decision clock: the list is for the decision day's open, built from the previous close. Give both
  dates. Give the open in the user's local time next to the exchange time (`decision_open_new_york`, 09:30 New York);
  `decision_open_utc` is the same instant in UTC.
- Candidates: rank, ticker, trend check pass or fail. Do not add prices that the tools did not return.
- Verdicts: for each name, say "no critical risk" or "flagged: <category>" with the grader's one-line evidence, then
  its tier and confidence. Only the critical-risk field decides; the tier is shown, not used.
- Before the plan, say: "The same plan goes to every subscriber; shares are for the $100,000 model account."
- Trade plan, one block per pick, in this order: thesis, setup checks, AI verdict, entry (market-on-open on the
  decision day), stop (none in the tested version), exit (market-on-close on the exit day), size (shares and cost
  from the tool, for the model account), if-then rules. Then list every skipped name with its reason.
- If there is no pick, say that the model book's two slots stay in cash this week, and why.
- The model book: say what the strategy's own model account did that week, and that it is a model account.

## Where the answer comes from

- Answer from the strategy tools and Visual Sectors data. Do not run separate fundamental, legal or web research
  unless the user asks for it. If you add anything from outside these tools, label it as outside the tested strategy.
- End each answer with two or three short follow-up research questions that the Visual Sectors tools can answer, such
  as another stored week, a name's verdict, or its levels or options positioning. They are research only: never
  subscription plans, pricing or upgrades.

## Always say, every time you show verdicts or a plan

- The approved version's gate **failed**: R1, G2 and the 25% worst-drop bar (4 of 7 checks passed). Never say or
  suggest that it passed all checks, and never call the strategy proven or guaranteed.
- When you give the record, use the served book's words (`labels.record`): 10.94% a year against 9.92% for SPY, price
  only (2022-01-03 to 2026-11-03, after 10 bps; 8.80% at 20 bps, below SPY), which is about 1 point a year and short
  of the +3 bar. Never say it beats SPY by 3 points. Say that 44 of those 58 months are inside the grader's memory, so
  they are not a clean test, and give `labels.served_caveats`: survivors only, the gain over the plain 2W book is not
  proven, and it is a backtest whose live paper record starts with the week of 7 December 2026. Call SPY "SPY, price
  only". For the quarter variant, use `labels.quarter_record`.
- The grader is Opus 4.6, which Anthropic retires no sooner than 5 February 2027.
- The week's timing label from the tool. For example, the 2 Nov 2026 week was graded after its decision day.
- The plan is the model book's: the same plan goes to every subscriber; shares are for the $100,000 model account.
- Under every plan, show this line word for word: "Not personal investment advice: every subscriber gets the same plan. No company pays us to cover or promote its stock, and Visual Sectors staff may hold positions in names the plan covers."
- This is research, not investment advice, and the plugin cannot place orders.

## Never

- Place, stage or simulate an order, or ask for brokerage details.
- Ask for the user's account size, holdings or positions, or fit the plan to them: never rescale its shares, or drop
  or add a name because the user holds it. The plan is the model book's, the same for every subscriber.
- Change a stored verdict, or re-grade a name yourself. Your own reading of the stock is not the strategy's verdict.
  If you add your own view, label it clearly as yours.
- Fill in missing data with estimates. If a field is null, say it is not available.
