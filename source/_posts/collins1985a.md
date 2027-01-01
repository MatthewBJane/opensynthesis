---
title: 'Collins and Langman (1985)'
subtitle: 'Treatment with histamine H2 antagonists in acute upper gastrointestinal hemorrhage'
date: 1985/01/01
authors:
- 'Collins, R'
- 'Langman, M'
journal: 'New England Journal of Medicine'
paper_url: 'https://doi.org/10.1056/NEJM198509123131104'
data_url: https://wviechtb.github.io/metadat/reference/dat.collins1985a.html
effect_size: 'Odds ratio'
count: 27
count_type: studies
tags:
- Medicine
- Gastroenterology
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.collins1985a", package = "metadat")
    View(dat.collins1985a)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.collins1985a, "dat.collins1985a.csv")`.'
---

**SUMMARY:** Randomized trials of histamine H2 antagonists for acute upper gastrointestinal bleeding, covering rebleeding, surgery and death.

**DATA:** `dat.collins1985a` in the R package [metadat](https://wviechtb.github.io/metadat/).
