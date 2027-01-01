---
title: 'Weingarten and Hutchinson (2018)'
subtitle: 'Does ease mediate the ease-of-retrieval effect? A meta-analysis'
date: 2018/01/01
authors:
- 'Weingarten, E'
- 'Hutchinson, J W'
journal: 'Psychological Bulletin'
paper_url: 'https://doi.org/10.1037/bul0000122'
data_url: 'https://rdrr.io/cran/RoBMA/man/Weingarten2018.html'
effect_size: 'Correlation'
count: 263
count_type: studies
tags:
- 'Psychology'
- 'Decision Making'
- 'Memory'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("RoBMA")
    data("Weingarten2018", package = "RoBMA")
    View(Weingarten2018)
  after:
  - 'To save it as a spreadsheet, run `write.csv(Weingarten2018, "Weingarten2018.csv")`.'
---

**SUMMARY:** Experiments in which participants listed few or many examples and then made a judgment, with subjective ease measured as a mediator.

**NOTE:** The file has 582 rows from 142 papers and does not number the 263 studies.

**DATA:** `Weingarten2018` in the R package [RoBMA](https://rdrr.io/cran/RoBMA/man/Weingarten2018.html) (GPL).
