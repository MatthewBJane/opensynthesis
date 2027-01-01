---
title: 'Haentjens et al. (2010)'
subtitle: 'Meta-analysis: Excess mortality after hip fracture among older women and men'
date: 2010/01/01
authors:
- 'Haentjens, P'
- 'Magaziner, J'
- 'Colón-Emeric, C S'
- 'Vanderschueren, D'
- 'Milisen, K'
- 'Velkeniers, B'
- 'Boonen, S'
journal: 'Annals of Internal Medicine'
paper_url: 'https://doi.org/10.7326/0003-4819-152-6-201003160-00008'
data_url: 'https://rdrr.io/cran/altmeta/man/dat.hipfrac.html'
effect_size: 'Hazard ratio'
count: 17
count_type: studies
tags:
- 'Medicine'
- 'Geriatrics'
- 'Epidemiology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("altmeta")
    data("dat.hipfrac", package = "altmeta")
    View(dat.hipfrac)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.hipfrac, "dat.hipfrac.csv")`.'
---

**SUMMARY:** Prospective cohort studies comparing mortality in older men with hip fracture against age- and sex-matched controls.

**NOTE:** The dataset covers men only.

**DATA:** `dat.hipfrac` in the R package [altmeta](https://rdrr.io/cran/altmeta/man/dat.hipfrac.html) (GPL).
