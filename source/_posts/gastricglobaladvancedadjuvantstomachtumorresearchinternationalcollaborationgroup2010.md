---
title: 'GASTRIC (Global Advanced/Adjuvant Stomach Tumor Research International Collaboration) Group et al. (2010)'
subtitle: 'Benefit of adjuvant chemotherapy for resectable gastric cancer: A meta-analysis'
date: 2010/01/01
authors:
- 'GASTRIC (Global Advanced/Adjuvant Stomach Tumor Research International Collaboration) Group'
- 'Paoletti, X'
- 'Oba, K'
- 'Burzykowski, T'
- 'Michiels, S'
- 'Ohashi, Y'
- 'Pignon, J P'
- 'Rougier, P'
- 'Sakamoto, J'
- 'Sargent, D'
- 'Sasako, M'
- 'Van Cutsem, E'
- 'Buyse, M'
journal: 'JAMA'
paper_url: 'https://doi.org/10.1001/jama.2010.534'
data_url: 'https://rdrr.io/cran/surrosurv/man/gastadj.html'
effect_size: 'Hazard ratio'
count: 14
count_type: studies
tags:
- 'Medicine'
- 'Oncology'
- 'Individual Participant Data'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("surrosurv")
    data("gastadj", package = "surrosurv")
    View(gastadj)
  after:
  - 'To save it as a spreadsheet, run `write.csv(gastadj, "gastadj.csv")`.'
---

**SUMMARY:** Randomized trials of adjuvant chemotherapy versus surgery alone for resectable gastric cancer, measuring overall and disease-free survival.

**NOTE:** Individual patient data for 3288 patients from 14 of the 17 trials; research use only, under GASTRIC Group conditions that include sharing results with the group before publication.

**DATA:** `gastadj` in the R package [surrosurv](https://rdrr.io/cran/surrosurv/man/gastadj.html) (GPL).
