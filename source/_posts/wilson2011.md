---
title: 'Wilson et al. (2011)'
subtitle: 'Dropout prevention and intervention programs: Effects on school completion and dropout among school-aged children and youth'
date: 2011/01/01
authors:
- 'Wilson, S J'
- 'Tanner-Smith, E E'
- 'Lipsey, M W'
- 'Steinka-Fry, K'
- 'Morrison, J'
journal: 'Campbell Systematic Reviews'
paper_url: 'https://doi.org/10.4073/csr.2011.8'
data_url: 'https://rdrr.io/cran/clubSandwich/man/dropoutPrevention.html'
effect_size: 'Odds ratio'
count: 385
count_type: effect sizes
tags:
- 'Education'
- 'Intervention'
- 'Children'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("clubSandwich")
    data("dropoutPrevention", package = "clubSandwich")
    View(dropoutPrevention)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dropoutPrevention, "dropoutPrevention.csv")`.'
---

**SUMMARY:** Studies of school and community programs to prevent dropout, measuring school dropout, enrollment, and graduation among school-aged youth.

**NOTE:** Effect sizes are log odds ratios; missing values were imputed.

**DATA:** `dropoutPrevention` in the R package [clubSandwich](https://rdrr.io/cran/clubSandwich/man/dropoutPrevention.html) (GPL).
