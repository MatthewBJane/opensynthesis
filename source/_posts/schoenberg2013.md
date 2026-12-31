---
title: 'Schoenberg et al. (2013)'
subtitle: 'Laparoscopic Heller myotomy versus endoscopic balloon dilatation for the treatment of achalasia: A network meta-analysis'
date: 2013/01/01
authors:
- 'Schoenberg, M B'
- 'Marx, S'
- 'Kersten, J F'
- 'Rösch, T'
- 'Belle, S'
- 'Kähler, G'
- 'Vassiliou, M C'
- 'Lüth, S'
- 'von Renteln, D'
journal: 'Annals of Surgery'
paper_url: 'https://doi.org/10.1097/sla.0000000000000212'
data_url: 'https://rdrr.io/cran/NMAoutlier/man/Schoenberg2013.html'
effect_size: 'Odds ratio'
count: 16
count_type: studies
tags:
- 'Medicine'
- 'Gastroenterology'
- 'Surgery'
- 'Network Meta-Analysis'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("NMAoutlier")
    data("Schoenberg2013", package = "NMAoutlier")
    View(Schoenberg2013)
  after:
  - 'To save it as a spreadsheet, run `write.csv(Schoenberg2013, "Schoenberg2013.csv")`.'
---

**SUMMARY:** Prospective studies of treatments for achalasia, including laparoscopic Heller myotomy and endoscopic balloon dilation, measuring treatment success at 12 months.

**NOTE:** The dataset covers the 12-month outcome only; its number of studies is not documented.

**DATA:** `Schoenberg2013` in the R package [NMAoutlier](https://rdrr.io/cran/NMAoutlier/man/Schoenberg2013.html) (GPL).
