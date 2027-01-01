---
title: 'Schuetz et al. (2010)'
subtitle: 'Meta-analysis: Noninvasive coronary angiography using computed tomography versus magnetic resonance imaging'
date: 2010/01/01
authors:
- 'Schuetz, G M'
- 'Zacharopoulou, N M'
- 'Schlattmann, P'
- 'Dewey, M'
journal: 'Annals of Internal Medicine'
paper_url: 'https://doi.org/10.7326/0003-4819-152-3-201002020-00008'
data_url: 'https://rdrr.io/cran/CAMAN/man/CT.html'
effect_size: 'Sensitivity and specificity'
count: 89
count_type: studies
tags:
- 'Medicine'
- 'Diagnostic Accuracy'
- 'Cardiology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    url <- "https://cran.r-project.org/src/contrib/Archive/CAMAN/CAMAN_0.78.tar.gz"
    download.file(url, "CAMAN.tar.gz", mode = "wb")
    untar("CAMAN.tar.gz")
    load("CAMAN/data/CT.RData")
    View(CT)
  after:
  - 'CRAN no longer offers `CAMAN`, so this takes the data from its archive.'
  - 'To save it as a spreadsheet, run `write.csv(CT, "CT.csv")`.'
---

**SUMMARY:** Studies comparing CT coronary angiography with conventional angiography for detecting coronary artery disease.

**NOTE:** The file has 91 rows from 89 CT studies; the paper's 20 MRI studies are not included.

**DATA:** `CT` in the R package [CAMAN](https://rdrr.io/cran/CAMAN/man/CT.html) (GPL).
