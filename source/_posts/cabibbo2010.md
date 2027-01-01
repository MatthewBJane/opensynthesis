---
title: 'Cabibbo et al. (2010)'
subtitle: 'A meta-analysis of survival rates of untreated patients in randomized clinical trials of hepatocellular carcinoma'
date: 2010/01/01
authors:
- 'Cabibbo, G'
- 'Enea, M'
- 'Attanasio, M'
- 'Bruix, J'
- 'Craxì, A'
- 'Cammà, C'
journal: 'Hepatology'
paper_url: 'https://doi.org/10.1002/hep.23485'
data_url: 'https://rdrr.io/cran/metaSurvival/man/exampleData.html'
effect_size: 'Proportion'
count: 30
count_type: studies
tags:
- 'Medicine'
- 'Oncology'
- 'Gastroenterology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metaSurvival")
    data("exampleData", package = "metaSurvival")
    View(exampleData)
  after:
  - 'To save it as a spreadsheet, run `write.csv(exampleData, "exampleData.csv")`.'
---

**SUMMARY:** Placebo or no-treatment arms of randomized trials in hepatocellular carcinoma, with survival rates over time.

**NOTE:** Survival rates were read from published curves at many time points per study; the documentation does not state how many studies the file holds.

**DATA:** `exampleData` in the R package [metaSurvival](https://rdrr.io/cran/metaSurvival/man/exampleData.html) (MIT + file LICENSE).
