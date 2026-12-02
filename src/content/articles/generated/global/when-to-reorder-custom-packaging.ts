import type { Article } from "../../types";

// ZP-GLOBAL-2026-004. Content verified against the canonical Drive draft on 3 Dec 2026.
export const whenToReorderCustomPackaging: Article = {
  slug: "when-to-reorder-custom-packaging",
  title: "How to Calculate When to Reorder Custom Packaging: A Stock-Planning Worksheet",
  metaTitle: "How to Calculate When to Reorder Custom Packaging: A Stock-Planning Worksheet",
  category: "Custom packaging & operations",
  description: "Use a practical worksheet to calculate a custom-packaging reorder threshold from demand, total replenishment time, usable stock, inbound supply and a documented buffer.",
  publishedAt: "2026-12-03",
  dateModified: "2026-12-03",
  market: "GLOBAL",
  jurisdiction: ["Global"],
  topics: ["Custom packaging", "Inventory planning", "Reordering", "Operations", "Supply planning"],
  heroImage: "https://gwra1fss97zwjqtb.public.blob.vercel-storage.com/articles/ZP-GLOBAL-2026-004/hero-web.png",
  heroAlt: "A packaging planner reviews an unbranded stock worksheet beside neatly arranged packaging cartons and calendar markers.",
  heroWidth: 1672,
  heroHeight: 941,
  hideGuidePromo: true,
  primaryKeyword: "when to reorder custom packaging",
  secondaryKeywords: ["custom packaging reorder point", "packaging stock planning worksheet", "packaging inventory planning", "custom packaging lead time planning"],
  relatedSlugs: ["what-moq-means-in-custom-packaging", "what-to-ask-before-ordering-custom-packaging", "how-to-measure-product-for-custom-mailer"],
  answerBox: "Calculate the reorder threshold as expected packaging use during the full replenishment time plus a documented safety buffer. Compare it with your inventory position: usable stock on hand plus confirmed inbound stock, minus units already reserved or committed. If inventory position is at or below the threshold, the reorder trigger has been reached. This calculation tells you when to start the reorder; it does not decide the final order quantity or supplier MOQ.",
  keyTakeaways: [
    "Use one time unit throughout the worksheet.",
    "Count usable stock, not every physical unit in the building.",
    "Include internal approval, artwork or proofing, production, freight and receiving time where they apply.",
    "Treat safety stock as a documented planning choice, not a universal number.",
    "Run a base case and a higher-use or slower-supply case.",
    "Keep the reorder trigger separate from the quantity you finally order.",
    "Recalculate when demand, specification, artwork, supplier timing, freight or confirmed inbound stock changes."
  ],
  cta: {
    title: "Planning your next packaging order?",
    text: "Send Zero Pack the current specification, expected demand and timing requirements so the inputs can be checked against the current quote.",
    links: [{ label: "Request a custom mailer quote", href: "/custom-compostable-mailers/#quoteform", variant: "primary" }]
  },
  sections: [
    {
      id: "introduction",
      heading: "Start before the shelf looks empty",
      paragraphs: [
        "A custom-packaging reorder should start before the shelf looks empty. The useful question is not simply, “How much stock is left?” It is, “Will the usable stock and confirmed inbound supply cover expected demand during the full time needed to approve, produce, deliver and receive the next order?”",
        "A basic reorder-point formula is useful, but the quality of the decision depends on the inputs. This worksheet makes those inputs visible. It separates usable inventory from physical stock, breaks replenishment time into stages and keeps the reorder trigger distinct from the final order quantity."
      ]
    },
    {
      id: "core-calculation",
      heading: "Start with the decision you need to make",
      paragraphs: [
        "The reorder threshold is the inventory position at which you should begin the reorder process.",
        "**Average daily use = units used in the selected history period ÷ calendar days in that period**",
        "**Lead-time demand = adjusted average daily use × total replenishment days**",
        "**Safety stock = a documented buffer in units, or adjusted average daily use × selected buffer days**",
        "**Reorder threshold = lead-time demand + safety stock**",
        "**Inventory position = usable stock on hand + confirmed inbound stock − reserved or committed units**",
        "**Headroom above trigger = inventory position − reorder threshold**",
        "**Estimated days until trigger = headroom above trigger ÷ adjusted average daily use**",
        "Only calculate estimated days until the trigger when headroom is positive and the demand assumption is suitable. A zero or negative result means the trigger has already been reached. It does not prove that a replacement order can still arrive before stock runs out."
      ]
    },
    {
      id: "worksheet",
      heading: "Copy the five-block stock-planning worksheet",
      paragraphs: ["Complete one worksheet for each packaging SKU. Keep the original inputs visible whenever you add an adjustment."],
      table: {
        headers: ["Block", "Inputs to record"],
        rows: [
          ["A — Demand basis", "Packaging SKU; history start and end; calendar days; units used; average daily use; documented upcoming change; adjusted average daily use"],
          ["B — Inventory position", "Usable stock on hand; confirmed inbound; reserved or committed units; calculated inventory position"],
          ["C — Replenishment time", "Internal review; artwork or proof approval; supplier-confirmed production and dispatch; freight or transit; customs or receiving allowance where applicable"],
          ["D — Safety buffer", "Method in units or days; selected buffer; reason; owner; review date"],
          ["E — Decision output", "Lead-time demand; safety stock; reorder threshold; inventory position; headroom; estimated days to trigger where suitable; next review date"]
        ],
        footnote: "Use the latest written quote or supplier confirmation for production and delivery inputs. Mark weak inputs as a range or “verification required”."
      },
      afterListParagraphs: [
        "Use packaging consumption rather than sales revenue. If different product sizes use different packaging SKUs, calculate them separately.",
        "Adjust recent use only when there is a documented reason, such as a confirmed campaign, seasonal plan, product launch or known account change."
      ]
    },
    {
      id: "usable-stock",
      heading: "Define usable stock before doing the calculation",
      paragraphs: [
        "Physical stock can overstate what is available. A count may include units that are damaged, obsolete, held for a particular order, printed with an old design or made to a specification that no longer suits the product.",
        "The worksheet therefore uses **usable stock on hand + confirmed inbound − reserved or committed units**.",
        "This is a practical planning definition for this worksheet. Your inventory system may use different terms, so document what each field means and apply it consistently."
      ],
      bullets: [
        "exclude damaged or contaminated stock",
        "exclude obsolete artwork or branding",
        "exclude an incorrect size or specification",
        "subtract units reserved for confirmed orders",
        "count inbound stock only when its quantity, specification and status are sufficiently clear"
      ]
    },
    {
      id: "replenishment-time",
      heading: "Break the replenishment timeline into stages",
      paragraphs: [
        "Custom packaging can involve more than production and freight. A reorder may need an internal forecast, artwork confirmation, proof approval, manufacturing, dispatch, transit and receiving.",
        "**Internal review and decision:** allow for the time needed to approve quantity, budget and the current specification. If several people must sign off, include the normal decision time rather than assuming instant approval.",
        "**Artwork or proofing:** if artwork is changing, allow for file preparation, proof review and corrections. If approved artwork is being reused without change, record that assumption.",
        "**Production and dispatch:** use the supplier’s current written confirmation for the exact packaging specification. Do not treat a planning example or an older order as a standing production promise.",
        "**Freight, customs and receiving:** use the current delivery method and route. Include customs or receiving time only where it applies. If the freight plan is not confirmed, show a range or mark the input for verification instead of creating false precision."
      ]
    },
    {
      id: "safety-buffer",
      heading: "Choose a buffer you can explain",
      paragraphs: [
        "Safety stock absorbs uncertainty in demand, replenishment time or both. It should be a visible assumption, not a hidden percentage that no one can defend.",
        "A simple worksheet can record the buffer as a fixed quantity or as a selected number of days multiplied by adjusted average daily use. Document the reason, owner and review date.",
        "Mature operations with reliable demand and lead-time history may use a more advanced statistical model. This worksheet is a practical operating tool, not a substitute for professional inventory planning."
      ]
    },
    {
      id: "worked-example",
      heading: "Worked example — hypothetical inputs only",
      paragraphs: [
        "Assume a business uses 350 units of one packaging SKU per day. Internal review and approval takes 7 days, the supplier-confirmed production and dispatch input is 35 days, and freight, receiving and contingency total 42 days. The total replenishment time is therefore 84 days.",
        "For this hypothetical example, the buyer selects a 14-day buffer, has 42,000 usable units on hand, no confirmed inbound stock and 2,000 reserved units.",
        "**Lead-time demand = 350 × 84 = 29,400 units**",
        "**Safety stock = 350 × 14 = 4,900 units**",
        "**Reorder threshold = 29,400 + 4,900 = 34,300 units**",
        "**Inventory position = 42,000 + 0 − 2,000 = 40,000 units**",
        "**Headroom above trigger = 40,000 − 34,300 = 5,700 units**",
        "**Estimated days until trigger = 5,700 ÷ 350 = 16.3 days**",
        "On these hypothetical assumptions, the business would review and prepare the reorder now and expects its inventory position to reach the trigger in about 16 days.",
        "This is not a Zero Pack lead-time promise, a stockout guarantee or a recommendation to use a 14-day buffer. Recalculate when demand, specification, artwork, supplier timing, freight conditions or confirmed inbound stock changes."
      ]
    },
    {
      id: "scenario-check",
      heading: "Run at least two scenarios",
      paragraphs: [
        "A single calculation can hide how sensitive the result is to one assumption.",
        "**Base case:** use recent average demand and the currently confirmed replenishment timeline.",
        "**Higher-use or slower-supply case:** use a documented campaign, seasonal demand estimate or longer verified replenishment scenario."
      ],
      table: {
        headers: ["Input", "Base case", "Higher-use / slower-supply case"],
        rows: [
          ["Adjusted daily use", "______", "______"],
          ["Total replenishment days", "______", "______"],
          ["Buffer days or units", "______", "______"],
          ["Reorder threshold", "______", "______"],
          ["Inventory position", "______", "______"],
          ["Headroom", "______", "______"],
          ["Estimated days to trigger", "______", "______"]
        ],
        footnote: "If the result changes materially between scenarios, record a decision range, confirm the weakest inputs and set an earlier review date."
      }
    },
    {
      id: "reorder-versus-order-quantity",
      heading: "Reorder point is not order quantity or MOQ",
      paragraphs: [
        "The reorder threshold tells you when to begin the reorder. It does not decide how many units to buy.",
        "Final order quantity also needs to account for:"
      ],
      bullets: [
        "the supplier-confirmed minimum order quantity for the exact specification",
        "expected demand over the period the order should cover",
        "storage capacity",
        "working capital",
        "artwork and product stability",
        "usable stock age",
        "the current quote and commercial terms"
      ],
      afterListParagraphs: [
        "For the order-quantity side of the decision, read [MOQ in Custom Packaging: Meaning and Order Planning](/articles/what-moq-means-in-custom-packaging)."
      ]
    },
    {
      id: "monthly-review",
      heading: "Use a monthly review checklist",
      bullets: [
        "recount usable stock by packaging SKU",
        "confirm reserved or committed units",
        "check whether inbound stock is still confirmed and correctly specified",
        "recalculate recent average use",
        "record known upcoming demand changes",
        "reconfirm the current approval, production and delivery timeline",
        "review the reason for the safety buffer",
        "run the base and higher-risk scenarios",
        "record the decision owner and next review date",
        "keep the calculation with the quote, specification and proof record"
      ],
      afterListParagraphs: ["This turns reordering into a repeatable operating decision instead of a memory test."]
    },
    {
      id: "limitations",
      heading: "What the worksheet cannot guarantee",
      paragraphs: [
        "A reorder calculation is only as reliable as its inputs. Demand can change, approvals can take longer and delivery conditions can move. The worksheet does not guarantee that stock will not run out, that inbound packaging will arrive by a particular date or that every unit counted will be usable.",
        "Where an input is weak, show a range or record “verification required”. A qualified uncertainty is more useful than a precise answer built on an unsupported assumption."
      ]
    },
    {
      id: "final-decision",
      heading: "Make the decision from four visible numbers",
      paragraphs: [
        "A practical reorder decision uses adjusted average daily use, total replenishment time, a documented buffer and current inventory position.",
        "Calculate the threshold, compare it with usable inventory and set a dated review point. Then confirm the final order quantity against the exact specification, current quote, MOQ and operating constraints.",
        "If you are planning a reorder of custom compostable mailers, [send Zero Pack the current specification, expected demand and timing requirements](/custom-compostable-mailers/#quoteform)."
      ]
    },
    {
      id: "sources",
      heading: "Sources and further reading",
      bullets: [
        "[Oracle Inventory: reorder-point planning](https://docs.oracle.com/cd/A60725_05/html/comnls/us/inv/roplan.htm)",
        "[Oracle NetSuite: reorder point](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_0702045810.html)",
        "[ASCM: safety stock as a contingency for demand and lead-time variability](https://www.ascm.org/ascm-insights/safety-stock-a-contingency-plan-to-keep-supply-chains-flying-high/)",
        "[Zero Pack: MOQ in Custom Packaging](/articles/what-moq-means-in-custom-packaging)",
        "[Zero Pack: What to Ask Before Ordering Custom Packaging](/articles/what-to-ask-before-ordering-custom-packaging)"
      ]
    }
  ],
  faqs: [
    { question: "What is the formula for a custom-packaging reorder point?", answer: "Use expected demand during the full replenishment time plus safety stock. In this worksheet: reorder threshold = adjusted average daily use × total replenishment days + safety stock." },
    { question: "Should confirmed inbound packaging reduce the amount I have left before reordering?", answer: "Confirmed inbound is included in the inventory position, not subtracted from the threshold. Verify the quantity, specification and status before counting it." },
    { question: "How much safety stock should I hold?", answer: "There is no universal amount. Choose a buffer that reflects the demand and lead-time uncertainty you are managing, record the reason and review it when conditions change." },
    { question: "Does the reorder threshold tell me how much to order?", answer: "No. It tells you when to start the reorder. Final order quantity also depends on the confirmed MOQ, expected demand, storage capacity, working capital, specification stability and current quoted terms." },
    { question: "Should I use business days or calendar days?", answer: "Use one consistent time unit. If demand uses calendar days, express the full replenishment timeline in calendar days. If a supplier confirmation uses business days, convert it carefully and document the assumption." },
    { question: "How often should I update the worksheet?", answer: "Review it regularly, such as monthly, and whenever demand, packaging specification, artwork, supplier timing, freight conditions or confirmed inbound stock changes." }
  ]
};
