---
title: 'Fibrinogen Studies Collaboration (2005)'
subtitle: 'Plasma fibrinogen level and the risk of major cardiovascular diseases and nonvascular mortality: An individual participant meta-analysis'
date: 2005/01/01
authors:
- 'Fibrinogen Studies Collaboration'
journal: 'JAMA'
paper_url: 'https://doi.org/10.1001/jama.294.14.1799'
data_url: 'https://rdrr.io/cran/mixmeta/man/fibrinogen.html'
effect_size: 'Hazard ratio'
count: 31
count_type: studies
tags:
- 'Medicine'
- 'Cardiology'
- 'Epidemiology'
- 'Individual Participant Data'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("mixmeta")
    data("fibrinogen", package = "mixmeta")
    View(fibrinogen)
  after:
  - 'To save it as a spreadsheet, run `write.csv(fibrinogen, "fibrinogen.csv")`.'
---

**SUMMARY:** Prospective cohort studies of blood fibrinogen level and later coronary heart disease.

**NOTE:** Cohort-level log hazard ratios for coronary heart disease only (four fibrinogen categories versus baseline), not participant data. A correction to the paper was published in 2005.

**DATA:** `fibrinogen` in the R package [mixmeta](https://rdrr.io/cran/mixmeta/man/fibrinogen.html) (GPL).
