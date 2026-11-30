import type { Article } from "../../types";

// ZP-GLOBAL-2026-003. Content verified against the canonical Drive draft on 1 Dec 2026.
export const howToMeasureProductForCustomMailer: Article = {
  slug: "how-to-measure-product-for-custom-mailer",
  title: "How to Measure a Product for a Custom Mailer: A Fit-Test Worksheet",
  metaTitle: "How to Measure a Product for a Custom Mailer: A Fit-Test Worksheet",
  category: "Custom packaging & design",
  description: "Measure a packed product, calculate a starting custom mailer size and use a practical fit test before approving custom production.",
  publishedAt: "2026-12-01",
  dateModified: "2026-12-01",
  market: "GLOBAL",
  jurisdiction: ["Global"],
  topics: ["Custom mailers", "Packaging sizing", "Product measurement", "Fulfilment", "Packaging specifications"],
  heroImage: "https://gwra1fss97zwjqtb.public.blob.vercel-storage.com/articles/ZP-GLOBAL-2026-003/hero-web.png",
  heroAlt: "Hands measure the width and depth of a folded knit garment beside an unbranded white flexible mailer and a blank fit-test worksheet.",
  heroWidth: 1672,
  heroHeight: 941,
  hideGuidePromo: true,
  primaryKeyword: "how to measure product for custom mailer",
  secondaryKeywords: ["custom mailer size", "measure for poly mailer", "mailer fit test", "custom packaging measurement", "mailer sizing worksheet"],
  relatedSlugs: ["what-to-ask-before-ordering-custom-packaging", "single-vs-double-adhesive-mailers-returns"],
  answerBox: "Measure the product exactly as it will be packed, including any retail box, folds, tissue, inserts and inner protection. Record the maximum packed width, length and depth or height. For an applicable Zero Pack flat custom mailer, a useful starting body size is width + depth + 5 mm, and length + half the depth + 15 mm, rounded upward to the next 5 mm. Keep the adhesive flap separate and confirm uncertain sizes with a physical sample or mock-up before production.",
  keyTakeaways: [
    "Measure the complete packed product rather than the unpacked item or an empty mailer.",
    "Record maximum width, length and depth or height in a repeatable packing arrangement.",
    "Use the sizing calculation as a starting point for the applicable Zero Pack flat custom mailer.",
    "Keep mailer body dimensions separate from the adhesive flap.",
    "Test insertion, closure, strain, movement, appearance and repeatability before approving production.",
    "Check the final sealed outside dimensions against the rules of the carrier and service you use.",
    "A worksheet result is not final manufacturing approval."
  ],
  cta: {
    title: "Ready to plan your custom mailer?",
    text: "Send Zero Pack your packed product dimensions and requirements so we can review the proposed size, closure and packaging requirements before the final specification is approved.",
    links: [{ label: "Request a custom mailer quote", href: "/custom-compostable-mailers/#quoteform", variant: "primary" }]
  },
  sections: [
    {
      id: "introduction",
      heading: "Start with the product as it will be shipped",
      paragraphs: [
        "A flat mailer can look simple until a real product goes inside it. A folded garment adds depth. A boxed skincare product creates firm corners. Tissue, inserts and inner protection all use space. Once the mailer is sealed, its outside dimensions may be different from the measurements of either the empty bag or the unpacked product.",
        "The best starting point is the product exactly as it will leave your fulfilment area. Measure that pack, calculate a proposed mailer body size, then test the result before approving custom production. This worksheet takes you through the process."
      ]
    },
    {
      id: "before-measuring",
      heading: "What you need before measuring",
      paragraphs: ["Prepare a representative shipment, including everything that normally goes inside the mailer:"],
      bullets: ["the product", "its retail box or sleeve", "the normal fold or arrangement", "tissue, cards and inserts", "labels or inner wrapping", "any protective layer needed for shipping"],
      afterListParagraphs: [
        "Use the fullest routine version you expect to send. If one order might contain a single T-shirt and another might contain two thick knitwear pieces, they may need different mailer sizes. Do not measure only the easiest or smallest pack and assume it covers the whole range.",
        "For soft goods, agree on the fold before measuring. A repeatable packing method is as important as the numbers. If every packer folds or compresses the product differently, the same nominal mailer can feel loose in one order and strained in another."
      ]
    },
    {
      id: "record-packed-dimensions",
      heading: "Step 1: record the packed dimensions",
      paragraphs: ["Place the prepared product on a flat surface and record three maximum dimensions in millimetres."],
      numberedList: [
        "**Width:** the widest side-to-side measurement.",
        "**Length:** the longest top-to-bottom measurement.",
        "**Depth / height:** the thickest point of the packed product."
      ],
      afterListParagraphs: [
        "Measure the greatest point on each axis. Include a rigid corner, uneven stack, folded edge or other protrusion that will be present in normal packing.",
        "Do not compress the pack beyond the way it will actually be handled. A measurement taken while squeezing a soft product flat may produce a mailer that is awkward to load during routine fulfilment."
      ],
      table: {
        headers: ["Input", "Measurement"],
        rows: [
          ["Packed product width", "____ mm"],
          ["Packed product length", "____ mm"],
          ["Packed depth / height", "____ mm"],
          ["Extra room requested", "____ mm"],
          ["Single or double adhesive", "____"],
          ["Inner protection included", "Yes / No"]
        ],
        footnote: "Take two measurements, then ask another person to repeat them if the order is commercially significant or the fit looks close."
      }
    },
    {
      id: "calculate-starting-size",
      heading: "Step 2: calculate a starting mailer body size",
      paragraphs: [
        "For an applicable Zero Pack flat custom mailer, use these recommended starting calculations:",
        "**Starting body width = packed product width + packed depth / height + 5 mm**",
        "**Starting body length = packed product length + half the packed depth / height + 15 mm**",
        "Round each result upward to the next 5 mm.",
        "For a packed product measuring 260 mm wide, 340 mm long and 40 mm deep, the starting body width is 260 + 40 + 5 = 305 mm. The starting body length is 340 + 20 + 15 = 375 mm. The starting mailer body would therefore be **305 × 375 mm**, before the adhesive flap is added.",
        "This calculation gives you a practical starting size for discussion, sampling and fit testing. It does not guarantee the final fit. A bulky knit, rigid box, irregular bundle or product that needs extra packing room may justify a larger allowance.",
        "The calculation applies to the relevant Zero Pack flat flexible mailer construction. Do not transfer it to boxes, padded mailers, rigid packaging or another supplier's construction without checking how that packaging is measured and made."
      ]
    },
    {
      id: "adhesive-flap",
      heading: "Step 3: keep the adhesive flap separate",
      paragraphs: [
        "Zero Pack's quoted mailer body dimensions exclude the adhesive flap. Record the body width and body length separately from the closure.",
        "As an indicative starting specification:"
      ],
      bullets: [
        "a single-adhesive mailer body under 600 mm long generally uses a 40 mm flap",
        "a single-adhesive body from 600 mm to 1,000 mm generally uses a 50 mm flap",
        "a double-adhesive mailer generally uses an approximately 70 mm flap"
      ],
      afterListParagraphs: [
        "The flap is part of the final specification, but it should not be silently added to the usable body calculation.",
        "If the return strip will be used, test both closure positions. Make sure the original outbound seal has enough clean, flat surface and that the second adhesive works with the expected return pack. The protective release strip on an adhesive closure is not compostable and should be removed before composting the mailer.",
        "For a detailed returns decision, read [Single vs Double Adhesive Mailers: A Returns-Ready Buying Checklist](/articles/single-vs-double-adhesive-mailers-returns/)."
      ]
    },
    {
      id: "sample-fit-test",
      heading: "Step 4: make or obtain a sample",
      paragraphs: [
        "A ruler and formula cannot show how quickly a fulfilment team can load the mailer or how the film behaves around real corners.",
        "Use an actual sample where possible. If the proposed size is custom, make a simple physical mock-up to the intended body and flap dimensions. The mock-up does not need finished branding to answer the main fit questions.",
        "Pack more than one representative unit. Include normal variation in the product and the way it is folded, boxed or wrapped."
      ],
      numberedList: [
        "**Insertion:** Can the product be loaded without forcing, scraping or excessive compression?",
        "**Closure:** Can the flap seal across a clean, flat area?",
        "**Strain:** Are the side seams, flap or corners visibly stressed?",
        "**Protection:** Are sharp or rigid edges pressing hard against the mailer?",
        "**Movement:** Is there too much movement, or is the pack so tight that it is difficult to handle?",
        "**Presentation:** Does the sealed pack look consistent and match the brand experience you want?",
        "**Repeatability:** Can another packer achieve the same result without special handling?",
        "**Outside size:** What are the maximum sealed length, width and height, including bulges or loose edges?"
      ],
      afterListParagraphs: ["If the product is fragile, sharp, heavy or needs rigid protection, a flexible mailer alone may not be suitable. Review the inner protection or the packaging type rather than trying to solve every issue by increasing the mailer size."]
    },
    {
      id: "final-parcel",
      heading: "Step 5: check the final parcel, not just the flat bag",
      paragraphs: [
        "Carriers assess the parcel that enters their network. The final sealed package can have measurable depth and may bulge beyond its flat manufactured dimensions.",
        "Australia Post advises measuring a parcel only after it is fully packed and sealed, using the maximum outside length, width and height, including bulges and protrusions. UPS likewise advises measuring irregular packages and poly mailers at their extreme points. FedEx explains dimensional-weight calculations using the package's length, width and height.",
        "The exact billing method, rounding, divisor, thresholds and limits depend on the carrier, country, service and account. Use your own carrier's current rules rather than copying a formula from another service.",
        "The practical check is simple:"
      ],
      bullets: ["seal the representative pack", "measure its maximum outside dimensions", "weigh it", "compare the result with the rules for the service you plan to use", "record the packing method that produced those dimensions"],
      afterListParagraphs: ["This helps avoid choosing a mailer that appears compact while empty but creates avoidable bulges or inconsistent shipment measurements once packed."]
    },
    {
      id: "record-specification",
      heading: "Step 6: record the proposed specification",
      paragraphs: ["Keep one short approval record with:"],
      bullets: ["packed product width, length and depth or height", "proposed mailer body width and body length", "adhesive flap and closure type", "any requested extra room", "the product arrangement and inner protection", "the sample or mock-up tested", "the date and person approving the fit", "the maximum sealed parcel dimensions"],
      afterListParagraphs: [
        "Flexible packaging can vary slightly during manufacture. The typical dimensional tolerance for the applicable Zero Pack flexible packaging is ±5 mm. Treat that as a production tolerance, not as the clearance needed to make the product fit.",
        "If a result sits very close to the minimum, allow more room or test production-representative samples. Do not assume the tolerance will always fall in the helpful direction."
      ]
    },
    {
      id: "decision",
      heading: "A quick fit-test decision",
      subsections: [
        {
          heading: "Proceed to specification review when",
          bullets: ["representative units load and seal consistently", "the seams and closure are not under visible strain", "movement and presentation are acceptable", "the pack works with the required inner protection", "another packer can repeat the result", "final outside dimensions suit the intended shipping service"]
        },
        {
          heading: "Revise the size or packaging choice when",
          bullets: ["loading requires force", "the closure sits over a bulge or rigid corner", "the product presses hard against the film", "the proposed pack varies significantly between staff or units", "extra room undermines protection or presentation", "the product needs rigid or protective packaging that the mailer cannot provide alone"]
        }
      ]
    },
    {
      id: "measure-twice",
      heading: "Measure twice, order once",
      paragraphs: [
        "A good custom-mailer brief starts with the real packed product. The sizing calculation helps turn those measurements into a sensible starting point, while the physical test shows whether that starting point works in practice.",
        "Keep the body, flap, fit allowance and manufacturing tolerance separate. Then approve the size against a representative sample or mock-up before custom production.",
        "If you are preparing a custom mailer, [send Zero Pack your packed product dimensions and requirements](/custom-compostable-mailers/#quoteform). We can review the proposed size, closure and packaging requirements with you before the final specification is approved."
      ]
    },
    {
      id: "sources",
      heading: "Sources and further reading",
      bullets: [
        "[Australia Post: ensure you correctly measure a fully packed parcel](https://auspost.com.au/underpaid-postage)",
        "[Australia Post: how postage is calculated](https://auspost.com.au/content/dam/auspost_corp/media/documents/calculate-your-postage.pdf)",
        "[UPS Australia: shipping dimensions and weight](https://www.ups.com/au/en/support/shipping-support/shipping-dimensions-weight)",
        "[UPS United States: package dimensions and weight limits](https://www.ups.com/us/en/support/shipping-support/shipping-dimensions-weight)",
        "[FedEx Australia: dimensional weight](https://www.fedex.com/en-au/customer-support/faq/invoices-and-payments/fees-and-charges/calculate-dimensional-weight.html)"
      ]
    }
  ],
  faqs: [
    { question: "Should I measure the product or its retail box?", answer: "Measure the complete pack that will go inside the mailer. If the product ships in a retail box, measure the box with any tissue, inserts or protective material that will normally be included." },
    { question: "How much extra room should I allow?", answer: "Start with the applicable Zero Pack calculation in this worksheet. Add more room only where product shape, protection, loading or presentation requires it. There is no single clearance that suits every product." },
    { question: "Does the calculated length include the adhesive flap?", answer: "No. Zero Pack's quoted mailer body dimensions exclude the adhesive flap. Record the body length and the flap separately." },
    { question: "Can I use the same mailer for several products?", answer: "Possibly, but test the smallest, largest and most awkward routine packs. A size that works for one product may be inefficient, difficult to close or unsuitable for another." },
    { question: "Is a paper mock-up enough?", answer: "It can identify obvious size and flap problems, but it does not reproduce every property of the final film or seal. Use a production-representative sample where the fit, construction or product risk makes that necessary." },
    { question: "Why do I need the sealed outside dimensions?", answer: "A soft mailer develops depth and can bulge once packed. Carriers may use maximum outside dimensions when checking size or dimensional weight. The rules vary by service, so measure the final parcel and check your carrier's current requirements." }
  ]
};
