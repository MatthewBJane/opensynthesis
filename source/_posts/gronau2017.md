---
title: 'Gronau et al. (2017)'
subtitle: 'A Bayesian model-averaged meta-analysis of the power pose effect with informed and default priors: The case of felt power'
date: 2017/01/01
authors:
- 'Gronau, Q F'
- 'Van Erp, S'
- 'Heck, D W'
- 'Cesario, J'
- 'Jonas, K J'
- 'Wagenmakers, E-J'
journal: 'Comprehensive Results in Social Psychology'
paper_url: 'https://doi.org/10.1080/23743603.2017.1326760'
data_url: 'https://rdrr.io/cran/metaBMA/man/power_pose.html'
effect_size: 'Standardized mean difference'
count: 6
count_type: studies
tags:
- 'Psychology'
- 'Behavior'
download:
  steps:
  - 'Open R or RStudio (both are free).'
  - 'Copy these lines into the console and press Enter:'
  code: |
    install.packages("metaBMA")
    data("power_pose", package = "metaBMA")
    View(power_pose)
  after:
  - 'To save it as a spreadsheet, run `write.csv(power_pose, "power_pose.csv")`.'
---

**SUMMARY:** Preregistered experiments testing whether expansive rather than constrictive body postures change how powerful people feel.

**NOTE:** A second dataset, power_pose_unfamiliar, covers only participants who did not know the effect.

**DATA:** `power_pose` in the R package [metaBMA](https://rdrr.io/cran/metaBMA/man/power_pose.html) (GPL).
