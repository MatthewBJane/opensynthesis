---
title: 'Veenstra et al. (1999)'
subtitle: 'Efficacy of antiseptic-impregnated central venous catheters in preventing catheter-related bloodstream infection: A meta-analysis'
date: 1999/01/01
authors:
- 'Veenstra, D L'
- 'Saint, S'
- 'Saha, S'
- 'Lumley, T'
- 'Sullivan, S D'
journal: 'JAMA'
paper_url: 'https://doi.org/10.1001/jama.281.3.261'
data_url: 'https://rdrr.io/cran/rmeta/man/catheter.html'
effect_size: 'Odds ratio'
count: 15
count_type: studies
tags:
- 'Medicine'
- 'Infectious Disease'
- 'Intensive Care'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("rmeta")
    data("catheter", package = "rmeta")
    View(catheter)
  after:
  - 'To save it as a spreadsheet, run `write.csv(catheter, "catheter.csv")`.'
---

**SUMMARY:** Randomized trials comparing antiseptic-impregnated with standard central venous catheters on catheter colonization and bloodstream infection.

**NOTE:** The dataset lists 15 trials (the documentation says 16); the paper pooled 12 for colonization and 11 for bloodstream infection.

**DATA:** `catheter` in the R package [rmeta](https://rdrr.io/cran/rmeta/man/catheter.html) (GPL).
