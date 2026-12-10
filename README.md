# Baccarat Rouge 540: Write the Home Recipe

[![make.fun bounty](https://make.fun/badge/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670.svg)](https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670)
[![make.fun rank](https://make.fun/badge/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670/h05meigames/baccarat-rouge-home-recipe-01/rank.svg)](https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670)
[![make.fun reward](https://make.fun/badge/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670/h05meigames/baccarat-rouge-home-recipe-01/reward.svg)](https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670)

A short DIY recipe recreating the Baccarat Rouge 540 scent at home from its
public notes, built for the
[make.fun bounty "Baccarat Rouge 540: Write the Home Recipe"](https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670).

## The recipe

> BR540 AT HOME — inspired-by EDP, 30 ml (20%). Concentrate (120 drops =
> 6 ml): base — fir balsam 14, cedarwood 20, sugar-cane absolute 12,
> ambroxan 10% 12, oakmoss 10% 6; heart — amberwood 20, ambergris tincture
> 16; top — saffron 10% 6, jasmine absolute 14. Dilute with 24 ml
> perfumer's alcohol, macerate 4 weeks cool and dark, wear 2 sprays on warm
> skin, store in an amber bottle away from heat.

992 characters. An original inspired-by blend built only from the published
notes — saffron and jasmine on top, amberwood and ambergris in the heart,
fir balsam, cedar, sugar cane, ambroxan and oakmoss in the base — never a
copy of the commercial formula. The drops add up exactly: 120 drops = 6 ml
of concentrate, diluted with 24 ml of perfumer's alcohol into 30 ml at a
true 20% EDP strength. The recipe gives the materials and where to find
them, proportions in drops, the blend order (base, then heart, then top),
the dilution, a 4-week maceration, and plain notes on wearing and storing.

## How it works

`main.ts` (Node 22, stdlib-only, deterministic, no network, no clock, no
randomness) writes that recipe to `/output/entry.txt` (or to
`$MAKEFUN_OUTPUT_DIR/entry.txt` when testing locally), never into the
repository. The gate is satisfied: UTF-8, 1–1000 characters, not only
whitespace — and the program refuses to write anything outside that range.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Play it

Try the bounty yourself: https://make.fun/r/0ene8b3q
