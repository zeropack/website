import type { Article } from "../../types";

// ZP-GLOBAL-2026-014. Canonical research, draft and Final Publication QA verified 17 Dec 2026.
export const reviewCustomPackagingSupplierScorecard: Article = {
  slug: "review-custom-packaging-supplier-scorecard",
  title: "How to Review a Custom Packaging Supplier: A Buyer Performance Scorecard",
  metaTitle: "How to Review a Custom Packaging Supplier: A Buyer Performance Scorecard",
  category: "Custom packaging & operations",
  description: "Build an evidence-linked scorecard for a custom packaging supplier using delivery, quality, change-control and issue records without relying on universal weights.",
  publishedAt: "2026-12-17",
  dateModified: "2026-12-17",
  market: "GLOBAL",
  jurisdiction: ["Global"],
  topics: ["Custom packaging", "Supplier performance", "Supplier scorecard", "Procurement", "Quality management"],
  heroImage: "https://gwra1fss97zwjqtb.public.blob.vercel-storage.com/articles/ZP-GLOBAL-2026-014/hero-web.png",
  heroAlt: "Plain flexible mailers, an open shipping carton, a digital caliper and a blank supplier scorecard arranged on a clean worktable.",
  heroWidth: 1672,
  heroHeight: 941,
  hideGuidePromo: true,
  primaryKeyword: "packaging supplier scorecard",
  secondaryKeywords: ["custom packaging supplier review", "supplier performance scorecard", "packaging supplier KPIs", "supplier evaluation template", "packaging quality scorecard"],
  relatedSlugs: ["compare-custom-packaging-quotes", "check-custom-packaging-delivery", "supplier-corrective-action-custom-packaging", "control-packaging-changes-repeat-orders"],
  answerBox: "Review a custom packaging supplier against the requirements and records that apply to the orders in scope. Keep the agreed requirement, observed result, evidence, context and authorised decision separate. Use quantitative measures where data is reliable, qualitative findings where judgement is necessary, and explicit not-applicable or not-enough-data states instead of invented numbers. A scorecard supports a decision; it does not replace the order, contract, specification, inspection or corrective-action record.",
  keyTakeaways: [
    "Define the review scope before calculating anything.",
    "Link each measure to an agreed requirement and evidence source.",
    "Separate supplier performance from buyer-approved changes and buyer-side delays.",
    "Do not convert missing data into a zero or a pass.",
    "Review critical requirements before looking at a composite score.",
    "Record the authorised decision and next action separately from the score."
  ],
  cta: {
    title: "Need a clearer baseline for a repeat custom packaging order?",
    text: "Zero Pack can help you define the packaging type, dimensions, artwork, quantity, packing and delivery inputs for a custom mailer project.",
    links: [{ label: "Discuss custom mailers", href: "/custom-compostable-mailers/#quoteform", variant: "primary" }]
  },
  sections: [
    {
      id: "when-useful",
      heading: "When is a supplier scorecard useful?",
      paragraphs: [
        "A scorecard can help when a buyer has completed enough relevant orders to review a pattern rather than one isolated event. It may support a renewal review, future-work allocation, an improvement discussion or a decision about whether a supplier remains approved for a defined packaging scope.",
        "It is not automatically useful for every purchase. A one-off order, a new supplier with no completed delivery, or a project that changed substantially may not provide comparable evidence. Record that limitation rather than manufacturing a percentage.",
        "Name the supplier, packaging family, site or production route where relevant, order or lot range, review period and evidence cut-off date. Do not assume performance for one mailer construction proves performance for every packaging format."
      ]
    },
    {
      id: "agreed-requirement",
      heading: "Start with the agreed requirement",
      paragraphs: [
        "A scorecard is only as clear as its comparison basis. For each measure, identify the document or decision that defines expected performance.",
        "The source may be the accepted quote, purchase order, contract, released specification, approved artwork, agreed production schedule or approved change record. If the expected date, quality criterion or response step was never agreed, label that gap. Do not invent a target after seeing the result.",
        "The ISO/IAF guidance on external providers emphasises defined criteria, performance monitoring, verification and risk-based controls. For a packaging buyer, that means checking performance against the actual packaging requirement rather than rating a supplier on general impressions."
      ]
    },
    {
      id: "five-lenses",
      heading: "Keep five review lenses separate",
      numberedList: [
        "Requirement — what the accepted record said should happen.",
        "Result — what happened for the orders in scope.",
        "Evidence — the records that support the result.",
        "Context — approved changes, exceptions and buyer-side factors that affect interpretation.",
        "Decision — the authorised conclusion and next action after review."
      ],
      afterListParagraphs: ["This prevents an observation from becoming a verdict without evidence. It also stops a late buyer approval, approved schedule revision or changed specification from being counted automatically as supplier failure."]
    },
    {
      id: "scorecard-fields",
      heading: "The 12-field buyer scorecard",
      numberedList: [
        "Review reference — stable record number, owner and review date.",
        "Scope — supplier, packaging family, production site or route, orders or lots and review period.",
        "Requirement sources — accepted quote, order, contract, specification, artwork, schedule and approved changes.",
        "Measures — only the delivery, quality, service, change-control or commercial measures relevant to the scope.",
        "Calculation rule — numerator, denominator, exclusions, time basis and rounding rule for each quantitative measure.",
        "Evidence sources — receipt records, inspection decisions, discrepancy logs, corrective-action records, change records and communications.",
        "Result state — measured result, qualitative finding, not applicable or not enough data.",
        "Context and exclusions — approved changes, buyer-caused delays, cancelled lines, freight events or other documented conditions.",
        "Critical requirements — any requirement that must be reviewed separately and must not be hidden by an average.",
        "Trend and recurrence — direction over comparable periods and whether a similar issue repeated.",
        "Review outcome — continue, continue with actions, limit scope, hold new work, reassess or another authorised decision.",
        "Action record — owner, due point, evidence required, review trigger and closure status."
      ]
    },
    {
      id: "choose-measures",
      heading: "Choose measures from the evidence you actually have",
      paragraphs: [
        "A balanced review may combine hard data and soft evidence. NIST describes supplier scorecards as a mix of quantitative and qualitative information and says measures should be tailored by vendor. UK Government contract-management principles similarly distinguish hard KPI data from softer relationship measures.",
        "Possible packaging measures include:"
      ],
      bullets: [
        "Delivery against the agreed milestone.",
        "Accepted quantity against the agreed order or tolerance, where a tolerance exists.",
        "Inspection decisions against the released specification.",
        "Repeat discrepancies by packaging family or feature.",
        "Closure and effectiveness of agreed corrective actions.",
        "Response to controlled specification, artwork or material changes.",
        "Accuracy and completeness of order, packing and traceability records.",
        "Communication against an agreed escalation or approval process."
      ],
      afterListParagraphs: ["These are examples, not a universal scorecard. A measure is useful only when its requirement, evidence and calculation are clear."]
    },
    {
      id: "result-states",
      heading: "Use four result states",
      bullets: [
        "Measured result — use when the evidence and calculation basis are reliable. Show the inputs so another reviewer can reproduce the result.",
        "Qualitative finding — use when evidence requires judgement. Name the evidence and use a defined description rather than an unexplained feeling score.",
        "Not applicable — use when a measure genuinely does not apply to the scope. Exclude it according to the recorded calculation rule.",
        "Not enough data — use when the measure applies but records cannot support a reliable conclusion. Do not treat missing data as zero, full credit or not applicable."
      ]
    },
    {
      id: "critical-issue",
      heading: "Do not let the total score hide a critical issue",
      paragraphs: [
        "A weighted total can summarise several measures, but it can also allow strong results in low-risk areas to offset a serious failure.",
        "Review critical requirements before the total. Examples might include use of released artwork, an unauthorised material substitution or a traceability requirement. Whether a result triggers a hold, remedy or escalation depends on the governing records and authorised process; the scorecard does not decide that by itself.",
        "If weights are used, define them before interpreting the period’s results. Record how not-applicable and missing-data measures affect the denominator. Do not change weights after seeing the scores merely to favour a preferred conclusion."
      ]
    },
    {
      id: "context-trends",
      heading: "Separate context, cause and trend",
      paragraphs: [
        "A late arrival is not automatically a supplier-caused late delivery. Check the agreed milestone and any approved change. A specification released late by the buyer, a changed quantity, an incomplete artwork approval or a buyer-requested hold can alter the applicable baseline.",
        "Record those facts as context. Do not erase the original result, but do not attribute cause without evidence. The City of London scorecard example includes internal contract-management performance, a useful reminder that supplier outcomes can depend on buyer-side handover, documentation and milestone control.",
        "A single event may require containment or corrective action without establishing a trend. Compare only periods with a sufficiently consistent scope and calculation basis. If the packaging, supplier site, process, packed product or route changes materially, document whether old and new periods remain comparable."
      ]
    },
    {
      id: "worked-example",
      heading: "Worked hypothetical example",
      paragraphs: [
        "A buyer reviews four repeat orders of one printed mailer specification. Three arrived against the agreed milestone. The fourth arrived after the original date, but the buyer had approved an artwork revision and a revised delivery date before production.",
        "The scorecard records three orders against their original milestones and the fourth against the approved revised milestone. Receiving records show that all four orders used the released artwork. One inspection identified a closure issue; the supplier contained the affected stock, completed an agreed corrective action and the next comparable order showed no recurrence.",
        "The buyer records delivery against each applicable agreed date, four released-version matches, one corrective action with effectiveness evidence, and not enough data for one traceability record. The outcome is to continue with an action to standardise receiving evidence and review after the next two comparable orders.",
        "No universal percentage, weight or pass mark is implied. This is not a Zero Pack supplier rating, contract interpretation, tolerance, warranty, liability decision or recommendation."
      ]
    },
    {
      id: "owned-decision",
      heading: "Turn the review into an owned decision",
      paragraphs: [
        "A score is not the finish line. Record who reviewed the evidence, the authorised outcome, any action owner and the event that will reopen the review.",
        "Possible outcomes may include continuing normally, continuing with a defined improvement action, limiting approval to a specific packaging scope, holding new work pending evidence, or reassessing after a change. The available choices and consequences depend on the buyer’s accepted records and authority.",
        "Share relevant findings with the supplier through the agreed process. Keep the discussion tied to evidence and future control rather than using the scorecard as an unexplained penalty."
      ]
    },
    {
      id: "does-not-replace",
      heading: "What this scorecard does not replace",
      paragraphs: [
        "The scorecard does not replace the accepted quotation, purchase order, contract, approved packaging specification, artwork proof, sample approval, inspection record, discrepancy record, corrective-action record, technical assessment or any required legal review.",
        "It does not create a universal delivery target, quality threshold, sample size, tolerance, review frequency, remedy, warranty, liability, termination right or future-performance guarantee. Those matters follow the actual accepted records and authorised commercial process."
      ]
    },
    {
      id: "sources",
      heading: "Sources and further reading",
      bullets: [
        "[NIST MEP — How Small Manufacturers Can Develop Risk Management Strategies for their Supply Chains](https://www.nist.gov/feature-stories/how-small-manufacturers-can-develop-risk-management-strategies-their-supply-chains)",
        "[ISO/IAF Auditing Practices Group — External Providers](https://committee.iso.org/files/live/sites/tc176/files/PDF%20APG%20New%20Disclaimer%2012-2023/ISO-TC%20176-TF_APG-ExternalProviders.pdf)",
        "[UK Government Commercial Function — Contract management principles](https://www.gov.uk/government/publications/commercial-capability-contract-management-standards/contract-management-principles)",
        "[City of London Corporation — Information for suppliers and Performance Scorecard](https://www.cityoflondon.gov.uk/supporting-businesses/tenders-and-procurement/supplier-information)"
      ]
    }
  ],
  faqs: [
    { question: "Does every packaging supplier need a scorecard?", answer: "No. Use one when the review supports a real decision and the scope has enough relevant evidence. A one-off or materially changed project may need a different review." },
    { question: "How often should a packaging supplier be reviewed?", answer: "There is no universal review frequency. Choose a period or event tied to supply risk, accepted records, order pattern and available evidence." },
    { question: "Which packaging supplier KPIs should I use?", answer: "Use measures linked to the accepted requirements and risks for the packaging scope. Delivery, specification conformity, change control, issue response and record accuracy may be relevant, but none is automatically required for every supplier." },
    { question: "Should missing data receive a zero score?", answer: "No. Record not enough data and identify the missing record, owner and review trigger. A zero may misstate performance, while full credit may hide a control gap." },
    { question: "Can a high total score override a critical packaging issue?", answer: "Not automatically. Review critical requirements separately. The accepted records and authorised process determine the consequence of a critical result." },
    { question: "Does a supplier scorecard prove breach or justify termination?", answer: "No. It is a management record, not a legal conclusion. Contractual rights, remedies and decisions depend on the actual agreement, facts and authorised advice." }
  ]
};
