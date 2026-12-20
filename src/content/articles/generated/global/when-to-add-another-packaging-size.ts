import type { Article } from "../../types";

// ZP-GLOBAL-2026-015 — current research and Final Publication QA verified 21 Dec 2026.
export const whenToAddAnotherPackagingSize: Article = {
  "slug": "when-to-add-another-packaging-size",
  "title": "When Should You Add Another Packaging Size? A Buyer Cost and Stock Worksheet",
  "metaTitle": "When Should You Add Another Packaging Size? A Buyer Cost and Stock Worksheet",
  "category": "Custom packaging & operations",
  "description": "Calculate whether an additional packaging size earns its place in your ecommerce stock range, using order volume, incremental costs, minimum quantities and fit checks.",
  "publishedAt": "2026-12-21",
  "dateModified": "2026-12-21",
  "market": "GLOBAL",
  "jurisdiction": [
    "Global"
  ],
  "topics": [
    "Custom packaging",
    "Packaging sizes",
    "Ecommerce fulfilment",
    "Inventory planning"
  ],
  "heroImage": "https://gwra1fss97zwjqtb.public.blob.vercel-storage.com/articles/ZP-GLOBAL-2026-015/hero-web.webp",
  "heroAlt": "Two different-sized plain mailers, folded garments, a cardboard box, measuring tape, calculator and blank worksheet on a fulfilment workbench.",
  "heroWidth": 1672,
  "heroHeight": 941,
  "hideGuidePromo": true,
  "primaryKeyword": "when to add another packaging size",
  "secondaryKeywords": [
    "ecommerce packaging size range",
    "packaging size break-even",
    "custom packaging minimum order quantity",
    "packaging inventory planning"
  ],
  "relatedSlugs": [
    "how-to-measure-product-for-custom-mailer",
    "test-custom-mailer-sample-before-production",
    "compare-custom-packaging-quotes",
    "when-to-reorder-custom-packaging"
  ],
  "answerBox": "Add a new packaging size when it passes the actual pack-out and protection checks, has enough eligible recurring orders to justify its incremental cost, and fits your stock and cash constraints. Compare the cost of shipping the same orders in the existing and proposed size over the same planning period. Calculate the break-even order volume separately from the minimum quantity you need to buy. There is no universal number of packaging sizes that suits every ecommerce business.",
  "keyTakeaways": [
    "Use recurring order combinations, not the number of product SKUs, as the starting point.",
    "Compare both formats only where the proposed pack is suitable and has passed the relevant sample checks.",
    "Use quoted shipping and packing costs for the actual sealed parcels.",
    "Separate break-even order volume from purchase quantity, cash outlay and unused stock.",
    "Test a lower-demand scenario before committing to a new size."
  ],
  "sections": [
    {
      "id": "why-add-a-size",
      "heading": "Start with the problem an extra size would solve",
      "paragraphs": [
        "A second or third packaging size may make sense when a recurring order group is awkward to pack in the existing range. The decision is different from selecting a suitable size for one product. An additional size is another stock item to purchase, store, replenish and distinguish on the packing bench.",
        "[Canada Post’s ecommerce packaging guide](https://origin-www.postescanada.ca/cpc/doc/en/support/preparing/packaging-guide.pdf#page=21) discusses matching sizes to customer buying patterns and testing combinations of products. Adapt that approach to your own order data rather than adopting a prescribed number of sizes.",
        "Choose one proposed size to compare with your present range. Write down the specific problem it would address: a lower cost for certain recurring orders, a better handling process or a protection requirement. A size needed for safe protection should be evaluated on suitability first, even if the simple cost calculation is unfavourable."
      ]
    },
    {
      "id": "eligible-orders",
      "heading": "Count only orders the new size can actually serve",
      "paragraphs": [
        "Start with a representative period of completed orders and separate single products from common bundles. Include the inner packaging, labels, permitted folding and protective materials. Record the actual current pack and trial the candidate with the real order configuration.",
        "Flexible mailers can suit many soft or non-fragile products. Fragile, sharp or heavy items may need a different protective construction or a rigid outer pack. Do not put those orders into a mailer cost comparison unless suitability has been confirmed. [UPS packaging guidance](https://www.ups.com/au/en/support/shipping-support/packaging-tips) illustrates why appropriate outer packaging and protection matter; follow the relevant carrier and product-specific requirements."
      ],
      "numberedList": [
        "List recurring order groups and their shipped quantities for the planning period.",
        "Check each group against the current size and candidate size, using actual products and pack-out.",
        "Exclude untested, failed-fit or protection-sensitive groups until suitable packing evidence is available.",
        "Assign eligible orders to the candidate only once, even if several candidate sizes could fit."
      ],
      "afterListParagraphs": [
        "Use our [mailer fit-test worksheet](https://www.zeropack.co/articles/how-to-measure-product-for-custom-mailer/) and [sample approval guide](https://www.zeropack.co/articles/test-custom-mailer-sample-before-production/) for the physical checks. A successful internal sample check is not a guarantee of transport performance."
      ]
    },
    {
      "id": "variable-cost",
      "heading": "Calculate the difference in cost per eligible shipment",
      "paragraphs": [
        "Use comparable actual or quoted variable costs for each eligible group. Include the outer packaging, protective materials, labels or closure consumables if they differ, packing labour based on your measured process, and outbound delivery charges. Use the same currency, tax basis and planning period throughout.",
        "Measure and weigh both sealed pack-outs, not the empty packaging. Some carrier services use dimensional weight in their rating process; [FedEx's US dimensional weight calculator](https://page.message.fedex.com/weight_calculator) provides one example, subject to its service guide and contract. Check your own carrier terms and actual quoted charges. A smaller outer pack can have the same charge if both shipments fall into the same price band.",
        "For each order group, subtract the new variable cost per shipment from the current variable cost. Multiply the difference by the forecast eligible order count. Add the group totals to obtain gross incremental savings for the planned period. If the new cost is higher, retain the negative difference rather than ignoring it."
      ]
    },
    {
      "id": "break-even",
      "heading": "Use break-even volume as a decision check",
      "paragraphs": [
        "Subtract any additional fixed costs attributable to introducing the size over the same period, such as a separate setup charge or additional storage allocation, if those costs have not already been included. Avoid counting a charge twice if the quote incorporates it in the unit price.",
        "For a single group with a positive per-shipment saving, break-even eligible shipments = incremental fixed cost ÷ saving per shipment. Round up to the next whole shipment where the result is fractional. At exact break-even the model has recovered the added fixed cost but shows no net saving.",
        "With several order groups, calculate each group's gross contribution separately, then subtract fixed costs once. A blended break-even figure is only meaningful if you state the assumed order mix. If savings per shipment are zero or negative, the simple cost model provides no positive break-even argument."
      ]
    },
    {
      "id": "stock-cash",
      "heading": "Test minimum quantity and cash separately",
      "paragraphs": [
        "A cost break-even figure is not an order quantity. Obtain a written quote for the exact proposed size and print specification, including the applicable minimum order quantity, setup charges and inbound costs. A positive forecast contribution may still require more stock or upfront cash than you want to commit.",
        "Estimate the actual initial cash outlay based on payment timing in the quote. Calculate the number of unused units at the end of the period as the purchased units less expected consumption, with zero as the floor. If forecast consumption exceeds the quoted quantity, model replenishment as well.",
        "Stock left over is not automatically a loss. Check whether it can realistically be used later, considering specification or artwork changes, storage conditions and the expected demand. If it is unlikely to be usable, include its estimated unrecoverable cost in the financial comparison without counting the same units twice. Review our [quote comparison worksheet](https://www.zeropack.co/articles/compare-custom-packaging-quotes/) for comparable quote inputs."
      ]
    },
    {
      "id": "worksheet",
      "heading": "Copy this add-one-size worksheet",
      "paragraphs": [
        "Complete one row per recurring eligible order group for the variable costs. Keep the additional fixed commitment at the candidate-size level."
      ],
      "table": {
        "headers": [
          "Field",
          "What to enter"
        ],
        "rows": [
          [
            "Order group and fit",
            "Actual packed combination, current and proposed pack references, fit/protection outcome"
          ],
          [
            "Eligible shipments",
            "Forecast count over the chosen period and supporting order history"
          ],
          [
            "Current variable cost",
            "Outer packaging, other materials, labour and actual quoted shipping per order"
          ],
          [
            "Candidate variable cost",
            "Same cost components, based on the trial pack-out and quoted rate"
          ],
          [
            "Gross savings",
            "Count × (current cost − candidate cost); sum all group totals"
          ],
          [
            "Net benefit",
            "Gross savings − additional fixed costs not already included"
          ],
          [
            "Purchase and stock",
            "Minimum quantity, purchase cost, initial cash outlay, forecast remaining units"
          ],
          [
            "Decision",
            "Protection gate, cost and cash results, lower-demand scenario, next action and owner"
          ]
        ],
        "footnote": "A buyer planning record. Use your own cost assumptions, quote terms and risk allowances. It is not a supplier quote or guarantee of savings."
      }
    },
    {
      "id": "worked-example",
      "heading": "Worked example: the saving looks good, but stock still matters",
      "paragraphs": [
        "Hypothetical example in one consistent currency, with no tax or other charges for simplicity. An apparel business forecasts 2,400 eligible orders in a planning window. Both sizes pass its defined sample checks. The candidate saves 0.40 per shipment after packaging, labour and carrier costs. An additional one-off setup charge of 450 is not included in the unit cost."
      ],
      "table": {
        "headers": [
          "Measure",
          "Base case",
          "Lower-demand case"
        ],
        "rows": [
          [
            "Eligible orders",
            "2,400",
            "800"
          ],
          [
            "Gross savings",
            "960",
            "320"
          ],
          [
            "Setup cost",
            "450",
            "450"
          ],
          [
            "Net modelled benefit before unused-stock loss",
            "510",
            "−130"
          ],
          [
            "Minimum purchased",
            "3,000",
            "3,000"
          ],
          [
            "Forecast remaining stock",
            "600",
            "2,200"
          ]
        ],
        "footnote": "Illustrative figures only. The same size and purchase commitment are assumed in both cases. No rate, MOQ or price is representative of Zero Pack."
      },
      "afterListParagraphs": [
        "The break-even is 450 ÷ 0.40 = 1,125 eligible orders. If the minimum purchase is 3,000 units at 0.65 per unit, the stock purchase costs 1,950, plus the 450 setup for an illustrative 2,400 initial cash outlay, assuming both are paid upfront. The 0.65 consumed-unit cost is already included in the per-shipment comparison, so do not deduct the entire stock purchase again from the net modelled benefit.",
        "The lower-demand scenario fails the cost test and leaves 2,200 units. Even the base case leaves 600 units. Before placing a real order, decide whether leftover stock is likely to be usable and whether the cash commitment works."
      ]
    },
    {
      "id": "decision",
      "heading": "Make a controlled decision and review it after launch",
      "paragraphs": [
        "If the candidate passes protection, the cost comparison is positive under credible assumptions, and the additional stock is manageable, request the exact production specification and agree sample approval before buying.",
        "If the cost case is marginal, compare retaining the current range, using a suitable existing stock format for the occasional order or delaying the new size until demand is clearer. Record the reason for the decision. For a necessary protective format, record the suitability rationale separately from the cost model.",
        "After introducing the new size, track eligible orders, actual material usage, packing time, carrier charges and any damage or packing problems. Compare actual results with your worksheet. Use the [reorder planning guide](https://www.zeropack.co/articles/when-to-reorder-custom-packaging/) for replenishment decisions; revisit the size if order mix, costs or specification changes."
      ]
    }
  ],
  "faqs": [
    {
      "question": "How many packaging sizes should an ecommerce brand stock?",
      "answer": "There is no universal number. Start from recurring order combinations, validated protection requirements and actual cost and inventory data. Add a size when it solves a documented problem and the commitment is appropriate."
    },
    {
      "question": "Does a smaller mailer always reduce shipping costs?",
      "answer": "No. Quote the actual sealed parcel using your relevant carrier service and contract. The charge can remain unchanged when the parcel stays within the same billable weight or pricing band."
    },
    {
      "question": "Is break-even shipment volume the same as the minimum order quantity?",
      "answer": "No. Break-even is the number of eligible shipments needed to cover incremental fixed costs at the modelled saving. The minimum quantity is the purchase commitment under the supplier quote. Test both independently."
    },
    {
      "question": "What if the proposed size is better for product protection but costs more?",
      "answer": "Prioritise suitability. Compare suitable protective options and record why a separate format is justified. Do not count an unsuitable cheaper pack as an acceptable baseline."
    },
    {
      "question": "How should unused packaging stock be treated?",
      "answer": "Estimate remaining units and whether you can realistically use them later. Record cash exposure separately; include any expected unrecoverable stock cost in the decision model without double counting."
    }
  ],
  "cta": {
    "title": "Planning a custom packaging size range?",
    "text": "Zero Pack can discuss made-to-order compostable packaging options for your recurring order groups. Confirm the suitable format, specifications and quantities for your project.",
    "links": [
      {
        "label": "Discuss your packaging requirements",
        "href": "/contact",
        "variant": "primary"
      }
    ]
  }
};
