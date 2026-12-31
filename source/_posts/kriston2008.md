---
title: 'Kriston et al. (2008)'
subtitle: 'Meta-analysis: Are 3 questions enough to detect unhealthy alcohol use?'
date: 2008/01/01
authors:
- 'Kriston, L'
- 'Hölzel, L'
- 'Weiser, A K'
- 'Berner, M M'
- 'Härter, M'
journal: 'Annals of Internal Medicine'
paper_url: 'https://doi.org/10.7326/0003-4819-149-12-200812160-00007'
data_url: 'https://rdrr.io/cran/mada/man/mada-data.html'
effect_size: 'Sensitivity and specificity'
count: 14
count_type: studies
tags:
- 'Medicine'
- 'Diagnostic Accuracy'
- 'Primary Care'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("mada")
    data("AuditC", package = "mada")
    View(AuditC)
  after:
  - 'To save it as a spreadsheet, run `write.csv(AuditC, "AuditC.csv")`.'
---

**SUMMARY:** Diagnostic accuracy studies of the three-item AUDIT-C questionnaire for detecting unhealthy alcohol use in adults.

**NOTE:** The `AuditC` data hold AUDIT-C results only, without study names.

**DATA:** `AuditC` in the R package [mada](https://rdrr.io/cran/mada/man/mada-data.html) (GPL).
