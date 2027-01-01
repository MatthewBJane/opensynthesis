---
title: 'Hughes et al. (2007)'
subtitle: 'Ovulation suppression for endometriosis for women with subfertility'
date: 2007/01/01
authors:
- 'Hughes, E'
- 'Brown, J'
- 'Collins, J J'
- 'Farquhar, C'
- 'Fedorkow, D M'
- 'Vanderkerchove, P'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd000155.pub2'
data_url: 'https://rdrr.io/cran/altmeta/man/dat.hughes.html'
effect_size: 'Odds ratio'
count: 11
count_type: studies
tags:
- 'Medicine'
- 'Obstetrics'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("altmeta")
    data("dat.hughes", package = "altmeta")
    View(dat.hughes)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.hughes, "dat.hughes.csv")`.'
---

**SUMMARY:** Randomized trials of ovulation suppression drugs in subfertile women with endometriosis, measuring pregnancy.

**NOTE:** The dataset has 11 of the review's 24 trials, with only log odds ratios and variances and no study names.

**DATA:** `dat.hughes` in the R package [altmeta](https://rdrr.io/cran/altmeta/man/dat.hughes.html) (GPL).
