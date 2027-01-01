---
title: 'Oswald et al. (2013)'
subtitle: 'Predicting ethnic and racial discrimination: A meta-analysis of IAT criterion studies'
date: 2013/01/01
authors:
- 'Oswald, F L'
- 'Mitchell, G'
- 'Blanton, H'
- 'Jaccard, J'
- 'Tetlock, P E'
journal: 'Journal of Personality and Social Psychology'
paper_url: 'https://doi.org/10.1037/a0032734'
data_url: 'https://rdrr.io/cran/robumeta/man/oswald2013.html'
effect_size: 'Correlation'
count: 46
count_type: studies
tags:
- 'Psychology'
- 'Prejudice'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("robumeta")
    data("oswald2013", package = "robumeta")
    View(oswald2013)
  after:
  - 'To save it as a spreadsheet, run `write.csv(oswald2013, "oswald2013.csv")`.'
---

**SUMMARY:** Studies relating Implicit Association Test scores to measures of racial and ethnic discrimination.

**DATA:** `oswald2013` in the R package [robumeta](https://rdrr.io/cran/robumeta/man/oswald2013.html) (GPL).
