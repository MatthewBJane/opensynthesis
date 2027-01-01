---
title: 'Mehta et al. (2022)'
subtitle: 'Outcomes of over 40,000 eyes treated for diabetic macula edema in routine clinical practice: A systematic review and meta-analysis'
date: 2022/01/01
authors:
- 'Mehta, H'
- 'Nguyen, V'
- 'Barthelmes, D'
- 'Pershing, S'
- 'Chi, G C'
- 'Dopart, P'
- 'Gillies, M C'
journal: 'Advances in Therapy'
paper_url: 'https://doi.org/10.1007/s12325-022-02326-8'
data_url: 'https://rdrr.io/cran/jarbes/man/macula_rwe.html'
effect_size: 'Mean change'
count: 55
count_type: studies
tags:
- 'Medicine'
- 'Diabetes'
- 'Observational'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("jarbes")
    data("macula_rwe", package = "jarbes")
    View(macula_rwe)
  after:
  - 'To save it as a spreadsheet, run `write.csv(macula_rwe, "macula_rwe.csv")`.'
---

**SUMMARY:** Observational studies of routine treatment for diabetic macular edema, measuring mean change in visual acuity 12 months after starting treatment.

**NOTE:** Effects are changes from baseline within a group. The file has 82 rows, one per patient group, from 55 of the paper's 138 studies (the package page says 83 studies).

**DATA:** `macula_rwe` in the R package [jarbes](https://rdrr.io/cran/jarbes/man/macula_rwe.html) (GPL).
