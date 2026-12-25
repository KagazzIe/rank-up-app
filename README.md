# Rank Up

A gym tracker for seven lifts, with percentile ranks, XP, streaks and gym-day alerts. It is one static page, served by GitHub Pages.

This repo holds no workout data and no tokens. The app keeps your workouts in a separate private repo, and the access token stays in the phone's browser.

## Percentile data

Rank Up fits its own curves for men. It turns your set into an estimated one-rep max with the Epley formula, then finds its percentile for your body weight.

**The curves.** Two Box-Cox normal curves, for squat and bench press, with the median and spread changing with body weight. They were fitted to published percentiles for 393,285 squat and 404,257 bench press entries by gym lifters (the heaviest class was left out). Powered by [FitnessVolt](https://fitnessvolt.com/strength-standards/strength-data/), from Symmetric Strength data, CC BY 4.0. The fit is about 1 percentile point off on average, and also about 1 point off for weight classes left out of the fit.

**The links.** Each lift is a curve times a ratio. Where sources disagree, the ratio is their geometric mean.

| Lift | Ratio | Evidence |
| --- | --- | --- |
| Leg press | 1.487 x squat | Wong 2010 (45 degree press, converted to a level one); fit20 members (Steele et al.) and PMC4932059, through chest press |
| Leg extension | 0.581 x squat | Ebben 2008 equation |
| Leg curl | 0.399 x squat | Ebben 2010 equation; PMC3840620 and PMC9219326, through leg extension |
| Chest press | 0.781 x bench | PMC4932059 against untrained bench press (TOSSJ 10:81); fit20 members and PMC9219326, through lat pulldown |
| Lat pulldown | 0.816 x bench | Logged sets in arXiv 2603.17495 (Fitbod); about 1,100 college men (IUSCA Journal, CC BY 4.0) |
| Dumbbell shoulder press, both | 0.492 x bench | Logged sets in arXiv 2603.17495; Wong 2013 equation (PMC3761768) |
| Triceps pushdown | 0.384 x bench | Logged rope pushdowns in arXiv 2603.17495 |

**Limits.** These lifters chose to log their numbers, so they are probably stronger than the average gym member. Machines differ between brands. Leg press, leg curl and chest press links are the least certain.
