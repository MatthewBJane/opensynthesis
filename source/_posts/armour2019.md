---
title: 'Armour et al. (2019)'
subtitle: 'Acupuncture for depression: A systematic review and meta-analysis'
date: 2019/01/01
authors:
- 'Armour, M'
- 'Smith, C'
- 'Wang, L'
- 'Naidoo, D'
- 'Yang, G'
- 'MacPherson, H'
- 'Lee, M'
- 'Hay, P'
journal: 'Journal of Clinical Medicine'
paper_url: 'https://doi.org/10.3390/jcm8081140'
data_url: 'https://rdrr.io/cran/jarbes/man/acupuncture.html'
effect_size: 'Standardized mean difference'
count: 29
count_type: studies
tags:
- 'Medicine'
- 'Depression'
- 'Alternative Medicine'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("jarbes")
    data("acupuncture", package = "jarbes")
    View(acupuncture)
  after:
  - 'To save it as a spreadsheet, run `write.csv(acupuncture, "acupuncture.csv")`.'
---

**SUMMARY:** Clinical trials of acupuncture for major depressive disorder compared with usual care, sham or medication, with severity of depression.

**NOTE:** The file has 32 rows because three trials have two comparisons each.

**DATA:** `acupuncture` in the R package [jarbes](https://rdrr.io/cran/jarbes/man/acupuncture.html) (GPL).
