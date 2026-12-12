import type { Article } from "../../types";

// ZP-GLOBAL-2026-010. Verified against the canonical Drive research and draft on 13 Dec 2026.
export const checkCustomPackagingDelivery: Article = {
  slug: "check-custom-packaging-delivery",
  title: "How to Check a Custom Packaging Delivery: A Receiving Inspection Checklist",
  metaTitle: "How to Check a Custom Packaging Delivery: A Receiving Inspection Checklist",
  category: "Custom packaging & operations",
  description: "Use this 18-point receiving checklist to match delivered custom packaging to approved records, document discrepancies and control release or hold decisions.",
  publishedAt: "2026-12-13",
  dateModified: "2026-12-13",
  market: "GLOBAL",
  jurisdiction: ["Global"],
  topics: ["Custom packaging", "Receiving inspection", "Packaging quality", "Order acceptance", "Traceability"],
  heroImage: "https://gwra1fss97zwjqtb.public.blob.vercel-storage.com/articles/ZP-GLOBAL-2026-010/hero-web.png",
  heroAlt: "Plain mailers and cartons arranged with a blank receiving checklist and measuring tools on an inspection bench.",
  heroWidth: 1672,
  heroHeight: 941,
  hideGuidePromo: true,
  primaryKeyword: "custom packaging receiving inspection",
  secondaryKeywords: ["packaging delivery checklist", "incoming packaging inspection", "custom packaging quality check", "packaging receiving record"],
  relatedSlugs: ["test-custom-mailer-sample-before-production", "custom-packaging-specification-sheet", "custom-packaging-overruns-underruns"],
  answerBox: "Check a custom packaging delivery in three layers: shipment condition, identity and quantity, then product conformance. Match the delivery note to the approved order and specification; photograph damage before moving stock; record carton, pallet, lot or batch identifiers; inspect the agreed characteristics using the agreed method; and release, hold or escalate the stock with a named decision owner. Do not invent a universal sample size, defect allowance or remedy.",
  keyTakeaways: [
    "Inspect shipment condition before affected cartons or pallets are moved.",
    "Match delivered stock to the approved order, specification, drawing and artwork revisions.",
    "Keep transport damage separate from packaging-unit conformance.",
    "Use the agreed sampling plan or a documented risk-based internal method; no percentage is universal.",
    "Record objective observations, sample locations, methods, photos and identifiers.",
    "Release, Hold and Escalate are controlled decisions, not automatic contractual remedies."
  ],
  cta: {
    title: "Need a controlled custom mailer specification?",
    text: "Zero Pack can help you define format, dimensions, material, artwork, quantity, packing and delivery inputs for a custom mailer project.",
    links: [{ label: "Discuss custom mailers", href: "/custom-compostable-mailers/#quoteform", variant: "primary" }]
  },
  sections: [
    {
      id: "why-receiving-inspection-matters",
      heading: "Why receiving inspection matters",
      paragraphs: [
        "Pre-production approval shows that a particular drawing, proof or sample was accepted within its scope. It does not prove every production unit or shipment condition. Receiving inspection connects delivered stock back to the approved specification and leaves a usable record if a discrepancy appears later.",
        "The inspection is not a substitute for the accepted quotation, order, order acknowledgement or incorporated terms. Those records control commercial commitments. A receiving checklist supports evidence and containment; it does not create a contractual remedy."
      ]
    },
    {
      id: "three-layers",
      heading: "Use three inspection layers",
      numberedList: [
        "Shipment and transport condition.",
        "Identity, documentation and quantity.",
        "Packaging-unit conformance."
      ]
    },
    {
      id: "before-unloading",
      heading: "Before unloading or opening",
      bullets: [
        "Record delivery date and time, carrier, consignment reference and receiver.",
        "Count visible pallets or cartons against the freight and delivery documents.",
        "Photograph wet, crushed, torn, opened or otherwise affected outer packaging before it is moved.",
        "Keep affected units identifiable. Do not mix them into available stock.",
        "Note any visible discrepancy through the agreed receiving process."
      ]
    },
    {
      id: "checklist",
      heading: "The 18-point receiving inspection checklist",
      numberedList: [
        "Supplier and order — supplier, purchase order, quotation or order acknowledgement match.",
        "Item identity — buyer SKU, supplier item code and packaging format match.",
        "Specification revision — approved specification and drawing identifiers match the delivered item.",
        "Artwork revision — production proof or artwork identifier matches where printed packaging was ordered.",
        "Delivery count — pallet, carton, bundle, roll or unit count is recorded with the unit of measure.",
        "Quantity terms — delivered quantity is compared with nominal quantity and any written overrun or underrun terms.",
        "Lot or batch — available production, lot or batch identifiers are recorded.",
        "Outer condition — cartons, wraps, seals and pallets are checked for visible damage, moisture or opening.",
        "Carton labels — item, quantity and destination information is legible and consistent with documents.",
        "Pack-out — units per carton, bundle or roll and orientation match the approved packing record where specified.",
        "Sample trace — sample locations are recorded across the delivery rather than taken only from one convenient carton.",
        "Dimensions — named dimensions are checked with the agreed units, orientation and method.",
        "Material and construction — quoted material description, controlled thickness or weight, seams, folds, gussets, closure and features are checked.",
        "Print and artwork — sides, orientation, copy, barcode or label zones, major colour or registration issues and finishing are checked against the approved reference.",
        "Function — closure, opening, pack-out or another agreed practical check is performed where required.",
        "Evidence — measurements, photos, sample IDs, instrument or method and observations are attached.",
        "Decision — Release, Hold or Escalate is recorded with owner, date and scope.",
        "Follow-up — supplier or carrier contact, investigation, recheck and final disposition are recorded without overwriting the original receipt record."
      ]
    },
    {
      id: "sampling",
      heading: "Choose a sample without inventing a universal rate",
      paragraphs: [
        "There is no single sample size that suits every packaging delivery. Use the written sampling plan or acceptance criteria agreed for the project. If none exists, set a risk-based internal check before opening stock and record the rationale. Consider critical characteristics, delivery size, number of cartons or lots, prior performance, production changes and the cost of a missed issue.",
        "A convenience sample from the top carton cannot represent the whole delivery automatically. Spread checks across identifiable parts of the shipment and record where each sample came from. If a critical or repeated issue appears, contain the affected scope and escalate rather than extrapolating an unsupported pass."
      ]
    },
    {
      id: "evidence-record",
      heading: "Build a discrepancy evidence record",
      paragraphs: [
        "Record the requirement, approved reference, observed result, sample or carton location, measurement method, photo, date and time, and reviewer. Describe what is visible without assigning cause prematurely. “Seal open on 3 of 20 checked units from carton 4” is more useful than “bad quality”.",
        "Keep shipping damage separate from product conformance. A crushed carton may contain conforming units; an intact carton may contain a production discrepancy. Preserve both evidence trails."
      ]
    },
    {
      id: "decisions",
      heading: "Release, Hold or Escalate",
      bullets: [
        "Release — the defined checks passed for the inspected scope.",
        "Hold — potentially affected stock remains identifiable and unavailable while facts are confirmed.",
        "Escalate — the issue needs the named supplier, carrier, quality or commercial owner."
      ],
      afterListParagraphs: [
        "Do not dispose of, rework, return or use affected stock until the authorised decision follows the agreed records and terms. A Hold is a containment decision, not by itself a finding of breach or a final rejection."
      ]
    },
    {
      id: "worked-example",
      heading: "Worked hypothetical example",
      paragraphs: [
        "A buyer receives 12 cartons of plain flexible mailers. The delivery documents match the order and the carton count is correct. Carton 7 has visible water marking, so it is photographed and held separately before opening. The buyer checks samples from cartons 1, 6 and 12 using the approved flat-dimension method and closure check. Those samples match the controlled specification.",
        "Units from carton 7 are recorded separately and show surface moisture on the outer bundle. The buyer holds only the identifiable affected carton, records photos and sample locations, and asks the responsible supplier or carrier contact for the agreed next step.",
        "This example is illustrative. It is not a Zero Pack sampling plan, tolerance, defect allowance, warranty, liability decision or remedy."
      ]
    },
    {
      id: "sources",
      heading: "Sources and further reading",
      bullets: [
        "[Columbia University — Procurement Receiving Policy](https://universitypolicies.columbia.edu/content/procurement-receiving-policy)",
        "[GS1 Logistic Label Guideline](https://ref.gs1.org/guidelines/logistic-label/)",
        "[International Safe Transit Association — Getting Started with Design & Testing](https://ista.org/getting_started_with_design.php)",
        "[FSSC 22000 — Guidance Document: Transport and Storage Services](https://www.fssc.com/wp-content/uploads/2026/04/Guidance-Transport-and-Storage-Services-V1.0-Apr-2026.pdf)"
      ]
    }
  ],
  faqs: [
    { question: "Is pre-production sample approval enough?", answer: "No. It approves the referenced sample or evidence within its scope. Receiving inspection checks delivered stock and shipment evidence." },
    { question: "How many units should I inspect?", answer: "Use the agreed sampling plan or set a documented risk-based internal method. There is no universal percentage for every packaging order." },
    { question: "Should I reject the whole delivery if one carton is damaged?", answer: "Not automatically. Identify and contain the affected scope, gather evidence and follow the agreed decision process and terms." },
    { question: "What should I photograph?", answer: "Shipment identifiers, affected outer packaging, sample location, the observed condition, measurements and approved-reference identifiers where useful." },
    { question: "Can receiving inspection prove who caused damage?", answer: "Not by itself. Record objective evidence and timing, then let the authorised investigation and terms determine responsibility." },
    { question: "Does Release guarantee every unit?", answer: "No. It records that the defined checks passed for the inspected scope." }
  ]
};
