---
title: 'Anderson et al. (2010)'
subtitle: 'Violent video game effects on aggression, empathy, and prosocial behavior in Eastern and Western countries: A meta-analytic review'
date: 2010/01/01
authors:
- 'Anderson, C A'
- 'Shibuya, A'
- 'Ihori, N'
- 'Swing, E L'
- 'Bushman, B J'
- 'Sakamoto, A'
- 'Rothstein, H R'
- 'Saleem, M'
journal: 'Psychological Bulletin'
paper_url: 'https://doi.org/10.1037/a0018251'
data_url: 'https://rdrr.io/cran/RoBMA/man/Anderson2010.html'
effect_size: 'Correlation'
count: 23
count_type: studies
tags:
- 'Psychology'
- 'Behavior'
- 'Experimental'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("RoBMA")
    data("Anderson2010", package = "RoBMA")
    View(Anderson2010)
  after:
  - 'To save it as a spreadsheet, run `write.csv(Anderson2010, "Anderson2010.csv")`.'
---

**SUMMARY:** Experiments testing the effect of violent video games on aggressive behavior.

**NOTE:** The dataset covers only the 23 experiments on aggressive behavior that met best practice criteria; the review also covers other outcomes and designs.

**DATA:** `Anderson2010` in the R package [RoBMA](https://rdrr.io/cran/RoBMA/man/Anderson2010.html) (GPL).
