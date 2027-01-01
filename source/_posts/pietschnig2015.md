---
title: 'Pietschnig et al. (2015)'
subtitle: 'Meta-analysis of associations between human brain volume and intelligence differences: How strong are they and what do they mean?'
date: 2015/01/01
authors:
- 'Pietschnig, J'
- 'Penke, L'
- 'Wicherts, J M'
- 'Zeiler, M'
- 'Voracek, M'
journal: 'Neuroscience and Biobehavioral Reviews'
paper_url: 'https://doi.org/10.1016/j.neubiorev.2015.09.017'
data_url: 'https://rdrr.io/cran/metaviz/man/brainvol.html'
effect_size: 'Correlation'
count: 60
count_type: studies
tags:
- 'Psychology'
- 'Intelligence'
- 'Neurology'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metaviz")
    data("brainvol", package = "metaviz")
    View(brainvol)
  after:
  - 'To save it as a spreadsheet, run `write.csv(brainvol, "brainvol.csv")`.'
---

**SUMMARY:** Studies correlating brain volume with full-scale IQ in healthy participants.

**NOTE:** The dataset covers only healthy samples with full-scale IQ. It has 83 samples from 60 of the paper's 88 studies.

**DATA:** `brainvol` in the R package [metaviz](https://rdrr.io/cran/metaviz/man/brainvol.html) (GPL).
