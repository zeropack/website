import type { Article } from "../../types";

// ZP-GLOBAL-2026-007. Verified against the canonical Drive research and draft on 10 Dec 2026.
export const customPackagingOverrunsUnderruns: Article = {
  slug: "custom-packaging-overruns-underruns",
  title: "Custom Packaging Overruns and Underruns: A Buyer Planning Worksheet",
  metaTitle: "Custom Packaging Overruns and Underruns: A Buyer Planning Worksheet",
  category: "Custom packaging & operations",
  description: "Use this buyer worksheet to model custom packaging delivery ranges, minimum usable quantity, invoice exposure and per-SKU quantity tolerance.",
  publishedAt: "2026-12-10",
  dateModified: "2026-12-10",
  market: "GLOBAL",
  jurisdiction: ["Global"],
  topics: ["Custom packaging", "Overruns and underruns", "Quantity tolerance", "Packaging procurement", "Order planning"],
  heroImage: "https://gwra1fss97zwjqtb.public.blob.vercel-storage.com/articles/ZP-GLOBAL-2026-007/hero-web.png",
  heroAlt: "Packaging buyer comparing plain custom mailer samples and carton quantities at a planning table.",
  heroWidth: 1672,
  heroHeight: 941,
  hideGuidePromo: true,
  primaryKeyword: "custom packaging overruns and underruns",
  secondaryKeywords: ["packaging quantity tolerance", "overrun underrun worksheet", "custom packaging order quantity", "packaging delivery range"],
  relatedSlugs: ["when-to-reorder-custom-packaging", "what-to-ask-before-ordering-custom-packaging", "test-custom-mailer-sample-before-production"],
  answerBox: "An overrun is a delivered quantity above the nominal order and an underrun is a quantity below it, where the accepted quotation or order terms allow that variance. There is no universal percentage. Before ordering, confirm the permitted overrun and underrun separately, whether the tolerance applies to each artwork or SKU, how the invoice is calculated, and what happens when delivered quantity falls below an operational minimum. Model the range, keep the agreed terms with the order record and treat quantity tolerance separately from product conformance.",
  keyTakeaways: [
    "Do not assume a standard percentage: the accepted quotation, specification and order terms control.",
    "Model underrun and overrun separately because the percentages and consequences may differ.",
    "Apply the tolerance at the level named in the agreement, such as each SKU, size, colour or artwork version.",
    "Confirm whether billing uses the actual accepted quantity, the nominal order quantity or another stated basis.",
    "If a minimum usable quantity matters, calculate a planning quantity and then obtain written supplier confirmation.",
    "A quantity tolerance does not excuse defective or non-conforming packaging."
  ],
  cta: {
    title: "Planning a custom compostable mailer order?",
    text: "Zero Pack can help you work through product fit, specification, quantity, artwork and delivery requirements for a custom mailer project.",
    links: [{ label: "Discuss custom mailers", href: "/custom-compostable-mailers/#quoteform", variant: "primary" }]
  },
  sections: [
    {
      id: "meaning",
      heading: "What overruns and underruns mean",
      paragraphs: [
        "Custom packaging is usually produced as a manufacturing run rather than picked as an exact count from finished stock. The final usable quantity can therefore differ from the nominal order quantity.",
        "An overrun is the amount delivered above the nominal quantity. An underrun is the amount delivered below it. A quotation or set of order terms may permit one or both within a stated tolerance, but there is no universal percentage that buyers should assume.",
        "The accepted quotation, specification, purchase order and incorporated terms determine the commercial position. If they conflict or remain unclear, pause and obtain written clarification before accepting the order."
      ]
    },
    {
      id: "variation",
      heading: "Why usable output can vary",
      paragraphs: [
        "A production run can include setup material, process adjustment, cutting or sealing loss, print-control waste and units removed during quality checks. The relevant question is not whether variation can occur, but how the parties have allocated that variation in the agreed terms.",
        "Quantity tolerance and product conformance are separate. A supplier may deliver within an agreed quantity range and still need to meet the approved specification and other applicable acceptance requirements."
      ]
    },
    {
      id: "six-terms",
      heading: "Six terms to confirm before approving the order",
      numberedList: [
        "Nominal quantity — the quantity used as the starting point for the production order.",
        "Underrun allowance — the maximum permitted percentage or unit shortfall, if any.",
        "Overrun allowance — the maximum permitted percentage or unit excess, if any.",
        "Application level — whether the allowance applies to the total run or separately to each SKU, size, colour or artwork version.",
        "Billing basis — whether the invoice uses actual accepted units, the nominal quantity or another stated method.",
        "Shortfall and excess treatment — whether approval, rerun, credit, rejection or another remedy applies outside the agreed range."
      ],
      afterListParagraphs: [
        "Record these points in the quotation or order acceptance. A planning spreadsheet is not a substitute for the agreed commercial terms."
      ]
    },
    {
      id: "delivery-range",
      heading: "Worksheet 1: calculate the possible delivery range",
      paragraphs: [
        "Let Q be the nominal order quantity, u the permitted underrun expressed as a decimal, and o the permitted overrun expressed as a decimal.",
        "Minimum delivery = ceiling(Q × (1 − u)). Maximum delivery = floor(Q × (1 + o)).",
        "Hypothetical example only: for Q = 10,000 with a permitted 10% underrun and 10% overrun, the modelled delivery range is 9,000 to 11,000 units. That example is not a statement of any supplier's standard tolerance or a Zero Pack commitment."
      ]
    },
    {
      id: "minimum-usable",
      heading: "Worksheet 2: plan for a minimum usable quantity",
      paragraphs: [
        "If the operation needs at least M usable units and the agreement permits an underrun u, a conservative planning calculation is: planning order = ceiling(M ÷ (1 − u)).",
        "Hypothetical example only: if at least 10,000 usable units are required and a 10% underrun has been agreed, ceiling(10,000 ÷ 0.90) gives 11,112 units. Ordering that number does not guarantee the requirement will be met. Confirm the proposed nominal quantity, rounding, production increment and delivery commitment with the supplier in writing."
      ]
    },
    {
      id: "invoice-exposure",
      heading: "Worksheet 3: model invoice exposure",
      paragraphs: [
        "Where the accepted terms say billing is based on the actual accepted quantity at unit price P, multiply the minimum and maximum delivery quantities by P. Use another method if the quotation states a different basis.",
        "Hypothetical example only: a modelled range of 9,000 to 11,000 units at AUD 0.30 per accepted unit produces an invoice range of AUD 2,700 to AUD 3,300 before any separately stated charges or taxes. This is a scenario calculation, not a price quote."
      ]
    },
    {
      id: "per-sku",
      heading: "Apply the tolerance at the correct SKU or artwork level",
      paragraphs: [
        "A combined order total can hide a shortfall in one design. For example, two artwork versions may each be subject to their own range even when they share material and dimensions. Ask whether the tolerance applies to each line, artwork, size, colour or the run as a whole.",
        "Build one row per governed item in the worksheet. Do not offset an excess in one SKU against a shortage in another unless the accepted terms expressly allow it."
      ]
    },
    {
      id: "plan-overrun",
      heading: "Plan for the overrun case",
      bullets: [
        "confirm the maximum physical storage space and shelf-life assumptions;",
        "model the highest invoice amount under the stated billing basis;",
        "check whether labels, inserts and product inventory can support the extra packs;",
        "decide who may accept an excess outside the agreed range;",
        "record whether excess units carry the same specification and artwork version."
      ]
    },
    {
      id: "plan-underrun",
      heading: "Plan for the underrun case",
      bullets: [
        "identify the true minimum usable quantity and the date it is needed;",
        "separate forecast preference from a hard operational minimum;",
        "ask what happens if delivery falls below the agreed range;",
        "keep reorder lead time and contingency stock decisions separate from the tolerance calculation;",
        "avoid promising downstream availability until the supplier commitment and delivery are confirmed."
      ]
    },
    {
      id: "buyer-worksheet",
      heading: "The 20-point buyer worksheet",
      numberedList: [
        "Project and supplier — Record the project name, supplier and quotation reference.",
        "Specification version — Link the approved material, dimensions, construction and artwork specification.",
        "Nominal quantity — Enter the proposed order quantity for the governed line.",
        "Application level — State whether the line is a SKU, size, colour, artwork version or whole run.",
        "Permitted underrun — Enter the percentage and unit limit exactly as stated.",
        "Permitted overrun — Enter the percentage and unit limit exactly as stated.",
        "Minimum delivery — Calculate ceiling(Q × (1 − u)).",
        "Maximum delivery — Calculate floor(Q × (1 + o)).",
        "Minimum usable need — Enter the operational minimum separately from the nominal order.",
        "Planning quantity — If needed, calculate ceiling(M ÷ (1 − u)) and confirm rounding with the supplier.",
        "Production increment — Record any required carton, roll, pack or machine-run increment.",
        "Unit price — Record the price, currency and whether it changes with actual quantity.",
        "Billing basis — State whether billing uses actual accepted quantity, nominal quantity or another formula.",
        "Minimum invoice scenario — Calculate it using the agreed billing basis.",
        "Maximum invoice scenario — Calculate it using the agreed billing basis.",
        "Separate charges — Add plates, freight, taxes or other quoted charges without inventing mark-ups.",
        "Excess plan — Record storage, cash-flow and inventory treatment at the maximum quantity.",
        "Shortfall plan — Record the operational response at the minimum quantity.",
        "Outside-range process — Record the approval, rerun, credit, rejection or escalation path stated in the terms.",
        "Written confirmation — Save the accepted quotation, order acknowledgement and any clarification with the worksheet."
      ],
      afterListParagraphs: [
        "Use separate rows for separately governed SKUs or artworks. Retain the worksheet as planning evidence, then reconcile it against the order acknowledgement, delivery record and invoice."
      ]
    },
    {
      id: "limits",
      heading: "What this worksheet does not decide",
      paragraphs: [
        "The worksheet does not create a tolerance, amend a contract, decide whether an invoice is payable or determine a legal remedy. It also does not establish product conformance, acceptance of defective goods or responsibility for delay.",
        "This article provides general operational guidance as at 10 December 2026. It is not legal advice, a quotation or a production guarantee. Use the current accepted quotation and order terms, and obtain qualified advice where the commercial or legal consequence is material."
      ]
    },
    {
      id: "wider-planning",
      heading: "Connect quantity tolerance with wider order planning",
      paragraphs: [
        "Quantity variance is only one input. Buyers should also confirm product fit, artwork approval, sampling, lead time, delivery plan and reorder timing. Keep each decision linked to the same approved specification and order version so a later change does not inherit an obsolete calculation."
      ]
    },
    {
      id: "sources",
      heading: "Sources and further reading",
      paragraphs: [
        "The following sources illustrate how supplier and industry model terms can address quantity variation. They are examples, not universal rules, and may not apply to a particular order."
      ],
      bullets: [
        "[European Carton Makers Association — Model Terms and Conditions of Sale (2015 PDF)](https://www.vandeveldepackaging.com/sites/default/files/2023-02/ecma_terms_and_conditions_of_sale_2015_english_version.pdf)",
        "[British Printing Industries Federation — archived model conditions copy (PDF)](https://emmersonpress.co.uk/wp-content/uploads/2018/08/bpif-standard-terms-and-conditions1.pdf)",
        "[Bright Print Group — Terms and Conditions (Australia PDF)](https://irp.cdn-website.com/5cc1be28/files/uploaded/BP082-BPG-Terms-and-Conditions-Only-Rev3-0223.pdf)",
        "[NIAITE — Pouch Order Overruns and Underruns](https://www.neat-packaging.com/blog/pouch-order-overruns-underruns)",
        "[From Carton — Overs and Unders in Packaging Manufacturing](https://www.fromcarton.com/guides/manufacturing/overs-and-unders)"
      ]
    }
  ],
  faqs: [
    { question: "Is there a standard overrun or underrun percentage for custom packaging?", answer: "No universal percentage should be assumed. Use the allowance stated in the accepted quotation, specification and incorporated order terms, and obtain written clarification if it is missing or unclear." },
    { question: "Can a supplier invoice for an overrun?", answer: "That depends on the accepted billing terms. Confirm whether billing is based on actual accepted units, the nominal order quantity or another stated method before approving the order." },
    { question: "Does a quantity tolerance allow defective packaging?", answer: "No. Quantity tolerance and product conformance are separate questions. Packaging still needs to meet the approved specification and applicable acceptance requirements." },
    { question: "Should tolerance apply to the total order or each SKU?", answer: "Apply it at the level named in the agreement. If that is unclear, ask whether each SKU, size, colour or artwork version has its own range rather than assuming the total can be pooled." },
    { question: "How do I order enough if an underrun is permitted?", answer: "A planning model is ceiling(minimum usable need ÷ (1 − underrun rate)). Treat the result as a scenario, check production increments and obtain written supplier confirmation; it is not a guarantee." },
    { question: "What if delivered quantity is outside the agreed range?", answer: "Follow the process and remedies in the accepted terms and preserve the evidence. Escalate for qualified advice if the terms conflict, the consequence is material or the appropriate response is uncertain." },
    { question: "Is this worksheet legal advice or a Zero Pack production commitment?", answer: "No. It is general operational guidance and a planning tool. The accepted quotation and order terms control the transaction, and project-specific commitments must be confirmed in writing." }
  ]
};
