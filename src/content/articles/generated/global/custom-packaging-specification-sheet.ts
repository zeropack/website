import type { Article } from "../../types";

// ZP-GLOBAL-2026-008. Verified against the canonical Drive research and draft on 11 Dec 2026.
export const customPackagingSpecificationSheet: Article = {
  slug: "custom-packaging-specification-sheet",
  title: "How to Build a Custom Packaging Specification Sheet: A Buyer Handover Template",
  metaTitle: "How to Build a Custom Packaging Specification Sheet: A Buyer Handover Template",
  category: "Custom packaging & operations",
  description: "Use this 24-field custom packaging specification template to control dimensions, material, artwork, quantity, packing, evidence, approvals and repeat-order changes.",
  publishedAt: "2026-12-11",
  dateModified: "2026-12-11",
  market: "GLOBAL",
  jurisdiction: ["Global"],
  topics: ["Custom packaging", "Packaging specification", "Packaging procurement", "Artwork approval", "Change control"],
  heroImage: "https://gwra1fss97zwjqtb.public.blob.vercel-storage.com/articles/ZP-GLOBAL-2026-008/hero-web.png",
  heroAlt: "Packaging buyer reviewing plain mailer samples, a dieline and a blank specification checklist at a worktable.",
  heroWidth: 1672,
  heroHeight: 941,
  hideGuidePromo: true,
  primaryKeyword: "custom packaging specification sheet",
  secondaryKeywords: ["packaging specification template", "custom packaging spec sheet", "packaging handover checklist", "packaging requirements document"],
  relatedSlugs: ["what-to-ask-before-ordering-custom-packaging", "how-to-prepare-artwork-for-custom-mailers", "how-to-measure-product-for-custom-mailer"],
  answerBox: "A custom packaging specification sheet is the controlled record of what should be made and which evidence approves it. Give the document a unique item ID and revision; state the packaging level, dimensions and measurement method; record material, construction, closure, print, artwork, quantity, pack-out and delivery requirements; link the approved drawing, proof, sample and claim evidence; assign approval owners; and mark every field as Required, Supplier confirmed, Approved or Open. The specification supports the quotation and order record, but it does not replace them or create an unstated tolerance, certification or performance guarantee.",
  keyTakeaways: [
    "Use one controlled specification per packaging item, SKU or governed artwork group.",
    "Give every field a state: Required, Supplier confirmed, Approved or Open.",
    "Label dimensions with units, orientation, packaging level and measurement method.",
    "Link artwork, drawings, samples, certificates, tests and quotations rather than relying on filenames alone.",
    "Keep product conformance, quantity tolerance and commercial order terms as separate controlled questions.",
    "Reopen approval when a change could affect fit, construction, artwork, claims, packing or the delivery journey."
  ],
  cta: {
    title: "Building a custom compostable mailer specification?",
    text: "Zero Pack can help you work through product fit, dimensions, material, closure, artwork, quantity and delivery requirements for a custom mailer project.",
    links: [{ label: "Discuss custom mailers", href: "/custom-compostable-mailers/#quoteform", variant: "primary" }]
  },
  sections: [
    {
      id: "what-it-controls",
      heading: "What a packaging specification sheet controls",
      paragraphs: [
        "A specification sheet gives the buyer, supplier, designer and fulfilment team one current record of the packaging item they are discussing. It should identify the intended product, approved construction, artwork version, pack-out and acceptance evidence without forcing people to reconstruct the decision from an email chain.",
        "The useful unit is one governed packaging item. If two sizes, materials or artwork versions can change independently, give them separate specification IDs or clearly separated controlled lines.",
        "The sheet should record both requirements and evidence. “Mailer 300 × 400 mm” is not enough if nobody can tell whether the dimensions are internal, external or flat; whether they include a flap; which side is width; what tolerance applies; or which drawing was approved."
      ]
    },
    {
      id: "what-it-does-not-replace",
      heading: "What it does not replace",
      paragraphs: [
        "A specification sheet is not automatically the quotation, purchase order, contract, engineering drawing, artwork file, inspection standard, certificate, test report or legal assessment. Link those records and state which question each one controls.",
        "If the specification conflicts with an accepted quotation, order acknowledgement, approved proof or later written amendment, pause the release and resolve the conflict. Do not choose the most convenient version silently.",
        "A template does not create a tolerance, compliance duty or remedy. Those points need project-specific confirmation."
      ]
    },
    {
      id: "four-states",
      heading: "Use four states for every field",
      numberedList: [
        "Required — the buyer has stated what the project needs, but the supplier may still need to confirm feasibility.",
        "Supplier confirmed — the supplier has stated what can be produced or supplied.",
        "Approved — the authorised reviewer has accepted the value and its supporting evidence.",
        "Open — the field is unresolved, not applicable is unconfirmed, or a decision is still required."
      ],
      afterListParagraphs: [
        "Add the state beside each field rather than colouring a cell without a written label. A value can move through the states, but the approved revision should show who changed it, when and why.",
        "Do not use “TBC” as a release state. If an open field does not affect production, explicitly mark it Not applicable and record who made that decision."
      ]
    },
    {
      id: "template",
      heading: "The 24-field buyer handover template",
      numberedList: [
        "Specification identity — unique item or project ID, document owner, revision number, status and effective date.",
        "Packaging item — plain-language format, buyer SKU and supplier item or quotation reference.",
        "Intended product — representative product set, configuration, weight where relevant and any known edge case.",
        "Use and journey — fulfilment site, packing method, delivery route and return use where applicable.",
        "Packaging level — primary, secondary, shipping or another clearly defined level.",
        "Measurement basis — orientation, internal/external/flat state, units, named dimensions and method.",
        "Finished dimensions — width, height, depth or gusset, flap and closure zones as applicable.",
        "Dimensional tolerance — only the supplier-confirmed or otherwise agreed values, with the measuring method.",
        "Material specification — exact supplier description, grade, composition, thickness or weight where applicable.",
        "Construction — seams, folds, gussets, perforations, vents, opening features and component references.",
        "Closure — adhesive, zipper, tape, heat seal or other method, including position and intended use.",
        "Product-fit evidence — linked fit worksheet, sample result or approved pack-out record.",
        "Print method — process, printed sides, coverage and any unprinted or keep-clear areas.",
        "Colour control — named colour references and the agreed approval method, not a screen appearance promise.",
        "Artwork version — final file ID, revision, approval date, owner and linked production proof.",
        "Finishes and features — varnish, coating, window, tear strip, label zone or other confirmed feature.",
        "Claims and required copy — exact approved wording, market, scope and linked evidence for each claim.",
        "Nominal quantity — quantity per SKU or artwork and the written application level.",
        "Quantity tolerance — separately confirmed overrun and underrun terms, if any, with the billing basis.",
        "Unit and carton packing — units per bundle, roll or carton; orientation; labels; carton dimensions and weight where confirmed.",
        "Delivery requirements — destination, required window, freight basis and hand-off conditions from the quotation.",
        "Acceptance criteria — observable checks, agreed tolerances, approved references and decision owner.",
        "Source-of-truth register — links to the drawing, artwork, proof, sample, evidence, quotation and order acknowledgement.",
        "Approval and change record — approvers, date, decision, conditions, open items and the next review or reapproval trigger."
      ],
      afterListParagraphs: [
        "Keep the template compact enough to use. Move detailed drawings, proofs, certificates and test reports into controlled linked files rather than pasting incomplete extracts into the sheet."
      ]
    },
    {
      id: "dimensions-construction",
      heading: "Dimensions and construction",
      paragraphs: [
        "Name every dimension and state the units. For a flexible mailer, record whether the size is flat or usable, whether the flap is included, and how any gusset or closure zone is treated. For a box or shipping unit, identify the orientation and whether dimensions are internal or external.",
        "GS1 maintains a Package and Product Measurement Standard for consistent communication of nominal measurements across packaging levels. Its repository lists version 3.3.0 as current on 11 December 2026. A custom manufacturing drawing may use a different agreed convention, so the sheet should identify the method rather than claim one method applies to every project.",
        "Use the product-fit worksheet and approved drawing as linked evidence. Do not ask a nominal dimension to carry product-fit, freight and manufacturing meanings at the same time.",
        "Construction fields should describe the actual features to be produced. A generic name such as “mailer” cannot establish seams, flap, closure, opening method or return strip."
      ]
    },
    {
      id: "material-claims",
      heading: "Material, claims and evidence",
      paragraphs: [
        "Record the exact supplier-confirmed material description and specification. Do not translate a broad label into an unstated composition, barrier property, certification or disposal claim.",
        "For a named environmental, certification, food-contact, chemical-composition or performance claim, add the exact approved wording, applicable product or material, market and conditions, evidence file and holder, reviewer and review date, and any expiry, revision or recheck trigger.",
        "A certificate or test for one material, thickness or construction does not automatically cover a modified product. Link the evidence; do not paste a logo into the specification as a substitute."
      ]
    },
    {
      id: "artwork-print",
      heading: "Artwork, print and finish",
      paragraphs: [
        "Record the final artwork file and production proof separately. The artwork file controls content and design; the proof shows the supplier's intended production interpretation. Neither file alone approves physical fit, construction, material feel or shipment performance.",
        "State printed sides, print area, orientation and keep-clear zones. Record colour references and the approval method. Do not promise exact screen-to-production colour matching unless an authorised process and tolerance have been agreed.",
        "If certification marks, disposal instructions, barcodes, URLs or mandatory copy appear, record the applicable evidence or verification route and the owner who approved their use."
      ]
    },
    {
      id: "quantity-packing-delivery",
      heading: "Quantity, packing and delivery",
      paragraphs: [
        "Nominal quantity belongs in the sheet, but the accepted quotation or order terms control commercial commitments. Record whether quantity applies per SKU, size, colour, artwork or combined run.",
        "Do not invent a standard overrun or underrun percentage. If a tolerance applies, record the separate values, billing basis and written source.",
        "Pack-out matters to receiving and fulfilment. Record units per bundle, roll or carton, orientation, carton marks and confirmed carton dimensions or weight. If these are supplier outputs rather than buyer requirements, mark them Supplier confirmed.",
        "Delivery timing, freight basis and destination can change. Link the current quotation or order acknowledgement instead of turning an estimate into an evergreen specification promise."
      ]
    },
    {
      id: "acceptance-evidence",
      heading: "Acceptance evidence",
      paragraphs: ["Acceptance criteria should be observable and linked to the relevant reference. Examples include:"],
      bullets: [
        "the intended product set fits without forcing the closure;",
        "the finished size is checked using the agreed method;",
        "the approved artwork and production proof identifiers match;",
        "required copy and barcode or label zones are present and usable;",
        "the closure works through the defined pack-out;",
        "carton labels and counts match the approved packing plan."
      ],
      afterListParagraphs: [
        "Use exact project criteria where they exist. Do not insert a generic tolerance, defect rate or sampling plan.",
        "ISTA advises using representative products and packages, defining damage or degradation criteria before a test, using current procedures where formal testing applies, and documenting choices and results. An internal sample approval record can support a specification, but it is not an ISTA procedure, certification or guarantee."
      ]
    },
    {
      id: "source-register",
      heading: "Build a source-of-truth register",
      paragraphs: ["For each linked record, capture:"],
      bullets: [
        "record type;",
        "controlled ID and revision;",
        "owner;",
        "approval status and date;",
        "link;",
        "the question it controls;",
        "replacement or recheck trigger."
      ],
      afterListParagraphs: [
        "Recommended record types are structural drawing, artwork file, production proof, physical sample ID, product-fit sheet, test or inspection record, claim or certification evidence, quotation, order acknowledgement and approved amendment.",
        "A filename such as final-v7-new.pdf is not version control. Use a stable ID and revision, and keep superseded files out of the release folder or clearly marked as superseded."
      ]
    },
    {
      id: "responsibility",
      heading: "Assign responsibility",
      bullets: [
        "Buyer/project owner — states the business requirement, confirms quantity and delivery need, resolves open commercial decisions and releases the governed specification.",
        "Supplier/production contact — confirms manufacturing values, construction, tolerances, packing outputs and production interpretation.",
        "Designer/artwork owner — controls the artwork version, dieline use, orientation, print assets and proof corrections.",
        "Product/fulfilment reviewer — confirms representative product fit, packing workflow, labels, carton handling and return path where applicable.",
        "Claims or compliance reviewer — approves scoped claim wording and evidence where the project needs it."
      ],
      afterListParagraphs: ["One person can hold more than one role. The important point is that every approval has a named owner and date."]
    },
    {
      id: "change-triggers",
      heading: "Change-control triggers",
      paragraphs: ["Reopen review when a change could affect:"],
      bullets: [
        "product dimensions, weight, configuration or edge cases;",
        "packaging dimensions, material, thickness or construction;",
        "closure, adhesive, opening method or return feature;",
        "artwork, print coverage, colour control, barcode, label zone or required copy;",
        "certification, environmental, performance or compliance wording;",
        "quantity allocation, pack-out, carton plan or storage method;",
        "fulfilment workflow, carrier, delivery journey or intended market;",
        "supplier, production site or evidence scope."
      ],
      afterListParagraphs: [
        "Classify the change as editorial only, specification-affecting or evidence-affecting. Do not carry forward approval when the change invalidates the basis of the earlier decision."
      ]
    },
    {
      id: "repeat-order",
      heading: "Repeat-order release check",
      paragraphs: ["Before a reorder, compare the current requirement with the approved revision:"],
      bullets: [
        "Are the product and pack-out unchanged?",
        "Are the dimensions and measurement method unchanged?",
        "Are material, construction and closure unchanged?",
        "Is the exact artwork revision still current?",
        "Are claims and evidence still applicable?",
        "Are quantity, packing and destination current?",
        "Have defects, complaints or workflow changes created a new risk?",
        "Has the supplier proposed a substitution or production change?"
      ],
      afterListParagraphs: [
        "If every answer is confirmed, reference the approved revision in the reorder. If not, route the affected fields through review and record the new revision."
      ]
    },
    {
      id: "worked-example",
      heading: "Worked hypothetical example",
      paragraphs: [
        "Project: unprinted single-adhesive flexible mailer for a representative apparel pack-out. Specification state: Draft for supplier confirmation. Packaging level: shipping mailer.",
        "Required dimensions: flat width and height in millimetres, flap recorded separately; exact values to be confirmed after the product-fit test. Material: supplier specification and applicable evidence link required; no generic composition or certification claim entered. Closure: one adhesive strip, position and usable closure zone to be confirmed on the sample.",
        "Artwork: no print; production proof is marked Not applicable only after the owner records that decision. Quantity: 5,000 nominal units for one SKU, with any overrun/underrun and billing basis left Open until written terms are received. Packing: units per carton, carton size, weight and labels remain Supplier confirmed fields.",
        "Acceptance: product-fit sheet, sample ID, closure check and final supplier drawing are required before Approved status. Release: the project owner approves only after all release-critical fields are Approved or explicitly Not applicable.",
        "This example shows field states, not a Zero Pack quotation, MOQ, material recommendation, tolerance, lead-time commitment or production guarantee."
      ]
    },
    {
      id: "sources",
      heading: "Sources and further reading",
      bullets: [
        "[GS1 standards repository](https://ref.gs1.org/standards/)",
        "[GS1 Package and Product Measurement Standard](https://ref.gs1.org/standards/ppm/)",
        "[International Safe Transit Association — Getting Started with Design & Testing](https://ista.org/getting_started_with_design.php)",
        "[International Safe Transit Association — Process Standards](https://ista.org/process_standards.php)"
      ]
    }
  ],
  faqs: [
    { question: "Is a packaging specification the same as a purchase order?", answer: "No. The specification records the controlled packaging requirements and evidence. The quotation, purchase order, order acknowledgement and incorporated terms control commercial commitments. Link them and resolve conflicts before release." },
    { question: "Should I use one specification for several artwork versions?", answer: "Only if the document clearly controls each version and they cannot be confused. If designs, sizes or materials can change independently, separate specification IDs or governed lines are safer." },
    { question: "Should dimensions be internal or external?", answer: "Record the basis appropriate to the format and use, label it explicitly and link the approved drawing. Some projects need more than one set of dimensions for product fit, manufacturing, cartons or freight." },
    { question: "Can I leave supplier values blank?", answer: "Mark unresolved fields Open and assign an owner. Do not release production with a blank field if it affects what will be made, claimed, packed, inspected or delivered." },
    { question: "Does an approved screen proof approve the physical packaging?", answer: "No. A proof can approve production interpretation of artwork, but it does not by itself approve physical dimensions, construction, material, closure, product fit or shipment performance." },
    { question: "What should trigger a new revision?", answer: "Any change that could affect fit, dimensions, material, construction, closure, artwork, claims, quantity allocation, pack-out, fulfilment, delivery journey or evidence scope should be assessed and recorded." },
    { question: "Does the template create a standard tolerance or guarantee?", answer: "No. Use only supplier-confirmed or otherwise agreed tolerances and project-specific acceptance criteria. The template is operational guidance, not legal advice, a contract or a performance guarantee." }
  ]
};
