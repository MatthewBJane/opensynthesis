---
title: 'Ducharme et al. (2010)'
subtitle: 'Addition of long-acting beta2-agonists to inhaled corticosteroids versus same dose inhaled corticosteroids for chronic asthma in adults and children'
date: 2010/01/01
authors:
- 'Ducharme, F M'
- 'Ni Chroinin, M'
- 'Greenstone, I'
- 'Lasserson, T J'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd005535.pub2'
data_url: 'https://rdrr.io/cran/altmeta/man/dat.ducharme.html'
effect_size: 'Odds ratio'
count: 33
count_type: studies
tags:
- 'Medicine'
- 'Pulmonology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("altmeta")
    data("dat.ducharme", package = "altmeta")
    View(dat.ducharme)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.ducharme, "dat.ducharme.csv")`.'
---

**SUMMARY:** Randomized trials adding long-acting beta2-agonists or placebo to inhaled corticosteroids for chronic asthma, with event counts per group.

**NOTE:** The dataset covers one binary outcome, not named in the documentation, and has only counts. The review reports risk ratios.

**DATA:** `dat.ducharme` in the R package [altmeta](https://rdrr.io/cran/altmeta/man/dat.ducharme.html) (GPL).
