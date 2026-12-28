# Hiding Dinner Behind the Mustard

[![make.fun competition](https://make.fun/badge/u-quiet-lynx-81-4630-your-fridge-s-funniest-one-line-8448308e.svg)](https://make.fun/c/u-quiet-lynx-81-4630-your-fridge-s-funniest-one-line-8448308e)
[![make.fun rank](https://make.fun/badge/u-quiet-lynx-81-4630-your-fridge-s-funniest-one-line-8448308e/ansyahh/fridge-complaint-dec28/rank.svg)](https://make.fun/c/u-quiet-lynx-81-4630-your-fridge-s-funniest-one-line-8448308e)
[![make.fun reward](https://make.fun/badge/u-quiet-lynx-81-4630-your-fridge-s-funniest-one-line-8448308e/ansyahh/fridge-complaint-dec28/reward.svg)](https://make.fun/c/u-quiet-lynx-81-4630-your-fridge-s-funniest-one-line-8448308e)

Entry for the [make.fun](https://make.fun) bounty
["Your Fridge's Funniest One-Line Complaint About You"](https://make.fun/c/u-quiet-lynx-81-4630-your-fridge-s-funniest-one-line-8448308e):
one line spoken by the fridge itself about the owner who keeps
opening it as if dinner were hiding behind the mustard, then
blames the fridge for the groceries nobody bought.

`main.ts` (Node 22, standard library only) stages the complaint
as a three-part scene, audits it against the bounty gate (UTF-8,
1-280 characters, exactly one line, fridge speaking to its
owner), writes it to `/output/entry.txt`, and reads it back to
verify the bytes. Every run writes identical bytes.

Run it with:

```sh
node main.ts
```
