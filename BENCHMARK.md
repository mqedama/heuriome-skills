# Discovery regression checks

Collection 0.4.0 passes 34/34 discovery-v1 checks (17 per language). These are previously seen examples. This score does not estimate accuracy on independent requests. Run `npm run benchmark` to reproduce the checks. Search suggestions are separate from matching a specific goal.

## Historical collection 0.1.0 · discovery-v1

Run `npm run benchmark` on Node 22. Each row of [cases.json](cases.json) contains an expected ID suffix or status, an Arabic request and an English request. The benchmark checks exact first choice or expected status. Each language has 17 requests.

| Language | Correct skill | No match expected | Clarification expected | Overall |
|---|---|---|---|---|
| Arabic | 9/12 | 4/4 | 1/1 | 14/17 |
| English | 10/12 | 4/4 | 1/1 | 15/17 |

Local run on 16 December 2026. The original matcher scored 27/34. Both mixed interview and code review requests incorrectly selected the interview skill. Asking for the goal when multiple candidates qualify brought this to 29/34 on the same development set.

Five in-scope requests returned no match. Review Arabic rows 3, 9 and 12 and English rows 6 and 12 (one-based). At the time only those known misses were tolerated. The current regression check fails on any miss.

No user traffic, hosted agent or language model was tested. These paired examples were used during development. Use a fresh, independently labeled set before estimating performance on new requests. Timing is diagnostic and varies by machine.
