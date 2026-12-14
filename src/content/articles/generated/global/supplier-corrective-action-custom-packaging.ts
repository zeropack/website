import type { Article } from "../../types";

// ZP-GLOBAL-2026-012. Verified against the canonical Drive research and draft on 15 Dec 2026.
export const supplierCorrectiveActionCustomPackaging: Article = {
  slug: "supplier-corrective-action-custom-packaging",
  title: "How to Write a Supplier Corrective Action Request for Custom Packaging: A Buyer Template",
  metaTitle: "Supplier Corrective Action Request for Custom Packaging",
  category: "Custom packaging & operations",
  description: "Use this buyer template to document a packaging discrepancy, containment, cause investigation, corrective action and effectiveness check.",
  publishedAt: "2026-12-15",
  dateModified: "2026-12-15",
  market: "GLOBAL",
  jurisdiction: ["Global"],
  topics: ["Custom packaging", "Supplier quality", "Corrective action", "Root cause analysis", "Packaging inspection"],
  heroImage: "https://gwra1fss97zwjqtb.public.blob.vercel-storage.com/articles/ZP-GLOBAL-2026-012/hero-web.png",
  heroAlt: "Packaging buyer documenting an open-seam issue on a plain mailer with blank evidence cards and a corrective-action form.",
  heroWidth: 1672,
  heroHeight: 941,
  hideGuidePromo: true,
  primaryKeyword: "supplier corrective action request packaging",
  secondaryKeywords: ["packaging corrective action template", "supplier quality packaging issue", "packaging root cause analysis", "custom packaging nonconformance"],
  relatedSlugs: ["check-custom-packaging-delivery", "test-custom-mailer-sample-before-production", "custom-packaging-specification-sheet"],
  answerBox: "A useful supplier corrective action request identifies the affected order and packaging revision, describes the discrepancy with objective evidence, records containment separately from final disposition, asks for an evidence-supported cause analysis, assigns action owners and dates, and defines how effectiveness will be checked. Do not prescribe a contractual remedy or universal deadline unless it is supported by the accepted order and terms.",
  keyTakeaways: [
    "Describe the requirement and observation before discussing cause.",
    "Keep containment, correction and corrective action as separate records.",
    "Tie evidence to order, revision, lot and sample identifiers.",
    "Ask what evidence supports the proposed root cause.",
    "Assign every action an owner and implementation date.",
    "Close only after implementation and an agreed effectiveness check."
  ],
  cta: {
    title: "Need a clearer custom packaging specification?",
    text: "Zero Pack can help you define format, dimensions, artwork, quantity, packing and delivery inputs for a custom mailer project.",
    links: [{ label: "Discuss custom mailers", href: "/custom-compostable-mailers/#quoteform", variant: "primary" }]
  },
  sections: [
    {
      id: "when-to-use",
      heading: "When to use a corrective action request",
      paragraphs: [
        "Not every issue needs a formal supplier corrective action request. A one-off question may be resolved through an ordinary supplier conversation or receipt record. Consider a controlled request when an issue is repeated, affects a critical agreed characteristic, crosses multiple lots or shipments, reveals a process-control gap, or cannot be safely closed by correcting the visible units alone.",
        "Use the risk, scope, history and accepted supplier process to decide. The request should support investigation; it should not prejudge cause, liability, breach or final remedy."
      ]
    },
    {
      id: "five-ideas",
      heading: "Keep five ideas separate",
      numberedList: [
        "Observation — what was seen or measured.",
        "Containment — how potentially affected stock or activity is kept identifiable while facts are checked.",
        "Correction — what restores the affected item or record now.",
        "Corrective action — what changes the causal condition to reduce recurrence.",
        "Effectiveness check — evidence that the implemented change worked over the defined review scope."
      ],
      afterListParagraphs: [
        "ASQ describes root-cause analysis as methods used to uncover causes, solve problems and prevent recurrence. NIST distinguishes corrective action from a simple correction by its focus on the cause and recurrence."
      ]
    },
    {
      id: "template",
      heading: "The 16-field supplier corrective action request",
      numberedList: [
        "Request identity — SCAR or issue reference, date, buyer owner and supplier contact.",
        "Commercial record — purchase order, order acknowledgement or other accepted reference.",
        "Item identity — buyer SKU, supplier item code, packaging format and description.",
        "Controlled revision — specification, drawing, artwork and proof identifiers.",
        "Delivery identity — receipt date, delivery note, quantity and unit of measure.",
        "Traceability — available lot, batch, carton, pallet, roll or production identifiers.",
        "Requirement — the exact agreed characteristic and source record.",
        "Observation — measured or visible result, with units and method.",
        "Evidence — photos, measurements, sample locations, instrument or method and original receipt record.",
        "Known scope — affected and potentially affected quantities or locations, without unsupported extrapolation.",
        "Immediate containment — who controls the identified stock and what remains unavailable pending decision.",
        "Correction or disposition status — clearly marked pending until authorised where no decision exists.",
        "Cause investigation — requested evidence, method and responsible supplier owner.",
        "Corrective action plan — action, owner, target date and controlled documents or process steps affected.",
        "Effectiveness plan — what later evidence will show whether recurrence was reduced over the agreed scope.",
        "Closure record — approver, evidence reviewed, residual actions and closure date."
      ]
    },
    {
      id: "problem-statement",
      heading: "Write a measurable problem statement",
      paragraphs: [
        "Lead with the requirement and observation. “Seal open on 3 of 20 checked units from carton 4, assessed using the approved closure check” is more useful than “poor seals”. Include the approved reference, sample location, method, timing and photos.",
        "Do not present a sample result as the defect rate for the whole delivery unless the agreed sampling and statistical basis support that conclusion. State the inspected scope exactly."
      ]
    },
    {
      id: "containment",
      heading: "Contain first without deciding cause",
      paragraphs: [
        "Keep potentially affected stock identifiable and record who controls it. Separate shipping damage from production conformance, and separate immediate correction from the investigation into recurrence.",
        "A Hold is a containment state. It is not automatically a rejection, admission of liability or contractual remedy. Do not destroy, return, rework, debit or use stock until the authorised decision follows the accepted process and terms."
      ]
    },
    {
      id: "cause-analysis",
      heading: "Ask for evidence-supported cause analysis",
      paragraphs: [
        "“Operator error” or “supplier error” may label a person or party without explaining the process condition that allowed the issue. Ask what evidence supports the proposed cause, whether the condition can explain the observations, and whether similar items, lots or process steps could be affected.",
        "The investigation method can be proportionate to the problem. A simple documented cause chain may be enough for a narrow issue; a cross-functional method may be appropriate for a repeated or complex issue. Do not require one named technique universally."
      ]
    },
    {
      id: "owned-actions",
      heading: "Turn causes into owned actions",
      paragraphs: [
        "For each accepted cause, record the action, owner, implementation date and affected process or controlled document. “Retrain staff” is incomplete if the underlying instruction, fixture, inspection point, system rule or information flow remains unchanged.",
        "Keep interim correction and permanent corrective action visible as separate rows. If the supplier proposes no corrective action, record the evidence and authorised reason rather than treating a blank field as closure."
      ]
    },
    {
      id: "effectiveness",
      heading: "Define effectiveness before closure",
      paragraphs: [
        "Implementation is not the same as effectiveness. Define the evidence and review point before closing the request: for example, named checks across agreed subsequent lots, records from a changed process step, or a repeat measurement using the same controlled method.",
        "The review window and acceptance basis must fit the actual risk, production cadence and accepted supplier process. There is no universal number of shipments or days."
      ]
    },
    {
      id: "worked-example",
      heading: "Worked hypothetical example",
      paragraphs: [
        "A buyer receives custom printed mailers and documents a closure issue in samples from two identified cartons. The buyer records the order, specification and proof revisions, sample locations, observations and photos, then holds only the identifiable potentially affected scope while the agreed owner reviews it.",
        "The supplier traces the issue to a setup instruction that omitted a verified process setting after a changeover. Immediate sorting corrects the affected stock; the corrective action updates the setup instruction, requires a recorded first-off check and assigns an owner. The parties define an effectiveness check using the agreed closure method on identified subsequent production.",
        "This example is illustrative. It is not a Zero Pack inspection plan, tolerance, supplier procedure, warranty, liability decision, response deadline or remedy."
      ]
    },
    {
      id: "sources",
      heading: "Sources and further reading",
      bullets: [
        "[ASQ — Root Cause Analysis](https://asq.org/quality-resources/root-cause-analysis)",
        "[ASQ — Quality Glossary](https://asq.org/quality-resources/quality-glossary/)",
        "[NIST — Corrective action glossary](https://www.nist.gov/glossary-term/42361)",
        "[ISO — The process approach in ISO 9001](https://www.iso.org/files/live/sites/isoorg/files/archive/pdf/en/iso9001-2015-process-appr.pdf)",
        "[NIST — Quality Management System Guide 04](https://www.nist.gov/system/files/documents/2021/05/14/Guide04v610.pdf)",
        "[3M — Supplier Expectations Manual: Quality](https://multimedia.3m.com/mws/media/2407613O/3m-supplier-expectations-manual-quality-rev-1.pdf)"
      ]
    }
  ],
  faqs: [
    { question: "Does every packaging discrepancy need a SCAR?", answer: "No. Use the risk, recurrence, scope, criticality and accepted supplier process to decide whether a formal corrective-action record is proportionate." },
    { question: "What is the difference between correction and corrective action?", answer: "Correction addresses the affected item or record now. Corrective action addresses the causal condition to reduce recurrence." },
    { question: "Can I set a universal supplier response deadline?", answer: "No. Use the accepted order, terms and supplier process. Record an agreed target date rather than inventing a universal rule." },
    { question: "Should I identify the root cause in the request?", answer: "Describe the evidence and ask for investigation. Do not assign cause before it is supported." },
    { question: "When can affected stock be released?", answer: "Only through the authorised decision under the agreed records and terms. A containment Hold does not decide final disposition." },
    { question: "When is a corrective action request complete?", answer: "When the defined actions are implemented, the required evidence has been reviewed, effectiveness has been checked over the agreed scope and the authorised owner records closure." }
  ]
};
