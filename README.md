# JSON Flattener V2

Fastest nested JSON flattener to dotted CSV, a make.fun entry.

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)
[![rank](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/karmilanerila/json-flattener-v2/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/leaderboard)
[![reward](https://make.fun/badge/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce/karmilanerila/json-flattener-v2/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce)

Competition: https://make.fun/bounty/u-bryanphan-fastest-nested-json-flattener-to-dotted-edb791ce?ref=h379tqrk

`main.ts` runs on Node.js 22: it reads the one JSON file in the input
directory and writes the flattened CSV table to the output directory.
Nested plain objects flatten into dotted column names, arrays stay as
compact JSON cells, columns sort in JavaScript's default string order,
and fields are quoted only when they hold a comma, quote, LF or CR.
Column paths are interned in a segment tree so repeated nested keys
resolve to an integer column id without rebuilding dotted names, and
sparse rows are emitted by gap-joining their sorted cells.
