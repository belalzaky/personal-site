// Case framing for every project card — the single source of truth for both the homepage
// featured band and /projects. Keyed by project slug so the two can never drift.
//
// THREE LAYERS, IN READING ORDER. The point is that a reader who stops at any layer still
// leaves impressed, and that no layer contradicts a deeper one:
//
//   stake    — plain English, no jargon, no unexplained numbers. Must contain a surprise.
//              This is the only line a 30-second visitor is guaranteed to read.
//   finding  — the number, now that it has a frame to land in.
//   method   — the named techniques, compressed. Rendered in a secondary treatment: a
//              specialist scans it to check the work is real, a non-specialist's eye passes over.
//
// Rule when editing: the stake must be true at the same standard as the method. Simplifying
// the language is allowed; simplifying the claim is not.

export interface ProjectCase {
  stake: string;
  finding: string;
  method: string;
}

export const projectCases: Record<string, ProjectCase> = {
  'rwe-causal': {
    stake:
      'On simulated data with the answer sealed in advance, anti-inflammatory painkillers looked barely riskier for your kidneys than paracetamol when they were actually twice as risky.',
    finding:
      'In the simulation, the frailest patients were steered away from the drug, which made it look safer than it was. The simple comparison gave an odds ratio of 1.19 against a true 2.20 I had sealed before starting. Matching gave 2.05 and a self-controlled series 2.14, and both intervals contain the true value.',
    method:
      'New-user active-comparator design · propensity-score matching with covariate balance · self-controlled case series as an independent check · bootstrap intervals · negative-control outcome.',
  },

  'pv-intake': {
    stake:
      'A change to my own system raised its coverage from 52% to 80%, and I threw it away.',
    finding:
      'Reading the output showed why: it had coded a skin lesion as “Feeling tense” and a nerve toxicity as “Poisoning”, matching on one incidental shared word. I reverted to 54%. I haven’t measured the accuracy of the remaining codes yet.',
    method:
      'Three stages — triage (F1 0.79, recall 0.86), drug and effect extraction, then mapping to SNOMED CT across 461,000 terms. 68 unit tests, CI, Docker. Research prototype on public text, not for clinical use.',
  },

  'adr-reader': {
    stake:
      'Four systems read sentences from medical papers looking for drug side effects, and the most advanced one finished last.',
    finding:
      'A specialist medical model won (F1 0.83). A plain keyword matcher (0.79) beat a general-purpose AI model (0.73), and a general LLM given no training on the task came last (0.71) and sometimes invented details that were not in the text. The LLM was scored on 150 sentences, so it isn’t a like-for-like race.',
    method:
      'TF-IDF, MiniLM embeddings, PubMedBERT and a zero-shot LLM (llama3.2) on the ADE Corpus. Research prototype on public text, not for clinical use.',
  },

  'faers-explorer': {
    stake:
      'Reports for one heartburn drug rose from under 8,000 in 2019 to about 152,000 in 2021. Lawyers filed 58% of the 2021 reports, against 3% in 2015 to 2018.',
    finding:
      'The drug, ranitidine, was withdrawn over a probable carcinogen, so the concern was real. But the size of the spike says more about who was reporting than about how much harm occurred.',
    method:
      'Live dashboard over the FDA adverse-event database via the openFDA API — per-drug reactions, reports per year, and patient age and sex, with the caveat built into the interface rather than the footnotes.',
  },

  'faers-signal': {
    stake:
      'I built a screen that flags drug and side-effect pairs reported together more often than expected, and tested it on a link known for decades.',
    finding:
      'Tested against warfarin and bleeding — a link established for decades — the screen returned the expected strength. Pairs with no known link weren’t flagged.',
    method:
      'Proportional reporting ratio, reporting odds ratio, chi-squared and Evans criteria across the full FAERS database (warfarin–haemorrhage PRR ≈ 5), stress-tested across seriousness filters and years, with negative controls.',
  },

  'ehr-survival-r': {
    stake:
      'In synthetic patient records, one risk factor looked like it did nothing at all, but its effect was changing over time and the model had averaged that away.',
    finding:
      'Age came back flat and statistically null. Testing the model’s core assumption showed why: its effect drifts across the follow-up period, and averaging it into a single number had erased it. Diabetes carried about 2.4 times the hazard of a hypertension diagnosis, averaged over follow-up.',
    method:
      'Kaplan–Meier curves with a log-rank test, Cox proportional hazards adjusted for age, sex, diabetes and obesity, and a formal check of the proportional-hazards assumption.',
  },

  'ehr-ml': {
    stake:
      'In synthetic patient records, a model that flags every patient as high risk catches every case, which also makes it useless.',
    finding:
      'The model scored 0.91 AUC, but the number that mattered was where you set the threshold — what it costs to miss a case, weighed against what it costs to raise a false alarm.',
    method:
      'Logistic regression and random forest on features derived from synthetic patient records, with deliberate control of temporal data leakage.',
  },

  'faers-sql': {
    stake:
      'I asked the same database the same question three times, collecting the rows a different way each time, and got three different answers about whether reports are rising.',
    finding:
      'One sampling method flattened a real 77% rise in reports, from 2013 to 2023, to a straight line. Another crammed almost everything into a single year. Only counting every report, uncapped, showed what was actually happening.',
    method:
      '~3,000 openFDA reports loaded into SQLite, one row per drug–reaction pair, queried with GROUP BY, WHERE and COUNT(DISTINCT).',
  },

  'synthea-ehr': {
    stake:
      'In synthetic patient records, the most common drug among people with high blood pressure was a painkiller.',
    finding:
      'Paracetamol outranked every actual blood-pressure drug. The real antihypertensives sat further down the list, behind ordinary background medication.',
    method:
      'Synthetic patient records in SQLite; JOINs across patients, conditions, medications and encounters, with cohorts defined by subquery.',
  },
};
