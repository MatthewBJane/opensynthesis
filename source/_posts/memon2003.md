---
title: 'Memon et al. (2003)'
subtitle: 'Meta-analysis of randomized clinical trials comparing open and laparoscopic inguinal hernia repair'
date: 2003/01/01
authors:
- 'Memon, M A'
- 'Cooper, N J'
- 'Memon, B'
- 'Memon, M I'
- 'Abrams, K R'
journal: 'British Journal of Surgery'
paper_url: 'https://doi.org/10.1002/bjs.4301'
data_url: 'https://rdrr.io/cran/bayesmeta/man/SidikJonkman2007.html'
effect_size: 'Odds ratio'
count: 29
count_type: studies
tags:
- 'Medicine'
- 'Surgery'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("bayesmeta")
    data("SidikJonkman2007", package = "bayesmeta")
    View(SidikJonkman2007)
  after:
  - 'To save it as a spreadsheet, run `write.csv(SidikJonkman2007, "SidikJonkman2007.csv")`.'
---

**SUMMARY:** Randomized trials comparing laparoscopic with open inguinal hernia repair, with counts of postoperative complications.

**NOTE:** The dataset covers postoperative complications only; the paper also pooled weighted mean differences for time outcomes.

**DATA:** `SidikJonkman2007` in the R package [bayesmeta](https://rdrr.io/cran/bayesmeta/man/SidikJonkman2007.html) (GPL).
