---
title: "NICE Appraisals"
summary: "Every NICE technology appraisal since 2000 in one table: 1,531 recommendations from 1,181 appraisals. I rebuilt NICE's published 87% positive rate and showed what it leaves out."
tags: ["Python", "Health economics", "NICE", "Docker", "CI"]
date: 2026-08-19
github: "https://github.com/belalzaky/hta-decision-engine"
result: "75.5% of all recommendations are positive; 87.1% on NICE's count."
---

## Why it matters

A team planning a launch might use 87% as a medicine's chance of getting through NICE. That figure leaves out the 174 recommendations, about one in nine, that ended without a company submission. A plan that ignores them starts out too optimistic.

"Positive" also covers a lot. Of the 1,156 positive recommendations, 439 were "optimised", which means NICE recommended the medicine for fewer patients than its licence allows.

## The data

NICE publishes a spreadsheet of its technology appraisal recommendations. I used the version from 19 August 2026. It covers 1,181 appraisals and 1,531 recommendations, because one appraisal can give different answers for different groups of patients.

The appraisal list on NICE's website is shorter. It showed 925 appraisals that day. Most of the gap is older guidance that has since been replaced or withdrawn.

## What I did

I sorted NICE's twelve outcome categories into nine clear ones, kept NICE's own wording beside them, and gave every recommendation its own row. One command rebuilds the whole table and stops if any count is off.

## What comes next

The table doesn't have cost per QALY, comparators or trial designs yet. Those sit in the committee papers.

Derived from NICE published data, accurate at 19 August 2026. NICE does not endorse this work. The code is public, but NICE's own file isn't included.
