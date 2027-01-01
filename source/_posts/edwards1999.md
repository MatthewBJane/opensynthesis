---
title: 'Edwards et al. (1999)'
subtitle: 'Single dose oral aspirin for acute pain'
date: 1999/01/01
authors:
- 'Edwards, J'
- 'Oldman, A'
- 'Smith, L A'
- 'Collins, S L'
- 'Carroll, D'
- 'Wiffen, P J'
- 'McQuay, H J'
- 'Moore, R A'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd002067'
data_url: 'https://rdrr.io/cran/MetaAnalyser/man/aspirin.html'
effect_size: 'Odds ratio'
count: 63
count_type: studies
tags:
- 'Medicine'
- 'Pain'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("MetaAnalyser")
    data("aspirin", package = "MetaAnalyser")
    View(aspirin)
  after:
  - 'To save it as a spreadsheet, run `write.csv(aspirin, "aspirin.csv")`.'
---

**SUMMARY:** Randomized trials comparing a single oral dose of aspirin with placebo for acute pain, recording at least 50% pain relief.

**NOTE:** The dataset holds 63 of the review's 72 trials, as log odds ratios; the review reports relative benefit. An updated review was published in 2012.

**DATA:** `aspirin` in the R package [MetaAnalyser](https://rdrr.io/cran/MetaAnalyser/man/aspirin.html) (GPL).
