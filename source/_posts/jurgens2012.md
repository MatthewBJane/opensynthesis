---
title: 'Jurgens et al. (2012)'
subtitle: 'Green tea for weight loss and weight maintenance in overweight or obese adults'
date: 2012/01/01
authors:
- 'Jurgens, T M'
- 'Whelan, A M'
- 'Killian, L'
- 'Doucette, S'
- 'Kirk, S'
- 'Foy, E'
journal: 'Cochrane Database of Systematic Reviews'
paper_url: 'https://doi.org/10.1002/14651858.cd008650.pub2'
data_url: 'https://rdrr.io/cran/SAMURAI/man/greentea.html'
effect_size: 'Mean difference'
count: 14
count_type: studies
tags:
- 'Medicine'
- 'Alternative Medicine'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    url <- "https://cran.r-project.org/src/contrib/Archive/SAMURAI/SAMURAI_1.2.1.tar.gz"
    download.file(url, "SAMURAI.tar.gz", mode = "wb")
    untar("SAMURAI.tar.gz")
    load("SAMURAI/data/greentea.rda")
    View(greentea)
  after:
  - 'CRAN no longer offers `SAMURAI`, so this takes the data from its archive.'
  - 'To save it as a spreadsheet, run `write.csv(greentea, "greentea.csv")`.'
---

**SUMMARY:** Randomized trials of green tea preparations in overweight or obese adults, measuring weight loss over at least 12 weeks.

**NOTE:** The dataset holds means, SDs and sample sizes per arm. The review pooled only the six studies done outside Japan.

**DATA:** `greentea` in the R package [SAMURAI](https://rdrr.io/cran/SAMURAI/man/greentea.html) (GPL).
