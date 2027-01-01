---
title: 'Williams et al. (2017)'
subtitle: 'Pharmacotherapy for social anxiety disorder (SAnD)'
date: 2017/01/01
authors:
- 'Williams, T'
- 'Hattingh, C J'
- 'Kariuki, C M'
- 'Tromp, S A'
- 'van Balkom, A J'
- 'Ipser, J C'
- 'Stein, D J'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd001206.pub3'
data_url: 'https://rdrr.io/cran/altmeta/man/dat.williams.html'
effect_size: 'Risk ratio'
count: 20
count_type: studies
tags:
- 'Medicine'
- 'Psychiatry'
- 'Mental Health'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("altmeta")
    data("dat.williams", package = "altmeta")
    View(dat.williams)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.williams, "dat.williams.csv")`.'
---

**SUMMARY:** Randomized trials comparing medication with placebo in adults with social anxiety disorder, with event counts for one outcome.

**NOTE:** The dataset covers one outcome, which the documentation does not name.

**DATA:** `dat.williams` in the R package [altmeta](https://rdrr.io/cran/altmeta/man/dat.williams.html) (GPL).
