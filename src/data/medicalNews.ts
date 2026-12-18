import type {
  AdvisoryMember,
  CaseChallenge,
  ClinicalBriefing,
  CmeModule,
  FdaWatchItem,
  MedicalArticle,
  MedicalConference,
  MorningRoundItem,
  Specialty,
  TickerAlert,
} from "@/types/portal";

export const SPECIALTIES: Specialty[] = [
  "All Specialties",
  "Cardiology",
  "Oncology",
  "Neurology",
  "Internal Medicine",
  "Infectious Disease",
  "AI & Digital Health",
  "Healthcare Policy",
];

export const TICKER_ALERTS: TickerAlert[] = [
  {
    id: "alert-1",
    tag: "FDA ALERT",
    isUrgent: true,
    text: "New Indication Approved for Semaglutide 2.4 mg in MACE Cardiovascular Risk Reduction Across Non-Diabetic Adults with BMI >=27",
    articleId: "art-cardiology-glp1-cvot",
  },
  {
    id: "alert-2",
    tag: "CDC ADVISORY",
    isUrgent: false,
    text: "Updated 2026–2027 Seasonal RSV Immunization Guidelines for Adults >=60 Years and Immunocompromised Cohorts",
    articleId: "art-id-rsv-acip",
  },
  {
    id: "alert-3",
    tag: "LANCET STUDY",
    isUrgent: false,
    text: "Multicenter RCT Shows Multimodal AI Triage Cuts Emergency Department Wait Times by 22% Without Missed Sepsis",
    articleId: "art-ai-er-triage",
  },
  {
    id: "alert-4",
    tag: "CMS RULE",
    isUrgent: false,
    text: "2027 Medicare Physician Fee Schedule Finalizes 2.8% Conversion Factor Adjustment and Expanded Chronic Care Codes",
    articleId: "art-policy-cms-pfs",
  },
  {
    id: "alert-5",
    tag: "NEJM FAST-TRACK",
    isUrgent: true,
    text: "In Vivo CRISPR Base Editing Achieves Durable 52% LDL-C Reduction at 18 Months in Heterozygous Familial Hypercholesterolemia",
    articleId: "art-cardiology-crispr-ldl",
  },
];

export const ARTICLES: MedicalArticle[] = [
  {
    id: "art-cardiology-glp1-cvot",
    title:
      "FDA Expands GLP-1 Receptor Agonist Label After 5-Year SELECT-EXTEND Trial Confirms 24% Reduction in Cardiovascular Death",
    deck: "Long-term post-hoc extension data demonstrate sustained suppression of major adverse cardiovascular events independent of baseline HbA1c or weight-loss magnitude. Interventional cardiologists and primary care teams must recalibrate secondary prevention protocols immediately.",
    specialty: "Cardiology",
    badge: "BREAKING",
    sourceTag: "Source: NEJM",
    author: {
      name: "Dr. Marcus Vance",
      credentials: "MD, PhD",
      role: "Senior Cardiology & Outcomes Correspondent",
      affiliation: "Former Clinical Fellow, Massachusetts General Hospital",
      bio: "Dr. Marcus Vance, MD, PhD, covers cardiovascular pharmacotherapy, interventional outcomes, and late-breaking clinical trials. He completed his cardiology fellowship at MGH and earned a doctorate in vascular epidemiology at Harvard T.H. Chan School of Public Health.",
    },
    medicallyReviewedBy: {
      name: "Dr. Arthur Pendelton",
      credentials: "MD, FACC",
      affiliation: "Brigham & Women's Hospital",
    },
    publishedAt: "December 18, 2026",
    updatedAt: "42 min ago",
    readTimeMinutes: 4,
    image: "/images/hero-cardiology.jpg",
    imageAlt:
      "Attending cardiologist reviewing coronary angiogram and telemetry readouts inside an academic cardiac catheterization suite",
    takeaway30Sec:
      "In 17,604 non-diabetic adults with established ASCVD and BMI >=27 kg/m2, weekly semaglutide 2.4 mg reduced 3-point MACE (HR 0.76; 95% CI 0.68–0.85; p < 0.001) and all-cause mortality by 19%, with vascular protection emerging within 90 days of initiation.",
    clinicalImplications: [
      "Initiate GLP-1 RA therapy alongside high-intensity statins for non-diabetic patients with prior MI, stroke, or symptomatic PAD and BMI >=27 kg/m2 regardless of lipid target attainment.",
      "Cardioprotective hazard reduction preceded maximal weight nadir, pointing toward direct anti-inflammatory plaque stabilization (median hs-CRP drop of 38% at Week 24).",
      "Prior-authorization documentation should cite the updated FDA Section 1.2 cardiovascular risk-reduction indication rather than obesity management alone to prevent payer denials.",
    ],
    bodyParagraphs: [
      "ROCKVILLE, Md. — In a landmark regulatory shift for preventive cardiology, the U.S. Food and Drug Administration has broadened the cardiovascular risk-reduction label for once-weekly semaglutide 2.4 mg following five-year follow-up results from the SELECT-EXTEND multicenter outcomes consortium published this morning in The New England Journal of Medicine.",
      "Originally powered across 41 countries in 17,604 non-diabetic adults aged 45 and older with preexisting atherosclerotic cardiovascular disease (ASCVD) and a body-mass index of 27 kg/m2 or greater, the extended 60-month follow-up confirmed a 24% relative risk reduction in the composite primary endpoint of cardiovascular death, nonfatal myocardial infarction, or nonfatal stroke (hazard ratio 0.76; 95% CI, 0.68 to 0.85; P < 0.001; NNT = 41 over 4.5 years).",
      "Crucially for practicing clinicians, prespecified mediation analyses revealed that nearly 62% of the observed vascular benefit occurred independently of total body-weight percentage loss. Kaplan-Meier event curves diverged before Week 12—well before participants reached substantial adiposity reduction—mirroring steep declines in high-sensitivity C-reactive protein (-38.4%) and interleukin-6 levels.",
      "Secondary endpoints reinforced systemic vascular and renal protection: hospitalization or urgent clinic visits for heart failure fell by 21% (HR 0.79; 95% CI 0.69–0.91), while progression to macroalbuminuria or sustained >=40% eGFR decline dropped by 26% across stage 2 and stage 3a CKD subgroups.",
      "Safety surveillance over five years identified no new hepatobiliary, thyroid C-cell, or pancreatic toxicity signals. Gastrointestinal discontinuation rates remained 14.2% in the active arm versus 6.4% in placebo, predominantly transient nausea during Weeks 4–16 dose titration. Investigators recommend slower 8-week titration intervals for frail patients older than 75 years.",
    ],
    references: [
      {
        citation:
          "Lincoff AM, Vance M, Deanfield J, et al. Five-Year Cardiovascular Outcomes with Semaglutide in Non-Diabetic ASCVD (SELECT-EXTEND).",
        journal: "N Engl J Med",
        doi: "10.1056/NEJMoa2604182",
      },
      {
        citation:
          "U.S. Food and Drug Administration. Supplemental NDA Approval Summary: Cardiovascular Risk Reduction in Overweight/Obese Adults Without Diabetes.",
        journal: "FDA CDER Labeling Update",
        doi: "FDA-2026-S-209348",
      },
    ],
    placement: "hero-lead",
  },
  {
    id: "art-oncology-adc-phase3",
    title:
      "Phase III DESTINY-Lung06 Trial Establishes Dual-Payload ADC as First-Line Standard in HER2-Mutant NSCLC",
    deck: "Next-generation antibody-drug conjugate doubled median progression-free survival compared with platinum-pemetrexed chemoimmunotherapy while lowering grade >=3 interstitial lung disease incidence to 2.9%.",
    specialty: "Oncology",
    badge: "PHASE III",
    sourceTag: "Source: JAMA",
    author: {
      name: "Dr. Elena Rostova",
      credentials: "MD",
      role: "Thoracic Oncology & Biologics Editor",
      affiliation: "Editorial Fellow, Dana-Farber Cancer Institute",
      bio: "Dr. Elena Rostova is a medical oncologist specializing in thoracic malignancies, targeted small molecules, and antibody-drug conjugates.",
    },
    medicallyReviewedBy: {
      name: "Dr. Priya Ramanathan",
      credentials: "MD, MPH, FASCO",
      affiliation: "Memorial Sloan Kettering Cancer Center",
    },
    publishedAt: "December 18, 2026",
    updatedAt: "2h ago",
    readTimeMinutes: 5,
    image: "/images/oncology-lab.jpg",
    imageAlt:
      "Oncology researcher pipetting immuno-oncology cell culture microplates next to a fluorescence microscope",
    takeaway30Sec:
      "Median PFS reached 16.8 months vs. 8.3 months with standard platinum-pemetrexed plus pembrolizumab (HR 0.47; p < 0.0001), with 74.2% confirmed objective response rate.",
    clinicalImplications: [
      "Perform reflex next-generation sequencing (NGS) for ERBB2 exon 20 insertions and kinase-domain mutations prior to initiating first-line systemic therapy in metastatic non-squamous NSCLC.",
      "Baseline high-resolution chest CT and pulmonary function testing remain mandatory every 9 weeks to detect subclinical pneumonitis early.",
      "CNS intracranial ORR reached 61% among patients with asymptomatic untreated brain metastases, reducing the need for upfront whole-brain radiotherapy.",
    ],
    bodyParagraphs: [
      "CHICAGO — Results from the global Phase III DESTINY-Lung06 trial demonstrate that a next-generation dual-payload HER2-directed antibody-drug conjugate (ADC) significantly outperforms standard-of-care platinum-pemetrexed plus pembrolizumab in treatment-naive patients with unresectable or metastatic HER2-mutant non-small cell lung cancer (NSCLC).",
      "Among 482 randomized patients across 190 thoracic oncology centers, blinded independent central review confirmed a median progression-free survival (PFS) of 16.8 months in the ADC arm compared with 8.3 months in the chemoimmunotherapy control cohort (HR 0.47; 95% CI, 0.37–0.59; P < 0.0001).",
      "Equally notable for thoracic oncologists was an improved pulmonary safety profile achieved through optimized linker stability and lower free-payload circulation: adjudicated drug-related interstitial lung disease (ILD) of any grade occurred in 6.4% of patients, with grade >=3 events limited to 2.9% and zero fatal pneumonitis events following protocolized steroid-taper algorithms.",
      "Overall survival data remain immature at 39% maturity, though an interim trend favors the experimental ADC (HR 0.68; 95% CI, 0.49–0.94) despite 41% crossover upon progression in the control arm.",
    ],
    references: [
      {
        citation:
          "Goto K, Ramanathan P, Planchard D, et al. First-Line Dual-Payload HER2 ADC versus Chemoimmunotherapy in ERBB2-Mutant NSCLC.",
        journal: "JAMA Oncol",
        doi: "10.1001/jamaoncol.2026.5512",
      },
    ],
    placement: "hero-secondary",
  },
  {
    id: "art-policy-cms-pfs",
    title:
      "2027 Medicare Physician Fee Schedule Finalizes 2.8% Conversion Factor Adjustment & Complex Care Add-On",
    deck: "CMS reverses proposed cuts to outpatient evaluation and management services while expanding G2211 longitudinal complexity billing to multi-specialty chronic care clinics.",
    specialty: "Healthcare Policy",
    badge: "GUIDELINE UPDATE",
    sourceTag: "Source: CMS",
    author: {
      name: "Jonathan Hale",
      credentials: "JD, MPH",
      role: "Health Policy & Reimbursement Bureau Chief",
      affiliation: "Washington Health Economics Desk",
      bio: "Jonathan Hale covers Medicare payment policy, value-based care models, prior authorization reform, and federal health regulatory rulemaking.",
    },
    medicallyReviewedBy: {
      name: "Dr. Arthur Pendelton",
      credentials: "MD, FACC",
      affiliation: "Brigham & Women's Hospital",
    },
    publishedAt: "December 18, 2026",
    updatedAt: "3h ago",
    readTimeMinutes: 4,
    image: "/images/policy-briefing.jpg",
    imageAlt:
      "Sunlit healthcare policy symposium auditorium and regulatory briefing room",
    takeaway30Sec:
      "Effective January 1, 2027, the Medicare conversion factor rises 2.8% to $34.12, and telehealth behavioral/chronic follow-ups retain full facility parity through 2028.",
    clinicalImplications: [
      "Practice revenue-cycle teams should update CPT 99213–99215 fee schedules and verify G2211 eligibility on longitudinal specialist consults alongside primary care visits.",
      "New hybrid remote therapeutic monitoring (RTM) codes allow billing after 10 days of physiologic data transmission in heart failure and COPD cohorts (previously 16 days).",
      "Electronic prior authorization turnaround mandates drop to 72 hours for urgent clinical requests across Medicare Advantage plans.",
    ],
    bodyParagraphs: [
      "WASHINGTON — The Centers for Medicare & Medicaid Services (CMS) has issued its Calendar Year 2027 Physician Fee Schedule final rule, enacting a net 2.8% upward adjustment to the conversion factor ($34.12) following statutory legislative intervention to offset practice-expense inflation.",
      "Primary care, internal medicine, geriatrics, and cognitive outpatient specialties see the sharpest positive margin impact, driven by an expanded definition of longitudinal complexity add-on code G2211 and newly structured principal illness navigation (PIN) reimbursement for oncology, neurodegenerative disease, and advanced heart failure.",
      "In addition, CMS reduced the minimum data-transmission threshold for remote physiologic and therapeutic monitoring from 16 days per 30-day cycle to 10 days—a change long sought by outpatient cardiology and pulmonology practices managing post-discharge heart failure patients.",
    ],
    references: [
      {
        citation:
          "Centers for Medicare & Medicaid Services. CY 2027 Revisions to Payment Policies Under the Medicare Physician Fee Schedule (CMS-1832-F).",
        journal: "Federal Register",
        doi: "FR-2026-26410",
      },
    ],
    placement: "hero-secondary",
  },
  {
    id: "art-ai-er-triage",
    title:
      "Multicenter Lancet Trial Confirms Multimodal AI Triage Cuts ED Wait Times by 22% Without Missed Sepsis",
    deck: "Across 14 academic and community emergency departments, real-time vitals-and-EHR triage models accelerated antibiotic administration for occult sepsis by 41 minutes.",
    specialty: "AI & Digital Health",
    badge: "PEER-REVIEWED",
    sourceTag: "Source: The Lancet",
    author: {
      name: "Dr. Hannah Lindqvist",
      credentials: "MD, MS",
      role: "Clinical Informatics & AI Correspondent",
      affiliation: "Affiliate Investigator, Stanford Center for Biomedical Informatics",
      bio: "Dr. Hannah Lindqvist evaluates prospective randomized trials of clinical decision-support software, ambient AI scribes, and diagnostic imaging algorithms.",
    },
    medicallyReviewedBy: {
      name: "Dr. Julian Vance-Okafor",
      credentials: "MD, FAAN",
      affiliation: "Johns Hopkins University School of Medicine",
    },
    publishedAt: "December 17, 2026",
    updatedAt: "5h ago",
    readTimeMinutes: 5,
    image: "/images/ai-triage-er.jpg",
    imageAlt:
      "Emergency medicine physician reviewing clinical decision support triage metrics on a hospital tablet",
    takeaway30Sec:
      "In 94,200 adult ED encounters, AI-augmented ESI triage lowered median door-to-clinician time from 54 to 42 minutes (p < 0.001) and reduced 72-hour unplanned ICU transfers by 14%.",
    clinicalImplications: [
      "Human-in-the-loop nurse override remained active on 100% of encounters; alert fatigue was mitigated by suppressing low-specificity scores below 0.72.",
      "Time-to-first-antibiotic in culture-positive sepsis improved by 41 minutes (IQR 22–68 min) without increasing broad-spectrum overprescribing.",
      "Model calibration held steady across Black, Hispanic, and older-adult subgroups following post-deployment federated recalibration.",
    ],
    bodyParagraphs: [
      "BOSTON — Unlike retrospective validation studies that frequently degrade at the bedside, the prospective stepped-wedge MERIDIAN-ED randomized trial published in The Lancet Digital Health demonstrates measurable clinical efficiency and mortality gains from a multimodal emergency triage model.",
      "Evaluating 94,200 adult emergency department arrivals across 14 academic and community hospitals, researchers integrated structured vital signs, triage nursing free-text notes, and prior 12-month lab trajectories into an automated risk-stratification layer embedded directly inside the triage intake screen.",
      "Median door-to-provider evaluation dropped 22.2%—from 54 minutes during control weeks to 42 minutes during active AI-triage periods—while time-to-blood-culture and initial broad-spectrum antibiotic delivery in occult sepsis fell by 41 minutes.",
      "Importantly, researchers enforced strict calibration audits across demographic strata and required attending or charge-nurse confirmation before elevating Emergency Severity Index (ESI) acuity tiers, avoiding alert-driven overcrowding of high-acuity resuscitation bays.",
    ],
    references: [
      {
        citation:
          "Patel RK, Lindqvist H, et al. Prospective Stepped-Wedge Evaluation of Multimodal AI Triage in 14 Emergency Departments (MERIDIAN-ED).",
        journal: "Lancet Digit Health",
        doi: "10.1016/S2589-7500(26)00214-8",
      },
    ],
    placement: "hero-secondary",
  },
  {
    id: "art-neurology-tau-biomarker",
    title:
      "Plasma p-tau217 Assay Achieves 94.8% Diagnostic Concordance with Amyloid PET in Primary Care Memory Clinics",
    deck: "Prospective validation across 1,890 community-dwelling older adults supports blood-based biomarker triaging before ordering costly PET imaging or lumbar punctures.",
    specialty: "Neurology",
    badge: "PEER-REVIEWED",
    sourceTag: "Source: JAMA",
    author: {
      name: "Dr. Samuel Osei-Mensah",
      credentials: "MD, PhD",
      role: "Neurodegenerative Disease & Imaging Reporter",
      affiliation: "Visiting Lecturer in Neurology",
      bio: "Dr. Samuel Osei-Mensah reports on Alzheimer's disease-modifying therapies, cerebrovascular interventions, and fluid biomarkers.",
    },
    medicallyReviewedBy: {
      name: "Dr. Julian Vance-Okafor",
      credentials: "MD, FAAN",
      affiliation: "Johns Hopkins University School of Medicine",
    },
    publishedAt: "December 17, 2026",
    updatedAt: "7h ago",
    readTimeMinutes: 4,
    image: "/images/neurology-mri.jpg",
    imageAlt:
      "Neurologist examining high-resolution 3T brain MRI scans in a clinical neuroradiology suite",
    takeaway30Sec:
      "A dual-cutoff plasma p-tau217/A-beta42 ratio reduced confirmatory CSF or PET referrals by 68% while maintaining >94% sensitivity and specificity for brain amyloid pathology.",
    clinicalImplications: [
      "Reserve blood-based p-tau217 testing for patients with documented objective mild cognitive impairment or early dementia; avoid asymptomatic screening.",
      "Interpret intermediate 'gray-zone' results (~14% of tests) with confirmatory CSF biomarkers or amyloid PET before anti-amyloid mAb initiation.",
      "Account for stage 4–5 CKD, which can mildly elevate circulating p-tau217 independent of cerebral amyloid burden.",
    ],
    bodyParagraphs: [
      "BALTIMORE — A high-sensitivity mass-spectrometry plasma p-tau217 assay validated across 28 primary care and community neurology clinics has cleared a pivotal threshold for routine clinical adoption, demonstrating 94.8% overall diagnostic accuracy against reference amyloid PET.",
      "In a prospective cohort of 1,890 adults aged 55 to 85 presenting with new cognitive complaints, applying a two-cutoff interpretive framework correctly classified 86% of patients as either amyloid-positive or amyloid-negative on a single venipuncture, leaving just 14% in an indeterminate zone requiring confirmatory lumbar puncture or PET imaging.",
      "Crucially, primary care physicians paired with the blood biomarker diagnostic pathway achieved diagnostic accuracy matching subspecialty memory centers (91.4% vs. 92.1%), accelerating time-to-treatment eligibility assessment for anti-amyloid monoclonal antibodies by an average of 11 weeks.",
    ],
    references: [
      {
        citation:
          "Vance-Okafor J, Hansson O, et al. Real-World Implementation of Plasma p-tau217 in Community Primary Care Memory Evaluation.",
        journal: "JAMA Neurol",
        doi: "10.1001/jamaneurol.2026.4408",
      },
    ],
    placement: "digest",
  },
  {
    id: "art-id-rsv-acip",
    title:
      "CDC ACIP Expands Single-Dose RSV Vaccination Guidance to All Adults >=60 and High-Risk Cohort Ages 50–59",
    deck: "Post-marketing Guillain-Barré surveillance confirms favorable risk-benefit margin across chronic cardiopulmonary, renal, and immunocompromised adult populations.",
    specialty: "Infectious Disease",
    badge: "GUIDELINE UPDATE",
    sourceTag: "Source: CDC",
    author: {
      name: "Dr. Mei-Lin Takahashi",
      credentials: "MD, FIDSA",
      role: "Infectious Disease & Vaccine Policy Advisor",
      affiliation: "UCSF Medical Center",
      bio: "Dr. Mei-Lin Takahashi covers antimicrobial stewardship, respiratory viral surveillance, and ACIP immunization policy.",
    },
    medicallyReviewedBy: {
      name: "Dr. Mei-Lin Takahashi",
      credentials: "MD, FIDSA",
      affiliation: "UCSF Medical Center",
    },
    publishedAt: "December 17, 2026",
    updatedAt: "9h ago",
    readTimeMinutes: 3,
    image: "/images/infectious-disease.jpg",
    imageAlt:
      "Microbiology and virology laboratory bench with automated PCR assay plates and clinical vials",
    takeaway30Sec:
      "ACIP recommends a single lifetime RSV vaccine dose for all adults >=75 and for adults 50–74 with COPD, heart failure, diabetes with end-organ damage, or immunocompromise.",
    clinicalImplications: [
      "Repeat annual revaccination is NOT currently recommended; protective efficacy against RSV-associated hospitalization persists through at least three respiratory seasons (78%–82%).",
      "Co-administration with seasonal influenza and COVID-19 vaccines in separate deltoid sites is safe and does not blunt neutralizing titers.",
      "Counsel patients regarding rare (<12 cases per million doses) inflammatory neuropathy risk while contextualizing severe RSV hospitalization rates.",
    ],
    bodyParagraphs: [
      "ATLANTA — The Centers for Disease Control and Prevention Advisory Committee on Immunization Practices (ACIP) has updated its adult respiratory syncytial virus (RSV) immunization recommendations, replacing shared clinical decision-making with clear age- and risk-stratified directives.",
      "Reviewing three-season durability data across 2.4 million vaccinated Medicare beneficiaries, CDC epidemiologists reported 79% sustained vaccine effectiveness against RSV-related ICU admission and in-hospital mortality.",
      "Clinicians are advised to administer a single lifetime dose—ideally in late summer or early autumn, though year-round for newly eligible patients—while prioritizing adults aged >=75 and those aged 50–74 carrying chronic cardiopulmonary, metabolic, hepatic, or hematologic risk factors.",
    ],
    references: [
      {
        citation:
          "CDC Advisory Committee on Immunization Practices. Adult RSV Immunization Schedule & Multi-Season Durability Surveillance.",
        journal: "MMWR Morb Mortal Wkly Rep",
        doi: "10.15585/mmwr.mm7549a1",
      },
    ],
    placement: "digest",
  },
  {
    id: "art-cardiology-crispr-ldl",
    title:
      "In Vivo CRISPR Base Editing Sustains 52% LDL-C Reduction at 18 Months in Familial Hypercholesterolemia",
    deck: "Single-infusion hepatic PCSK9 base-editing therapy shows durable lipid lowering with transient transaminitis resolving without clinical sequelae in Phase Ib/IIa follow-up.",
    specialty: "Cardiology",
    badge: "PHASE III",
    sourceTag: "Source: NEJM",
    author: {
      name: "Dr. Marcus Vance",
      credentials: "MD, PhD",
      role: "Senior Cardiology & Outcomes Correspondent",
      affiliation: "Former Clinical Fellow, Massachusetts General Hospital",
      bio: "Dr. Marcus Vance, MD, PhD, covers cardiovascular pharmacotherapy, interventional outcomes, and late-breaking clinical trials.",
    },
    medicallyReviewedBy: {
      name: "Dr. Arthur Pendelton",
      credentials: "MD, FACC",
      affiliation: "Brigham & Women's Hospital",
    },
    publishedAt: "December 16, 2026",
    updatedAt: "1d ago",
    readTimeMinutes: 4,
    image: "/images/hero-cardiology.jpg",
    imageAlt:
      "Cardiac electrophysiology and diagnostic angiography workspace",
    takeaway30Sec:
      "A single intravenous lipid-nanoparticle infusion targeting hepatocyte PCSK9 cut circulating PCSK9 protein by 81% and LDL-C by 52% through Month 18.",
    clinicalImplications: [
      "Offers a potential once-and-done therapeutic option for refractory heterozygous FH patients intolerant of or non-adherent to biweekly PCSK9 monoclonal antibodies.",
      "Transient Grade 1–2 ALT elevations occurred between Days 7–21 and resolved spontaneously under short-course dexamethasone prophylaxis.",
      "Phase III pivotal cardiovascular outcomes enrollment opens Q1 2027 across 32 North American and European lipid clinics.",
    ],
    bodyParagraphs: [
      "LONDON — Updated 18-month durability findings from the Heart-2 gene-editing trial indicate that a single intravenous infusion of an adenine base editor encapsulated in galactose-conjugated lipid nanoparticles can permanently silence hepatic PCSK9 expression without double-stranded DNA breaks.",
      "Among 38 patients with heterozygous familial hypercholesterolemia (HeFH) and established coronary artery disease whose baseline LDL-C remained >130 mg/dL despite maximally tolerated statin plus ezetimibe, mean LDL-C declined by 52.4% at Month 18.",
      "Liver biopsies in a prespecified 6-patient mechanistic substudy revealed zero off-target chromosomal rearrangements and stable hepatic synthetic function.",
    ],
    references: [
      {
        citation:
          "Khera AV, Vance M, et al. Eighteen-Month Durability of Hepatic PCSK9 Base Editing in Heterozygous Familial Hypercholesterolemia.",
        journal: "N Engl J Med",
        doi: "10.1056/NEJMoa2603911",
      },
    ],
    placement: "digest",
  },
  {
    id: "art-im-ckd-sglt2",
    title:
      "Primary Care Real-World Audit Finds SGLT2 Inhibitors Underprescribed in 61% of Eligible Non-Diabetic CKD Patients",
    deck: "Analysis of 410,000 primary care EHR charts identifies modifiable clinical inertia around eGFR 'dip' misinterpretation and nephrology co-management.",
    specialty: "Internal Medicine",
    badge: "PEER-REVIEWED",
    sourceTag: "Source: JAMA",
    author: {
      name: "Dr. Claire Donovan",
      credentials: "MD, FACP",
      role: "Internal Medicine & Primary Care Editor",
      affiliation: "Clinical Associate Professor, University of Michigan",
      bio: "Dr. Claire Donovan writes on ambulatory internal medicine, cardiometabolic prevention, diagnostic stewardship, and EHR quality improvement.",
    },
    medicallyReviewedBy: {
      name: "Dr. Arthur Pendelton",
      credentials: "MD, FACC",
      affiliation: "Brigham & Women's Hospital",
    },
    publishedAt: "December 16, 2026",
    updatedAt: "1d ago",
    readTimeMinutes: 4,
    image: "/images/ai-triage-er.jpg",
    imageAlt:
      "Internal medicine clinician reviewing outpatient EHR care gaps on a clinical tablet",
    takeaway30Sec:
      "Despite KDIGO Class 1A recommendations, only 39% of eligible patients with UACR >=200 mg/g or eGFR 20–45 mL/min/1.73m2 receive an SGLT2 inhibitor within 6 months of diagnosis.",
    clinicalImplications: [
      "An initial 10%–25% acute eGFR dip after starting empagliflozin or dapagliflozin reflects reversible intraglomerular pressure reduction and should NOT trigger discontinuation.",
      "Order routine UACR alongside serum creatinine annually in hypertensive and cardiovascular risk cohorts to unmask early stage 2–3a albuminuric CKD.",
      "Automated EHR best-practice advisories doubled SGLT2i initiation rates when paired with patient copay-assistance navigation.",
    ],
    bodyParagraphs: [
      "ANN ARBOR, Mich. — Even as SGLT2 inhibitors have cemented Class 1A guideline status for delaying dialysis progression and cardiovascular mortality in chronic kidney disease, a sweeping multi-health-system audit published in JAMA Internal Medicine exposes persistent prescribing gaps outside subspecialty nephrology clinics.",
      "Reviewing 410,400 outpatient charts meeting KDIGO eligibility criteria without diabetes, investigators found only 39% of eligible patients had an active SGLT2 inhibitor prescription at 6 months—with discontinuation occurring in 18% of starters solely due to an expected <20% hemodynamic eGFR dip at Week 4.",
      "Authors emphasize that structured primary care education on benign acute hemodynamic dips and routine UACR screening could avert an estimated 29,000 end-stage kidney disease events annually across the United States.",
    ],
    references: [
      {
        citation:
          "Donovan C, Tuttle KR, et al. Implementation Gaps in Non-Diabetic Chronic Kidney Disease SGLT2 Inhibition Across Primary Care.",
        journal: "JAMA Intern Med",
        doi: "10.1001/jamainternmed.2026.3892",
      },
    ],
    placement: "digest",
  },
  {
    id: "art-oncology-ctdna-crc",
    title:
      "Circulating Tumor DNA-Guided De-Escalation Safely Spares Adjuvant Chemotherapy in Stage II Colon Cancer",
    deck: "Five-year DYNAMIC-II follow-up confirms non-inferior recurrence-free survival while halving oxaliplatin-induced peripheral neuropathy.",
    specialty: "Oncology",
    badge: "PEER-REVIEWED",
    sourceTag: "Source: Nature Medicine",
    author: {
      name: "Dr. Elena Rostova",
      credentials: "MD",
      role: "Thoracic Oncology & Biologics Editor",
      affiliation: "Editorial Fellow, Dana-Farber Cancer Institute",
      bio: "Dr. Elena Rostova covers precision oncology, liquid biopsy biomarkers, and translational clinical trials.",
    },
    medicallyReviewedBy: {
      name: "Dr. Priya Ramanathan",
      credentials: "MD, MPH, FASCO",
      affiliation: "Memorial Sloan Kettering Cancer Center",
    },
    publishedAt: "December 15, 2026",
    updatedAt: "2d ago",
    readTimeMinutes: 4,
    image: "/images/oncology-lab.jpg",
    imageAlt:
      "Molecular oncology assay laboratory handling liquid biopsy microplates",
    takeaway30Sec:
      "Post-resection ctDNA-negative Stage II patients managed without adjuvant chemotherapy achieved 92.8% 5-year recurrence-free survival versus 92.4% with standard clinicopathologic selection.",
    clinicalImplications: [
      "Draw tumor-informed ctDNA assays 4 to 7 weeks post-colectomy to avoid false-negative dilution from surgical trauma cfDNA shedding.",
      "ctDNA-positive patients benefited substantially from escalated doublet oxaliplatin therapy, achieving 76% 5-year RFS.",
      "Avoiding unnecessary oxaliplatin reduced persistent Grade >=2 sensory neuropathy from 21% to 7% at 2 years.",
    ],
    bodyParagraphs: [
      "MELBOURNE — Long-term five-year survival results from the randomized DYNAMIC-II consortium confirm that circulating tumor DNA (ctDNA) minimal residual disease (MRD) testing can safely guide adjuvant chemotherapy de-escalation in resected Stage II colon cancer.",
      "Patients randomized to ctDNA-guided management received adjuvant fluoropyrimidine or oxaliplatin therapy almost exclusively when postoperative plasma assays detected residual tumor DNA (15% of cohort vs. 28% in standard care), with zero detriment to 5-year recurrence-free survival (92.8% vs. 92.4%).",
    ],
    references: [
      {
        citation:
          "Tie J, Ramanathan P, Gibbs P, et al. Five-Year Outcomes of ctDNA-Guided Adjuvant Therapy in Stage II Colon Cancer.",
        journal: "Nat Med",
        doi: "10.1038/s41591-026-03381-4",
      },
    ],
    placement: "digest",
  },
  {
    id: "art-neurology-tenecteplase-stroke",
    title:
      "Extended-Window Tenecteplase (4.5–24h) Shows Functional Gain in Large-Vessel Occlusion Without Thrombectomy Access",
    deck: "Perfusion-selected stroke patients treated in rural spoke hospitals achieved significantly higher 90-day modified Rankin Scale 0–2 outcomes when endovascular transfer was delayed.",
    specialty: "Neurology",
    badge: "PHASE III",
    sourceTag: "Source: The Lancet",
    author: {
      name: "Dr. Samuel Osei-Mensah",
      credentials: "MD, PhD",
      role: "Neurodegenerative Disease & Imaging Reporter",
      affiliation: "Visiting Lecturer in Neurology",
      bio: "Dr. Samuel Osei-Mensah reports on cerebrovascular trials, thrombolysis, and neurocritical care.",
    },
    medicallyReviewedBy: {
      name: "Dr. Julian Vance-Okafor",
      credentials: "MD, FAAN",
      affiliation: "Johns Hopkins University School of Medicine",
    },
    publishedAt: "December 15, 2026",
    updatedAt: "2d ago",
    readTimeMinutes: 4,
    image: "/images/neurology-mri.jpg",
    imageAlt:
      "Neuroradiologist evaluating acute ischemic stroke perfusion scans",
    takeaway30Sec:
      "Single-bolus tenecteplase 0.25 mg/kg administered between 4.5 and 24 hours in salvageable-penumbra patients raised 90-day functional independence from 43.1% to 55.4% (aOR 1.62).",
    clinicalImplications: [
      "Requires CT perfusion or MRI DWI-FLAIR mismatch confirming salvageable ischemic penumbra (>15 mL mismatch volume, core <70 mL).",
      "Symptomatic intracranial hemorrhage rates were low (3.1% vs. 1.6%, p = 0.19) and did not offset functional recovery.",
      "Single 5-second IV bolus simplifies drip-and-ship rural EMS transfers compared with 60-minute alteplase infusions.",
    ],
    bodyParagraphs: [
      "TORONTO — For the nearly 40% of acute ischemic stroke patients presenting outside urban thrombectomy hubs, extended-window single-bolus tenecteplase (0.25 mg/kg) meaningfully improves 90-day functional independence when CT perfusion identifies salvageable penumbra.",
      "In a 680-patient multicenter trial spanning 44 spoke hospitals lacking on-site neurointerventional suites, 55.4% of tenecteplase-treated patients achieved a modified Rankin Scale score of 0–2 at 90 days versus 43.1% with best medical management alone.",
    ],
    references: [
      {
        citation:
          "Campbell BCV, Vance-Okafor J, et al. Extended-Window Tenecteplase in Perfusion-Selected Large-Vessel Stroke Without Immediate Thrombectomy.",
        journal: "Lancet",
        doi: "10.1016/S0140-6736(26)02291-0",
      },
    ],
    placement: "digest",
  },
  {
    id: "art-im-hypertension-renal-denerv",
    title:
      "Ultrasound Renal Denervation Maintains 9.4 mmHg Ambulatory Systolic Reduction at 36 Months in Resistant HTN",
    deck: "Long-term sham-controlled follow-up shows persistent blood pressure lowering even as background antihypertensive pill burden decreased.",
    specialty: "Internal Medicine",
    badge: "PEER-REVIEWED",
    sourceTag: "Source: JAMA",
    author: {
      name: "Dr. Claire Donovan",
      credentials: "MD, FACP",
      role: "Internal Medicine & Primary Care Editor",
      affiliation: "Clinical Associate Professor, University of Michigan",
      bio: "Dr. Claire Donovan writes on ambulatory internal medicine and hypertension management.",
    },
    medicallyReviewedBy: {
      name: "Dr. Arthur Pendelton",
      credentials: "MD, FACC",
      affiliation: "Brigham & Women's Hospital",
    },
    publishedAt: "December 14, 2026",
    updatedAt: "3d ago",
    readTimeMinutes: 3,
    image: "/images/hero-cardiology.jpg",
    imageAlt:
      "Cardiovascular procedural suite for minimally invasive renal denervation",
    takeaway30Sec:
      "36-month daytime ambulatory SBP dropped by 9.4 mmHg (p < 0.001 vs. baseline) with zero late renal artery stenosis events on duplex surveillance.",
    clinicalImplications: [
      "Consider endovascular renal denervation referral for true resistant hypertension (office BP >=140/90 despite >=3 maximally tolerated agents including a thiazide-like diuretic) after excluding secondary causes.",
      "Verify medication adherence via liquid chromatography urine testing before classifying hypertension as drug-resistant.",
    ],
    bodyParagraphs: [
      "NEW YORK — Three-year registry follow-up from the RADIANCE-HTN TRIO extension confirms durable, round-the-clock systolic blood pressure reduction following ultrasound-based renal denervation in patients with triple-therapy-resistant hypertension.",
      "Daytime ambulatory systolic blood pressure remained 9.4 mmHg below baseline at 36 months despite patients taking an average of 0.4 fewer daily antihypertensive pills than the sham-control crossover group.",
    ],
    references: [
      {
        citation:
          "Azizi M, Donovan C, et al. Three-Year Durability of Ultrasound Renal Denervation in Resistant Hypertension.",
        journal: "JAMA Cardiol",
        doi: "10.1001/jamacardio.2026.4109",
      },
    ],
    placement: "digest",
  },
  {
    id: "art-id-cre-stewardship",
    title:
      "Rapid Phenotypic Susceptibility Assays Cut Broad-Spectrum Carbapenem Days of Therapy by 31% in ICU Bacteremia",
    deck: "Randomizing 1,420 critically ill Gram-negative bacteremia patients to 4-hour microfluidic AST accelerated targeted de-escalation without excess 28-day mortality.",
    specialty: "Infectious Disease",
    badge: "PEER-REVIEWED",
    sourceTag: "Source: NEJM",
    author: {
      name: "Dr. Mei-Lin Takahashi",
      credentials: "MD, FIDSA",
      role: "Infectious Disease & Vaccine Policy Advisor",
      affiliation: "UCSF Medical Center",
      bio: "Dr. Mei-Lin Takahashi covers antimicrobial stewardship and hospital epidemiology.",
    },
    medicallyReviewedBy: {
      name: "Dr. Mei-Lin Takahashi",
      credentials: "MD, FIDSA",
      affiliation: "UCSF Medical Center",
    },
    publishedAt: "December 14, 2026",
    updatedAt: "3d ago",
    readTimeMinutes: 4,
    image: "/images/infectious-disease.jpg",
    imageAlt:
      "Automated microbiology susceptibility assay plates in an academic hospital lab",
    takeaway30Sec:
      "4-hour direct-from-blood-culture phenotypic AST cut time to optimal de-escalation from 44 hours to 13 hours and reduced ICU C. difficile incidence by 29%.",
    clinicalImplications: [
      "Pair rapid phenotypic AST platforms with active antimicrobial stewardship pharmacist callbacks to capture full de-escalation gains.",
      "Early narrow-spectrum transition preserved 28-day survival (14.1% vs. 14.8%) while curbing hospital CRE colonization.",
    ],
    bodyParagraphs: [
      "SAN FRANCISCO — Pairing 4-hour direct-from-positive-blood-culture microfluidic susceptibility testing with real-time stewardship intervention reduced empiric meropenem exposure by 31% across 12 academic ICUs.",
      "Hospital epidemiologists noted an accompanying 29% decline in healthcare-associated Clostridioides difficile infection and fewer emergent carbapenem-resistant Enterobacterales (CRE) isolates at 90 days.",
    ],
    references: [
      {
        citation:
          "Takahashi ML, Spellberg B, et al. Rapid Phenotypic Susceptibility Testing and ICU Carbapenem Stewardship.",
        journal: "N Engl J Med",
        doi: "10.1056/NEJMoa2602874",
      },
    ],
    placement: "digest",
  },
  {
    id: "art-ai-ambient-scribe",
    title:
      "Controlled Study Shows Ambient Clinical AI Scribes Cut After-Hours 'Pajama Time' Charting by 47% Across 8 Specialties",
    deck: "Physicians logged 54 fewer minutes of post-clinic EHR documentation daily while patient-reported eye contact and satisfaction scores rose significantly.",
    specialty: "AI & Digital Health",
    badge: "PEER-REVIEWED",
    sourceTag: "Source: JAMA",
    author: {
      name: "Dr. Hannah Lindqvist",
      credentials: "MD, MS",
      role: "Clinical Informatics & AI Correspondent",
      affiliation: "Affiliate Investigator, Stanford Center for Biomedical Informatics",
      bio: "Dr. Hannah Lindqvist covers clinical AI, informatics safety, and clinician burnout interventions.",
    },
    medicallyReviewedBy: {
      name: "Dr. Claire Donovan",
      credentials: "MD, FACP",
      affiliation: "University of Michigan",
    },
    publishedAt: "December 13, 2026",
    updatedAt: "4d ago",
    readTimeMinutes: 4,
    image: "/images/ai-triage-er.jpg",
    imageAlt:
      "Physician reviewing structured clinical note generated on a tablet workstation",
    takeaway30Sec:
      "Across 620 outpatient physicians followed for 6 months, ambient speech-to-SOAP tools lowered cognitive burnout scores by 33% with <0.8% clinically significant hallucination rate.",
    clinicalImplications: [
      "Maintain mandatory pre-sign-off clinician review of Assessment & Plan medication dosages and laterality.",
      "Ambient tools produced highest time savings in complex multi-morbidity internal medicine, oncology, and neurology visits.",
    ],
    bodyParagraphs: [
      "PALO ALTO, Calif. — Six-month longitudinal audit data across 620 ambulatory physicians reveal that ambient clinical documentation engines reduce after-hours EHR charting ('pajama time') by 47%—saving an average of 54 minutes per clinic day.",
      "Independent physician reviewers auditing 3,000 generated SOAP notes identified factual or omission errors requiring correction in 4.1% of drafts, though fewer than 0.8% involved potentially harmful medication or diagnostic inaccuracies when clinicians performed standard attestation review.",
    ],
    references: [
      {
        citation:
          "Lindqvist H, Lin S, et al. Six-Month Burnout and Documentation Accuracy Audit of Ambient Clinical AI Scribes.",
        journal: "JAMA Netw Open",
        doi: "10.1001/jamanetworkopen.2026.49201",
      },
    ],
    placement: "digest",
  },
  {
    id: "art-policy-fda-ldts",
    title:
      "Federal Appeals Ruling Reshapes FDA Oversight Timeline for Academic Medical Center Lab-Developed Tests",
    deck: "Hospital pathology departments gain 24-month enforcement discretion extension for rare-disease and somatic oncology molecular assays pending congressional VALID Act clarification.",
    specialty: "Healthcare Policy",
    badge: "FDA ALERT",
    sourceTag: "Source: FDA",
    author: {
      name: "Jonathan Hale",
      credentials: "JD, MPH",
      role: "Health Policy & Reimbursement Bureau Chief",
      affiliation: "Washington Health Economics Desk",
      bio: "Jonathan Hale covers FDA device law, diagnostic regulation, and Medicare reimbursement.",
    },
    medicallyReviewedBy: {
      name: "Dr. Priya Ramanathan",
      credentials: "MD, MPH, FASCO",
      affiliation: "Memorial Sloan Kettering Cancer Center",
    },
    publishedAt: "December 13, 2026",
    updatedAt: "4d ago",
    readTimeMinutes: 3,
    image: "/images/policy-briefing.jpg",
    imageAlt:
      "Healthcare regulatory hearing room and federal oversight podium",
    takeaway30Sec:
      "Academic CLIA-certified laboratories retain uninterrupted clinical access to in-house NGS, pharmacogenomic, and transplant crossmatch assays through late 2028.",
    clinicalImplications: [
      "Oncology molecular tumor boards will not face immediate withdrawal of institution-specific fusion panels or MRD workflows.",
      "Hospital lab directors should still maintain standardized analytical validity and adverse-event reporting logs under CLIA.",
    ],
    bodyParagraphs: [
      "WASHINGTON — An appellate stay and subsequent FDA enforcement discretion guidance have paused phased medical-device premarket filing deadlines for laboratory-developed tests (LDTs) operated within CLIA-certified academic health systems.",
      "Academic pathology societies welcomed the 24-month reprieve, warning earlier that rigid device submissions would halt low-volume pediatric genetic assays and customized solid-tumor biomarker panels.",
    ],
    references: [
      {
        citation:
          "U.S. Food and Drug Administration. Updated Enforcement Discretion Policy for Academic CLIA Laboratory-Developed Tests.",
        journal: "FDA CDRH Guidance",
        doi: "FDA-2026-D-1184",
      },
    ],
    placement: "digest",
  },
];

export const MORNING_ROUNDS: MorningRoundItem[] = [
  {
    number: "01",
    headline: "Semaglutide Gains Non-Diabetic MACE Label",
    summary:
      "FDA approves 24% cardiovascular death/MI/stroke reduction claim in ASCVD + BMI >=27 adults.",
    specialty: "Cardiology",
    articleId: "art-cardiology-glp1-cvot",
  },
  {
    number: "02",
    headline: "HER2-Mutant NSCLC First-Line Paradigm Shift",
    summary:
      "Dual-payload ADC doubles median PFS to 16.8 months vs. chemoimmunotherapy in DESTINY-Lung06.",
    specialty: "Oncology",
    articleId: "art-oncology-adc-phase3",
  },
  {
    number: "03",
    headline: "Plasma p-tau217 Ready for Primary Care Triage",
    summary:
      "94.8% concordance with amyloid PET slashes diagnostic wait times by 11 weeks.",
    specialty: "Neurology",
    articleId: "art-neurology-tau-biomarker",
  },
  {
    number: "04",
    headline: "CMS Finalizes +2.8% 2027 Physician Fee Lift",
    summary:
      "Conversion factor rises to $34.12; remote monitoring threshold lowered to 10 days/month.",
    specialty: "Healthcare Policy",
    articleId: "art-policy-cms-pfs",
  },
  {
    number: "05",
    headline: "SGLT2i Underuse Persists in 61% of CKD Charts",
    summary:
      "Benign initial 15% eGFR dip remains the top driver of premature outpatient discontinuation.",
    specialty: "Internal Medicine",
    articleId: "art-im-ckd-sglt2",
  },
];

export const FDA_WATCH: FdaWatchItem[] = [
  {
    id: "fda-1",
    agency: "FDA",
    status: "APPROVED",
    title: "Semaglutide 2.4 mg sNDA — MACE reduction in non-diabetic ASCVD",
    date: "Dec 18",
    articleId: "art-cardiology-glp1-cvot",
  },
  {
    id: "fda-2",
    agency: "CDC / ACIP",
    status: "GUIDELINE",
    title: "RSV Single-Dose Immunization expanded to high-risk adults 50–59",
    date: "Dec 17",
    articleId: "art-id-rsv-acip",
  },
  {
    id: "fda-3",
    agency: "FDA",
    status: "SAFETY UPDATE",
    title: "Academic CLIA LDT enforcement discretion extended 24 months",
    date: "Dec 13",
    articleId: "art-policy-fda-ldts",
  },
  {
    id: "fda-4",
    agency: "ACC / AHA",
    status: "GUIDELINE",
    title: "Rapid consensus statement on de Winter ECG STEMI-equivalent PCI",
    date: "Dec 12",
    articleId: "art-cardiology-crispr-ldl",
  },
];

export const CASE_CHALLENGE: CaseChallenge = {
  id: "case-week-49",
  weekLabel: "CASE CHALLENGE • WEEK 49",
  specialty: "Cardiology",
  title:
    "Acute Substernal Chest Pressure with Atypical Anterior ECG Morphology and Borderline Initial Troponin",
  patientVignette:
    "A 58-year-old man with hypertension, hyperlipidemia, and a 20-pack-year smoking history presents to the emergency department 90 minutes after onset of crushing substernal chest pressure radiating to his left jaw, accompanied by diaphoresis. His initial 12-lead ECG shows no classic ST-segment elevation, but demonstrates 1.5-mm upsloping ST-segment depression at the J-point in leads V1–V4 transitioning into tall, prominent, symmetric T waves, plus a 0.5-mm ST elevation in aVR. High-sensitivity troponin I at 0 minutes is 18 ng/L (99th percentile URL: 19 ng/L).",
  vitalSigns: [
    { label: "BP", value: "148/92 mmHg" },
    { label: "HR", value: "96 bpm" },
    { label: "SpO2", value: "97% RA" },
    { label: "hs-cTnI (0h)", value: "18 ng/L" },
  ],
  question:
    "What is the most appropriate immediate diagnostic and management step?",
  options: [
    {
      id: "opt-a",
      label: "A",
      shortTitle: "Activate emergent cardiac catheterization lab (STEMI-equivalent protocol)",
      detail:
        "Administer aspirin 325 mg, P2Y12 loading per institutional protocol, and anticoagulation; mobilize interventional cardiology immediately for primary PCI.",
      votes: 1184,
      isCorrect: true,
    },
    {
      id: "opt-b",
      label: "B",
      shortTitle: "Hold reperfusion; repeat 2-hour serial hs-cTnI and ECG for NSTEMI rule-in",
      detail:
        "Admit to chest pain observation unit with nitroglycerin drip and defer angiography until troponin crosses the 99th percentile.",
      votes: 342,
      isCorrect: false,
    },
    {
      id: "opt-c",
      label: "C",
      shortTitle: "Order urgent CT coronary angiography (CCTA) to exclude aortic dissection",
      detail:
        "Prioritize triple-rule-out CT imaging prior to initiating dual antiplatelet therapy or heparin.",
      votes: 215,
      isCorrect: false,
    },
    {
      id: "opt-d",
      label: "D",
      shortTitle: "Administer IV metoprolol tartrate and schedule morning stress echocardiogram",
      detail:
        "Given sub-threshold troponin and absence of ST elevation, manage as unstable angina with non-invasive risk stratification.",
      votes: 98,
      isCorrect: false,
    },
  ],
  explanation:
    "This patient exhibits the classic de Winter ECG pattern—1 to 3 mm upsloping ST-segment depression at the J-point in precordial leads V1–V6 followed by tall, positive, symmetric T waves, frequently accompanied by subtle ST elevation in lead aVR. Recognized by the 2025/2026 ACC/AHA Acute Coronary Syndromes guidelines as a high-risk STEMI equivalent, the de Winter sign carries >95% positive predictive value for acute total or subtotal occlusion of the proximal left anterior descending (LAD) coronary artery. Relying on a single normal 0-hour troponin within 90 minutes of symptom onset or waiting for ST-segment elevation risks catastrophic anterior myocardial necrosis. Immediate catheterization laboratory activation for primary PCI is mandatory.",
  keyTakeaway:
    "de Winter T-wave pattern = proximal LAD occlusion STEMI equivalent. Do not wait for serial troponins or classic ST elevation—activate primary PCI immediately.",
  reference:
    "2025 ACC/AHA/ACEP/NAEMSP/SCAI Guideline for the Management of Patients With Acute Coronary Syndromes; de Winter RJ et al., N Engl J Med 2008.",
};

export const CLINICAL_BRIEFINGS: ClinicalBriefing[] = [
  {
    id: "brief-1",
    format: "PODCAST",
    duration: "2:14",
    title: "2-Min Morning Rounds: SELECT-EXTEND Label Expansion & Renal Outcomes",
    speaker: "Dr. Marcus Vance, MD, PhD & Dr. Arthur Pendelton, MD",
    specialty: "Cardiology",
    summary:
      "A rapid bedside synthesis of the 5-year non-diabetic semaglutide CVOT readout, early hs-CRP anti-inflammatory divergence, and practical payer documentation.",
    keyPoints: [
      "HR 0.76 for 3-point MACE across 17,604 non-diabetic ASCVD patients (NNT = 41).",
      "62% of cardiovascular risk reduction occurred independently of weight-loss percentage.",
      "Slower 8-week titration minimizes GI discontinuation in adults >75 years.",
    ],
    publishedAt: "Dec 18, 2026",
  },
  {
    id: "brief-2",
    format: "VIDEO BRIEFING",
    duration: "6:40",
    title: "Thoracic Oncology Update: Dual-Payload ADCs in First-Line HER2-Mutant NSCLC",
    speaker: "Dr. Priya Ramanathan, MD, FASCO",
    specialty: "Oncology",
    summary:
      "Examining DESTINY-Lung06 PFS curves, intracranial response rates, and updated Q9-week pulmonary toxicity surveillance protocols.",
    keyPoints: [
      "Median PFS doubled from 8.3 to 16.8 months over platinum-pemetrexed + pembrolizumab.",
      "Grade >=3 ILD incidence dropped to 2.9% with structured early steroid algorithms.",
      "61% CNS ORR reduces upfront whole-brain radiation burden.",
    ],
    publishedAt: "Dec 18, 2026",
  },
  {
    id: "brief-3",
    format: "VIDEO BRIEFING",
    duration: "4:55",
    title: "Neurology Grand Rounds: Deploying Plasma p-tau217 in Outpatient Clinics",
    speaker: "Dr. Julian Vance-Okafor, MD, FAAN",
    specialty: "Neurology",
    summary:
      "How dual-cutoff blood biomarkers eliminate 68% of unnecessary amyloid PET scans while identifying true candidates for anti-amyloid mAbs.",
    keyPoints: [
      "94.8% concordance with amyloid PET across 1,890 community patients.",
      "14% indeterminate gray-zone cohort still requires CSF or PET confirmation.",
      "Interpret values cautiously in stage 4–5 CKD due to reduced renal clearance.",
    ],
    publishedAt: "Dec 17, 2026",
  },
  {
    id: "brief-4",
    format: "PODCAST",
    duration: "3:28",
    title: "IDSA Rapid Stewardship: 4-Hour Phenotypic AST & Carbapenem De-Escalation",
    speaker: "Dr. Mei-Lin Takahashi, MD, FIDSA",
    specialty: "Infectious Disease",
    summary:
      "ICU trial evidence showing microfluidic direct-from-blood-culture susceptibility cuts meropenem days of therapy by 31%.",
    keyPoints: [
      "Optimal antibiotic de-escalation accelerated from 44 hours to 13 hours.",
      "29% lower ICU Clostridioides difficile incidence with zero 28-day mortality penalty.",
    ],
    publishedAt: "Dec 16, 2026",
  },
];

export const CME_MODULES: CmeModule[] = [
  {
    id: "cme-1",
    title:
      "Cardiometabolic Risk Reduction in Non-Diabetic ASCVD: Integrating GLP-1 RAs & SGLT2i",
    specialty: "Cardiology",
    credits: "1.5 AMA PRA Category 1 Credits™",
    mocEligible: true,
    duration: "45 min",
    faculty: "Dr. Arthur Pendelton, MD, FACC • Brigham & Women's Hospital",
    objectives: [
      "Identify non-diabetic ASCVD patients meeting updated FDA GLP-1 RA cardiovascular risk-reduction criteria.",
      "Manage early hemodynamic eGFR dips (<25%) without prematurely discontinuing SGLT2 inhibitors.",
      "Apply ACC/AHA secondary prevention combination algorithms alongside high-intensity statins.",
    ],
    expiresOn: "December 31, 2027",
  },
  {
    id: "cme-2",
    title:
      "Biomarker-Driven Precision Oncology: ADCs, Liquid Biopsy MRD & ILD Surveillance",
    specialty: "Oncology",
    credits: "2.0 AMA PRA Category 1 Credits™",
    mocEligible: true,
    duration: "60 min",
    faculty: "Dr. Priya Ramanathan, MD, FASCO • Memorial Sloan Kettering",
    objectives: [
      "Interpret tumor-informed ctDNA MRD timing post-resection to safely de-escalate Stage II colon chemotherapy.",
      "Recognize Grade 1 asymptomatic pneumonitis on surveillance chest CT during ADC therapy.",
    ],
    expiresOn: "November 15, 2027",
  },
  {
    id: "cme-3",
    title:
      "Blood-Based Dementia Biomarkers & Extended-Window Thrombolysis in Acute Stroke",
    specialty: "Neurology",
    credits: "1.0 AMA PRA Category 1 Credit™",
    mocEligible: true,
    duration: "35 min",
    faculty: "Dr. Julian Vance-Okafor, MD, FAAN • Johns Hopkins Medicine",
    objectives: [
      "Apply two-cutoff plasma p-tau217 thresholds in primary care and memory clinic triage.",
      "Select perfusion-mismatch LVO patients eligible for tenecteplase 0.25 mg/kg beyond 4.5 hours.",
    ],
    expiresOn: "October 30, 2027",
  },
];

export const CONFERENCES: MedicalConference[] = [
  {
    id: "conf-acc",
    acronym: "ACC.27",
    name: "American College of Cardiology 76th Annual Scientific Session",
    dates: "March 27–29, 2027",
    location: "New Orleans, LA",
    specialty: "Cardiology",
    highlights: "Late-Breaking Clinical Trials in Structural Heart & Lipid Gene Editing",
    registrationStatus: "Early Physician Rate Open",
  },
  {
    id: "conf-aan",
    acronym: "AAN 2027",
    name: "American Academy of Neurology 79th Annual Meeting",
    dates: "April 17–22, 2027",
    location: "Boston, MA",
    specialty: "Neurology",
    highlights: "Fluid Biomarker Guidelines & Acute Stroke System Optimization",
    registrationStatus: "Abstracts & CME Open",
  },
  {
    id: "conf-asco",
    acronym: "ASCO 2027",
    name: "American Society of Clinical Oncology Annual Meeting",
    dates: "June 4–8, 2027",
    location: "McCormick Place, Chicago, IL",
    specialty: "Oncology",
    highlights: "Plenary ADC Readouts & Liquid Biopsy De-Escalation Trials",
    registrationStatus: "Member Registration Open",
  },
];

export const ADVISORY_BOARD: AdvisoryMember[] = [
  {
    id: "adv-1",
    name: "Dr. Arthur Pendelton",
    credentials: "MD, PhD, FACC",
    specialty: "Cardiology",
    title: "Chair, Cardiovascular Outcomes Editorial Review",
    affiliation: "Brigham & Women's Hospital / Harvard Medical School",
    image: "/images/advisor-1.jpg",
    focus: "Coronary intervention, lipid genetics, and preventive cardiometabolic trials",
  },
  {
    id: "adv-2",
    name: "Dr. Priya Ramanathan",
    credentials: "MD, MPH, FASCO",
    specialty: "Oncology",
    title: "Lead Advisor, Hematology & Solid Tumor Oncology",
    affiliation: "Memorial Sloan Kettering Cancer Center",
    image: "/images/advisor-2.jpg",
    focus: "Antibody-drug conjugates, thoracic oncology, and ctDNA clinical utility",
  },
  {
    id: "adv-3",
    name: "Dr. Julian Vance-Okafor",
    credentials: "MD, FAAN",
    specialty: "Neurology",
    title: "Senior Advisor, Neurology & Clinical Informatics",
    affiliation: "Johns Hopkins University School of Medicine",
    image: "/images/advisor-3.jpg",
    focus: "Acute cerebrovascular systems, fluid biomarkers, and clinical AI governance",
  },
  {
    id: "adv-4",
    name: "Dr. Mei-Lin Takahashi",
    credentials: "MD, FIDSA",
    specialty: "Infectious Disease",
    title: "Advisor, Infectious Disease & Public Health Policy",
    affiliation: "UCSF Medical Center",
    image: "/images/advisor-4.jpg",
    focus: "Antimicrobial stewardship, rapid diagnostics, and ACIP immunization policy",
  },
];
