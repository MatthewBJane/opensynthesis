---
title: 'GASTRIC (Global Advanced/Adjuvant Stomach Tumor Research International Collaboration) Group et al. (2013)'
subtitle: 'Role of chemotherapy for advanced/recurrent gastric cancer: An individual-patient-data meta-analysis'
date: 2013/01/01
authors:
- 'GASTRIC (Global Advanced/Adjuvant Stomach Tumor Research International Collaboration) Group'
- 'Oba, K'
- 'Paoletti, X'
- 'Bang, Y J'
- 'Bleiberg, H'
- 'Burzykowski, T'
- 'Fuse, N'
- 'Michiels, S'
- 'Morita, S'
- 'Ohashi, Y'
- 'Pignon, J P'
- 'Rougier, P'
- 'Sakamoto, J'
- 'Sargent, D'
- 'Sasako, M'
- 'Shitara, K'
- 'Tsuburaya, A'
- 'Van Cutsem, E'
- 'Buyse, M'
journal: 'European Journal of Cancer'
paper_url: 'https://doi.org/10.1016/j.ejca.2012.12.016'
data_url: 'https://rdrr.io/cran/surrosurv/man/gastadv.html'
effect_size: 'Hazard ratio'
count: 20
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
    data("gastadv", package = "surrosurv")
    View(gastadv)
  after:
  - 'To save it as a spreadsheet, run `write.csv(gastadv, "gastadv.csv")`.'
---

**SUMMARY:** Randomized trials of chemotherapy for advanced or recurrent gastric cancer, measuring overall and progression-free survival.

**NOTE:** Individual patient data for 4069 patients from 20 of the 22 trials; research use only, under GASTRIC Group conditions that include sharing results with the group before publication.

**DATA:** `gastadv` in the R package [surrosurv](https://rdrr.io/cran/surrosurv/man/gastadv.html) (GPL).
