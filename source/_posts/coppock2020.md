---
title: 'Coppock et al. (2020)'
subtitle: 'The small effects of political advertising are small regardless of context, message, sender, or receiver: Evidence from 59 real-time randomized experiments'
date: 2020/01/01
authors:
- 'Coppock, A'
- 'Hill, S J'
- 'Vavreck, L'
journal: 'Science Advances'
paper_url: 'https://doi.org/10.1126/sciadv.abc4046'
data_url: 'https://doi.org/10.7910/DVN/TN7KWR'
effect_size: 'Mean difference'
count: 59
count_type: studies
tags:
- 'Behavioral Science'
- 'Experimental'
- 'Persuasion'
- 'Communication'
download:
  steps:
  - 'Click Access Dataset to download everything.'
  - 'Unzip it and open `favorability_cates.rds` in R with `readRDS("favorability_cates.rds")`.'
  files:
  - name: 'Files starting with `favorability_`'
    about: 'Effect estimates for candidate favorability ratings'
  - name: 'Files starting with `vote_choice_`'
    about: 'Effect estimates for vote choice'
  - name: 'exps.rds'
    about: 'All survey responses from the experiments'
  - name: 'exps_with_incompletes.rds'
    about: 'Responses including people who did not finish'
  - name: 'ad_df.tab'
    about: 'Information about each advertisement'
---

**SUMMARY:** Randomized experiments on 2016 US presidential campaign advertisements measuring candidate favorability and vote choice.

**NOTE:** The meta-analysis pools the authors' own experiments, not a literature search. Favorability is on a five-point scale; vote choice is in percentage points.

**DATA:** Data on Harvard Dataverse (CC0).
