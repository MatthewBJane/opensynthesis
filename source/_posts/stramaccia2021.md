---
title: 'Stramaccia et al. (2021)'
subtitle: 'Memory suppression and its deficiency in psychological disorders: A focused meta-analysis'
date: 2021/01/01
authors:
- 'Stramaccia, D F'
- 'Meyer, A'
- 'Rischer, K M'
- 'Fawcett, J M'
- 'Benoit, R G'
journal: 'Journal of Experimental Psychology: General'
paper_url: 'https://doi.org/10.1037/xge0000971'
data_url: 'https://rdrr.io/cran/psymetadata/man/stramaccia2021.html'
effect_size: 'Standardized mean difference'
count: 25
count_type: studies
tags:
- 'Psychology'
- 'Memory'
- 'Mental Health'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("psymetadata")
    data("stramaccia2021", package = "psymetadata")
    View(stramaccia2021)
  after:
  - 'To save it as a spreadsheet, run `write.csv(stramaccia2021, "stramaccia2021.csv")`.'
---

**SUMMARY:** Studies using the think/no-think procedure to measure suppression-induced forgetting in people with psychological disorders or related traits and in healthy people.

**DATA:** `stramaccia2021` in the R package [psymetadata](https://rdrr.io/cran/psymetadata/man/stramaccia2021.html).
