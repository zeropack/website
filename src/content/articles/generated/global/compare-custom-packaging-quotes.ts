import type { Article } from "../../types";

// ZP-GLOBAL-2026-009. Verified against the canonical Drive research and draft on 12 Dec 2026.
export const compareCustomPackagingQuotes: Article = {
  slug: "compare-custom-packaging-quotes",
  title: "How to Compare Custom Packaging Quotes: A Like-for-Like Buyer Worksheet",
  metaTitle: "How to Compare Custom Packaging Quotes: A Like-for-Like Buyer Worksheet",
  category: "Custom packaging & operations",
  description: "Use this 20-row worksheet to normalize custom packaging quotes across specification, quantity, unit price, setup, freight, timing, evidence and operating fit.",
  publishedAt: "2026-12-12",
  dateModified: "2026-12-12",
  market: "GLOBAL",
  jurisdiction: ["Global"],
  topics: ["Custom packaging", "Packaging quotations", "Packaging procurement", "Total cost", "Supplier comparison"],
  heroImage: "https://gwra1fss97zwjqtb.public.blob.vercel-storage.com/articles/ZP-GLOBAL-2026-009/hero-web.png",
  heroAlt: "Two blank quotation worksheets, calculator and plain packaging samples arranged for a like-for-like comparison.",
  heroWidth: 1672,
  heroHeight: 941,
  hideGuidePromo: true,
  primaryKeyword: "compare custom packaging quotes",
  secondaryKeywords: ["packaging quote comparison", "custom packaging quotation", "packaging cost worksheet", "compare packaging suppliers"],
  relatedSlugs: ["custom-packaging-specification-sheet", "custom-packaging-overruns-underruns", "what-to-ask-before-ordering-custom-packaging"],
  answerBox: "Compare custom packaging quotes only after putting them on the same specification, quantity, unit, currency and delivery basis. Mark every line Confirmed, Included, Excluded or Unknown; keep unknown costs visible; separate one-time charges from recurring order costs; then review lead-time assumptions, samples, evidence, packing and operating fit. The lowest unit price is not automatically the lowest total cost or the best-fit offer.",
  keyTakeaways: [
    "Stop price ranking until every supplier is quoting the same controlled requirement.",
    "Use four field states: Confirmed, Included, Excluded and Unknown.",
    "Separate recurring production cost, one-time charges, freight and buyer-side operating effects.",
    "Unknown is never zero; request clarification or label a scenario range.",
    "Assess product fit, timing, evidence, packing and operating risk beside cost.",
    "Keep the original quotations, clarifications and decision record linked."
  ],
  cta: {
    title: "Preparing a custom mailer quotation request?",
    text: "Zero Pack can help you define the format, size, material, artwork, quantity and delivery inputs for a custom mailer enquiry.",
    links: [{ label: "Discuss custom mailers", href: "/custom-compostable-mailers/#quoteform", variant: "primary" }]
  },
  sections: [
    {
      id: "why-comparison-is-hard",
      heading: "Why packaging quotes are difficult to compare",
      paragraphs: [
        "A quote is a supplier's response to a particular requirement at a particular time. Two offers can look similar while using different dimensions, material descriptions, print coverage, quantities, units, freight bases or start points for lead time. If the basis differs, ranking the prices creates false precision.",
        "Begin with the controlled specification revision used for the request. A quotation does not correct an incomplete specification silently, and a comparison worksheet does not replace the quotation, accepted order, order acknowledgement or incorporated terms."
      ]
    },
    {
      id: "five-part-method",
      heading: "The five-part comparison method",
      numberedList: [
        "Confirm the same requirement.",
        "Normalize the commercial basis.",
        "Separate recurring and one-time costs.",
        "Keep exclusions and unknowns visible.",
        "Review operating fit, evidence and risk before deciding."
      ]
    },
    {
      id: "comparability-screen",
      heading: "Run the comparability screen first",
      paragraphs: ["Pause price ranking until every supplier has answered these threshold questions:"],
      bullets: [
        "Is the same packaging format and specification revision quoted?",
        "Are finished dimensions and the measurement method the same?",
        "Are material, thickness or weight and construction described on the same basis?",
        "Are print method, sides, colours, coverage, artwork and finish aligned?",
        "Is the same quantity quoted per size, SKU and artwork?",
        "Is the price unit clear: each, thousand, roll, carton or total?",
        "Are currency, tax treatment and quote validity stated?",
        "Is freight included, estimated or excluded, and to which destination?"
      ],
      afterListParagraphs: ["If a threshold item differs, record the difference and request clarification. Do not adjust a technical difference with an invented value."]
    },
    {
      id: "four-states",
      heading: "Use four states for every entry",
      bullets: [
        "Confirmed — the supplier has stated the value or term in writing.",
        "Included — the cost or activity is included in the quoted price.",
        "Excluded — it is expressly outside the price.",
        "Unknown — the quote does not establish it. Unknown is never zero."
      ]
    },
    {
      id: "worksheet",
      heading: "The 20-row buyer worksheet",
      numberedList: [
        "Quote identity — supplier, quote number, revision, date and validity.",
        "Specification identity — packaging item, buyer SKU and controlled revision.",
        "Dimensions — named values, units, orientation, measurement basis and flap or gusset treatment.",
        "Material and construction — exact quoted description, thickness or weight, seams, folds and components.",
        "Print and finish — method, sides, colours, coverage, coatings and features.",
        "Quantity basis — quantity per SKU, size, artwork, colour or combined run.",
        "Price unit — each, thousand, roll, carton or total.",
        "Currency and conversion — quoted currency, comparison currency, rate source and date, and variation owner.",
        "Recurring production price — production amount for the normalized quantity.",
        "One-time charges — plates, dies, setup, drawings, colour matching and other setup items.",
        "Proof and sample charges — digital proof, physical sample, credited charges and revision rounds.",
        "Freight basis — included, estimated or excluded; destination; and hand-off point.",
        "Import, tax and clearance items — included, excluded or unknown, without inventing a rate.",
        "Overrun and underrun terms — upper and lower allowance, application level and billing basis if stated.",
        "MOQ and tier conditions — minimum per product, SKU, artwork or order and any price-break conditions.",
        "Payment schedule — deposit, balance trigger, credit period or other stated milestone.",
        "Lead-time basis — duration, calendar or business days, and starting event.",
        "Packing and receiving — units per bundle, carton or roll; labels; dimensions; and weights where confirmed.",
        "Evidence and approval path — drawing, proof, sample, testing, claim evidence and approval owners.",
        "Exceptions and open questions — substitutions, exclusions, dependencies, assumptions and clarification owner."
      ]
    },
    {
      id: "cost-normalization",
      heading: "Normalize recurring and one-time cost",
      paragraphs: [
        "Use the same quantity and currency basis for each offer.",
        "Normalized recurring order cost = quoted recurring production cost + recurring freight and handling + other confirmed recurring charges.",
        "Year-one comparison cost = normalized recurring order cost × planned orders in year one + confirmed one-time charges.",
        "Normalized unit comparison = comparison cost ÷ normalized usable units.",
        "These are comparison formulas, not a final landed-cost calculation. Do not insert an unknown duty, tax, foreign-exchange or defect cost as zero. Use a documented scenario range or leave the result incomplete until the value is confirmed."
      ]
    },
    {
      id: "operating-fit",
      heading: "Put operating fit beside cost",
      paragraphs: [
        "Record non-price differences separately: product fit; approval effort; lead-time start point; sample and change process; supplier capacity; pack-out and carton handling; receiving or storage impact; reorder flexibility; evidence scope; and issue-resolution route.",
        "A weighted score can be useful only when criteria and weights were set before ranking and the evidence supports the score. Price should not conceal a specification gap or unresolved operational dependency.",
        "Government procurement guidance consistently distinguishes value for money from lowest price and directs buyers to consider fitness for purpose, quality, risk and whole-of-life cost. A private packaging purchase is not governed by those public-sector rules, but the comparison principle is useful."
      ]
    },
    {
      id: "worked-example",
      heading: "Worked hypothetical example",
      paragraphs: [
        "Supplier A quotes 10,000 units at 0.18 currency units each, 300 one-time setup, and 240 confirmed freight. Supplier B quotes the same confirmed specification and quantity at 0.20 each, includes setup, and quotes 120 freight.",
        "Supplier A comparison cost = 10,000 × 0.18 + 300 + 240 = 2,340 currency units, or 0.234 per unit.",
        "Supplier B comparison cost = 10,000 × 0.20 + 120 = 2,120 currency units, or 0.212 per unit.",
        "This example illustrates normalization only. It assumes one order, the same usable quantity and no other confirmed charges. It is not a Zero Pack quotation, price, exchange rate, duty estimate, MOQ, lead-time promise or supplier recommendation."
      ]
    },
    {
      id: "clarification-questions",
      heading: "Clarification questions to send back",
      bullets: [
        "Which exact specification and artwork revision did you price?",
        "Which charges repeat on a reorder?",
        "What is included in freight, and what remains for the buyer?",
        "When does stated lead time begin?",
        "How are quantity variances applied and billed?",
        "Which proof, sample and approval steps are included?",
        "What evidence applies to the exact material, construction and market?",
        "What changes would require requoting or new tooling?"
      ]
    },
    {
      id: "decision-record",
      heading: "Keep a decision record",
      paragraphs: [
        "Record the comparison date, normalized assumptions, unresolved items, criteria and weights, reviewer, decision, conditions and next recheck trigger. Keep the original quotations and written clarifications linked.",
        "The worksheet supports a decision; it is not a contract amendment, tax or customs assessment, legal advice, performance guarantee or supplier recommendation. Sample or proof approval records a decision within its stated scope and does not guarantee production or shipment performance."
      ]
    },
    {
      id: "sources",
      heading: "Sources and further reading",
      bullets: [
        "[Australian Commonwealth Procurement Rules — achieving value for money](https://www.legislation.gov.au/F2024L00627/asmade/2024-06-17/text/original/epub/OEBPS/document_1/document_1.html)",
        "[NSW Government — Value for money](https://www.info.buy.nsw.gov.au/buyer-guidance/get-started/procurement-objectives/value-for-money)",
        "[Buying for Victoria — Value for money](https://www.buyingfor.vic.gov.au/value-money-goods-and-services-guide)",
        "[Buying for Victoria — Evaluate and select offers](https://www.buyingfor.vic.gov.au/evaluate-and-select-offers-goods-and-services-guide)"
      ]
    }
  ],
  faqs: [
    { question: "Is the lowest unit price the best quote?", answer: "No. First confirm the same requirement and include confirmed recurring, one-time and delivery costs, then assess operating fit and risk." },
    { question: "Should unknown costs be entered as zero?", answer: "No. Mark them Unknown, request clarification, or show a documented scenario range." },
    { question: "Can I compare different quantities?", answer: "Request a common quantity or build clearly labelled scenarios. Do not present different quantity tiers as like-for-like." },
    { question: "Does the worksheet calculate landed cost?", answer: "It can organize confirmed components, but it does not provide tax, duty, customs, legal or foreign-exchange advice." },
    { question: "Should certifications earn an automatic score?", answer: "No. Verify whether evidence is required, current and applicable to the exact product, material and market." },
    { question: "Does a sample approval guarantee production?", answer: "No. It records an approval decision within its scope; production and shipment outcomes still depend on the agreed specification, controls and terms." }
  ]
};
