---
title: "FAERS Explorer"
summary: "A live interactive Streamlit dashboard over the FDA Adverse Event Reporting System. Pick any drug and see its top reported reactions, reports per year, and age/sex demographics — with a built-in panel on why these counts measure attention, not harm."
tags: ["Python", "pandas", "matplotlib", "Streamlit", "openFDA API"]
date: 2025-10-01
featured: true
link: "https://belalzaky-faers.streamlit.app/"
github: "https://github.com/belalzaky/faers-explorer"
---

## What it does

You pick a drug and the dashboard returns:

- Its top reported adverse reactions (by report count)
- Reports filed per year
- Age and sex of the patients in the reports

There is also a built-in panel explaining what these numbers measure: FAERS counts are driven by who files reports, so more reports can mean a drug is more widely used, more scrutinised or in the news.

FAERS holds unverified reports. They don't show that a drug caused an event or how often it happens.

The lawyer shares on this page count reports that name ranitidine, by the year the FDA received them (openFDA, checked 22 December 2026).

## Why I built it

I kept reading pharmacovigilance literature that cited FAERS counts without that caveat. I wanted a tool that showed the data and the caveat together, so the interpretation is part of the interface.

## Stack

Python · pandas · matplotlib · Streamlit · openFDA API
