---
title: 'Imdad et al. (2022)'
subtitle: 'Vitamin A supplementation for preventing morbidity and mortality in children from six months to five years of age'
date: 2022/01/01
authors:
- 'Imdad, A'
- 'Mayo-Wilson, E'
- 'Haykal, M R'
- 'Regan, A'
- 'Sidhu, J'
- 'Smith, A'
- 'Bhutta, Z A'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd008524.pub4'
data_url: 'https://rdrr.io/cran/baggr/man/vitamin_a.html'
effect_size: 'Risk ratio'
count: 18
count_type: studies
tags:
- 'Medicine'
- 'Children'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    url <- "https://cran.r-project.org/src/contrib/Archive/baggr/baggr_0.8.2.tar.gz"
    download.file(url, "baggr.tar.gz", mode = "wb")
    untar("baggr.tar.gz")
    load("baggr/data/vitamin_a.rda")
    View(vitamin_a)
  after:
  - 'CRAN no longer offers `baggr`, so this takes the data from its archive.'
  - 'To save it as a spreadsheet, run `write.csv(vitamin_a, "vitamin_a.csv")`.'
---

**SUMMARY:** Randomized trials of vitamin A supplements in children aged six months to five years, recording deaths from any cause.

**NOTE:** One trial with a zero standard error (Lin 2008) was left out of the dataset.

**DATA:** `vitamin_a` in the R package [baggr](https://rdrr.io/cran/baggr/man/vitamin_a.html) (GPL).
