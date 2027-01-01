---
title: 'Scheidler et al. (1997)'
subtitle: 'Radiological evaluation of lymph node metastases in patients with cervical cancer: A meta-analysis'
date: 1997/01/01
authors:
- 'Scheidler, J'
- 'Hricak, H'
- 'Yu, K K'
- 'Subak, L'
- 'Segal, M R'
journal: 'JAMA'
paper_url: 'https://doi.org/10.1001/jama.1997.03550130070040'
data_url: 'https://rdrr.io/cran/metamisc/man/Scheidler.html'
effect_size: 'Sensitivity and specificity'
count: 44
count_type: studies
tags:
- 'Medicine'
- 'Diagnostic Accuracy'
- 'Oncology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metamisc")
    data("Scheidler", package = "metamisc")
    View(Scheidler)
  after:
  - 'To save it as a spreadsheet, run `write.csv(Scheidler, "Scheidler.csv")`.'
---

**SUMMARY:** Studies of how accurately lymphangiography, computed tomography and magnetic resonance imaging detect lymph node metastasis in women with cervical cancer.

**NOTE:** The data are counts of true and false positives and negatives. The count adds up the studies of each imaging test.

**DATA:** `Scheidler` in the R package [metamisc](https://rdrr.io/cran/metamisc/man/Scheidler.html) (GPL).
