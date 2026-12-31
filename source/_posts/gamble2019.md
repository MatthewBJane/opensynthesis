---
title: 'Gamble et al. (2019)'
subtitle: 'Specificity of future thinking in depression: A meta-analysis'
date: 2019/01/01
authors:
- 'Gamble, B'
- 'Moreau, D'
- 'Tippett, L J'
- 'Addis, D R'
journal: 'Perspectives on Psychological Science'
paper_url: 'https://doi.org/10.1177/1745691619851784'
data_url: 'https://rdrr.io/cran/psymetadata/man/gamble2019.html'
effect_size: 'Correlation'
count: 46
count_type: studies
tags:
- 'Psychology'
- 'Depression'
- 'Memory'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("psymetadata")
    data("gamble2019", package = "psymetadata")
    View(gamble2019)
  after:
  - 'To save it as a spreadsheet, run `write.csv(gamble2019, "gamble2019.csv")`.'
---

**SUMMARY:** Studies relating depression to how specific people's imagined future events are, measured as correlations.

**NOTE:** The original files are also on OSF: https://osf.io/5wjb2/.

**DATA:** `gamble2019` in the R package [psymetadata](https://rdrr.io/cran/psymetadata/man/gamble2019.html) (GPL).
