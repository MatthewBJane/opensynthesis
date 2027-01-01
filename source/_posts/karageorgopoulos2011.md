---
title: 'Karageorgopoulos et al. (2011)'
subtitle: 'β-D-glucan assay for the diagnosis of invasive fungal infections: A meta-analysis'
date: 2011/01/01
authors:
- 'Karageorgopoulos, D E'
- 'Vouloumanou, E K'
- 'Ntziora, F'
- 'Michalopoulos, A'
- 'Rafailidis, P I'
- 'Falagas, M E'
journal: 'Clinical Infectious Diseases'
paper_url: 'https://doi.org/10.1093/cid/ciq206'
data_url: 'https://rdrr.io/cran/CopulaREMADA/man/betaDG.html'
effect_size: 'Sensitivity and specificity'
count: 8
count_type: studies
tags:
- 'Medicine'
- 'Diagnostic Accuracy'
- 'Infectious Disease'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("CopulaREMADA")
    data("betaDG", package = "CopulaREMADA")
    View(betaDG)
  after:
  - 'To save it as a spreadsheet, run `write.csv(betaDG, "betaDG.csv")`.'
---

**SUMMARY:** Cohort studies of how accurately β-D-glucan in serum or plasma identifies invasive fungal infections.

**NOTE:** The dataset holds only the 8 cohort studies, without study names.

**DATA:** `betaDG` in the R package [CopulaREMADA](https://rdrr.io/cran/CopulaREMADA/man/betaDG.html) (GPL).
