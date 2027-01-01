---
title: 'Cipriani et al. (2016)'
subtitle: 'Comparative efficacy and tolerability of antidepressants for major depressive disorder in children and adolescents: A network meta-analysis'
date: 2016/01/01
authors:
- 'Cipriani, A'
- 'Zhou, X'
- 'Del Giovane, C'
- 'Hetrick, S E'
- 'Qin, B'
- 'Whittington, C'
- 'Coghill, D'
- 'Zhang, Y'
- 'Hazell, P'
- 'Leucht, S'
- 'Cuijpers, P'
- 'Pu, J'
- 'Cohen, D'
- 'Ravindran, A V'
- 'Liu, Y'
- 'Michael, K D'
- 'Yang, L'
- 'Liu, L'
- 'Xie, P'
journal: 'The Lancet'
paper_url: 'https://doi.org/10.1016/s0140-6736(16)30385-3'
data_url: 'https://rdrr.io/cran/altmeta/man/dat.dep.html'
effect_size: 'Standardized mean difference'
count: 6
count_type: studies
tags:
- 'Medicine'
- 'Depression'
- 'Children'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("altmeta")
    data("dat.dep", package = "altmeta")
    View(dat.dep)
  after:
  - 'To save it as a spreadsheet, run `write.csv(dat.dep, "dat.dep.csv")`.'
---

**SUMMARY:** Randomized trials comparing fluoxetine with placebo in children and adolescents with major depressive disorder, with change in depressive symptoms.

**NOTE:** The dataset covers fluoxetine versus placebo only. One of the 6 trials has mean change scores; the other 5 have only response counts.

**DATA:** `dat.dep` in the R package [altmeta](https://rdrr.io/cran/altmeta/man/dat.dep.html) (GPL).
