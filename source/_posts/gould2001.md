---
title: 'Gould et al. (2001)'
subtitle: 'Accuracy of positron emission tomography for diagnosis of pulmonary nodules and mass lesions: A meta-analysis'
date: 2001/01/01
authors:
- 'Gould, M K'
- 'Maclean, C C'
- 'Kuschner, W G'
- 'Rydzak, C E'
- 'Owens, D K'
journal: 'JAMA'
paper_url: 'https://doi.org/10.1001/jama.285.7.914'
data_url: 'https://rdrr.io/cran/bamdit/man/gould.html'
effect_size: 'Sensitivity and specificity'
count: 31
count_type: studies
tags:
- 'Medicine'
- 'Diagnostic Accuracy'
- 'Oncology'
- 'Pulmonology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("bamdit")
    data("gould", package = "bamdit")
    View(gould)
  after:
  - 'To save it as a spreadsheet, run `write.csv(gould, "gould.csv")`.'
---

**SUMMARY:** Diagnostic studies of FDG-PET for detecting cancer in pulmonary nodules and masses.

**NOTE:** The dataset has 31 rows; the paper included 40 studies.

**DATA:** `gould` in the R package [bamdit](https://rdrr.io/cran/bamdit/man/gould.html) (GPL).
