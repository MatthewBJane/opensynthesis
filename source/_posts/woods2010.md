---
title: 'Woods et al. (2010)'
subtitle: 'Network meta-analysis on the log-hazard scale, combining count and hazard ratio statistics accounting for multi-arm trials: A tutorial'
permalink: woods-hawkins-and-scott-2010/
date: 2010/01/01
authors:
- 'Woods, B S'
- 'Hawkins, N'
- 'Scott, D A'
journal: 'BMC Medical Research Methodology'
paper_url: 'https://doi.org/10.1186/1471-2288-10-54'
data_url: https://wviechtb.github.io/metadat/reference/dat.woods2010.html
effect_size: 'Hazard ratio'
count: 3
count_type: studies
tags:
- Medicine
- Pulmonology
- Network Meta-Analysis
- Intervention
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metadat")
    data("dat.woods2010", package = "metadat")
    View(dat.woods2010)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.woods2010, "dat.woods2010.csv")`.'
---

**SUMMARY:** Deaths in trials of treatments for chronic obstructive pulmonary disease.

**NOTE:** The paper is a tutorial on network meta-analysis. Its example uses five trials; the dataset has death counts from the three that report them, without hazard ratios.

**DATA:** `dat.woods2010` in the R package [metadat](https://wviechtb.github.io/metadat/).
