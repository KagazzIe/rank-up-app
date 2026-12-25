# Rank Up

A gym tracker for seven lifts, with percentile ranks, XP, streaks and gym-day alerts. It is one static page, served by GitHub Pages.

This repo holds no workout data and no tokens. The app keeps your workouts in a separate private repo, and the access token stays in the phone's browser.

## Percentile data

Rank Up uses its own curve for each lift, for men. It holds two numbers per lift: the middle (50th percentile) 10-rep weight at 160 lb body weight, and the spread. No source's table is copied here.

- **Middle:** the average, on a log scale, of the middle value from every source that came within 25% of the group on average.
- **Spread:** from sources that publish measured percentiles.
- **Body weight:** the middle moves with body weight the way squat (legs) and bench press (upper body) do.
- **Reps:** weights are converted between rep counts with the Epley formula.

| Lift | Middle, 10 reps (lb) | Spread | Sources for the middle |
| --- | --- | --- | --- |
| Leg press | 301 | 0.347 | Gravitus, JSSM 2012, PMC4932059, fit20, Wong 2010, StrengthScore, Levinger 2009 |
| Leg extension | 154.8 | 0.407 | Gravitus, JSSM 2012, PMC4932059, PMC9219326, StrengthScore |
| Leg curl | 151.5 | 0.355 | Gravitus, JSSM 2012, Frontiers 2021, PMC9219326, StrengthScore |
| Chest press | 116.7 | 0.371 | Gravitus, PMC4932059, PMC9219326, Sports 2026, fit20, LiftCodex, StrengthScore |
| Lat pulldown | 134.8 | 0.224 | Gravitus, IUSCA college men, JSSM 2012, Frontiers 2021, PMC9219326, Sports 2026, fit20, Fitbod, Liftoff, StrengthScore |
| Shoulder press, one dumbbell | 42.5 | 0.346 | Gravitus, Fitbod, Liftoff, StrengthScore |
| Triceps pushdown | 81.1 | 0.503 | Gravitus, JSSM 2012, Life Fitness study, PMC4932059, Fitbod, Arvo, Liftoff, StrengthScore |

The spread comes from Gravitus alone, except lat pulldown, which also uses the IUSCA college men.

**Credits**

- [Gravitus strength standards](https://gravitus.com/strength-standards/), accessed 24 December 2026, Creative Commons Attribution
- [FitnessVolt](https://fitnessvolt.com/strength-standards/strength-data/), Symmetric Strength data, CC BY 4.0 (body weight adjustment)
- [IUSCA Journal](https://journal.iusca.org/index.php/Journal/article/view/40), college men aged 18 to 25, CC BY 4.0
- [Liftoff](https://liftoffrank.com/research/strength-standards), published medians for men aged 19 to 29
- [Fitbod sample, arXiv 2603.17495](https://arxiv.org/abs/2603.17495)
- [JSSM 2012, 11:221](https://www.jssm.org/volume11/iss2/cap/jssm-11-221.pdf), [Frontiers 2021, 797604](https://www.frontiersin.org/journals/sports-and-active-living/articles/10.3389/fspor.2021.797604/full) (CC BY 4.0), [Sports 2026, 14:169](https://www.mdpi.com/2075-4663/14/5/169) (CC BY 4.0)
- [PMC4932059](https://pmc.ncbi.nlm.nih.gov/articles/PMC4932059/), [PMC9219326](https://pmc.ncbi.nlm.nih.gov/articles/PMC9219326/), [fit20, Steele et al.](https://osf.io/jn6ay/), Wong 2010, Levinger 2009, [Life Fitness triceps study](https://www.researchgate.net/publication/308749889)
- [StrengthScore](https://calc.strengthscore.app/), [LiftCodex](https://liftcodex.com/strength-standards) (CC BY-NC 4.0), [Arvo](https://arvo.guru/exercises/tricep-pushdown)

**Limits.** Most of these people log their lifts, so they are probably stronger than the average gym member. Some lab groups are small, and most sources mix body weights. Machines differ between brands. Leg curl and shoulder press have the least agreement.
