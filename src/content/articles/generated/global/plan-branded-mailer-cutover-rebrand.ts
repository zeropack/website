import type { Article } from "../../types";

// ZP-GLOBAL-2026-018 — canonical research and Final Publication QA verified 29 Dec 2026.
export const planBrandedMailerCutoverRebrand: Article = {
  "slug": "plan-branded-mailer-cutover-rebrand",
  "title": "How to Plan a Branded Mailer Cutover During a Rebrand",
  "metaTitle": "How to Plan a Branded Mailer Cutover During a Rebrand",
  "category": "Custom packaging & operations",
  "description": "Plan a branded mailer switch by size and warehouse using usable stock, demand, confirmed arrivals and a worked cutover worksheet.",
  "publishedAt": "2026-12-29",
  "dateModified": "2026-12-29",
  "market": "GLOBAL",
  "jurisdiction": [
    "Global"
  ],
  "topics": [
    "Custom packaging",
    "Mailers",
    "Rebranding",
    "Inventory planning",
    "Ecommerce fulfilment"
  ],
  "hideGuidePromo": true,
  "primaryKeyword": "branded mailer cutover plan",
  "secondaryKeywords": [
    "packaging rebrand stock transition",
    "old and new packaging inventory",
    "mailer rebrand worksheet",
    "packaging stock runout"
  ],
  "relatedSlugs": [
    "control-packaging-changes-repeat-orders",
    "when-to-reorder-custom-packaging",
    "when-to-add-another-packaging-size"
  ],
  "answerBox": "Plan the switch separately for each mailer size and warehouse. Count usable old stock after reservations and holds, compare it with unallocated demand, and record when approved new stock will actually be available. A fixed launch date can leave old stock in one location and a shortfall in another. Agree the permitted use-up window and resolve each gap before releasing a cutover plan.",
  "keyTakeaways": [
    "Separate physical stock from usable, reserved and held units.",
    "Calculate run-out by size and location using the same demand basis.",
    "Check confirmed arrivals and release status before relying on new stock.",
    "Record who can approve use-up, transfers and remaining stock decisions."
  ],
  "sections": [
    {
      "id": "scope",
      "heading": "Start with the decision for each size and location",
      "paragraphs": [
        "A rebrand changes the artwork on a mailer, but the warehouse may still hold several sizes of the previous version. A single changeover date can hide different run-out dates. Work with the buyer and fulfilment team to decide which version may be used for each order and location.",
        "The [PBI rebrand project account](https://www.pbi-ltd.co.uk/packaging-rebrand) describes coordinating run-out and introduction across product codes. [FLEX’s fulfilment guidance](https://www.flexfulfillment.eu/help-center/setting-up-branded-packaging-inserts-with-fulfillment/) treats branded materials as stock with defined usage rules. Confirm the actual capabilities and records of your own fulfilment partner."
      ]
    },
    {
      "id": "inputs",
      "heading": "Collect the stock and demand inputs",
      "numberedList": [
        "List each size, location and old or new version. Record the approved artwork and specification reference for each.",
        "Count physical old stock. Subtract reserved units and held or quarantined units once to get usable old stock. Keep excluded units in a separate record.",
        "Estimate demand for the same period and location. Exclude orders already covered by reservations so they are not counted twice.",
        "Record new-stock arrivals by quantity and date, with confirmation and release status. Keep unconfirmed arrivals separate from available stock.",
        "Agree whether old and new artwork may coexist and who can approve exceptions. Check product fit, closure and artwork approval before either version is allocated."
      ],
      "afterListParagraphs": [
        "The [Bottle Source inventory guide](https://bottlesourcecorp.com/blogs/news/inventory-control-for-packaging) discusses checking inventory and open orders around packaging changes. Reconcile the ledger with the warehouse before committing to a date."
      ]
    },
    {
      "id": "worksheet",
      "heading": "Copy the size-by-location transition worksheet",
      "paragraphs": [
        "Use one row per size and location and a weekly projection for each version. Usable old stock = physical stock − reserved stock − held stock. Projected old balance = opening usable old stock − demand allocated to old stock, with a minimum of zero. Record any remaining demand separately and allocate it only to approved available new stock.",
        "Track receipts and releases in the period when they occur. Do not pool locations unless a transfer quantity and arrival are confirmed. Recalculate after changes in demand, stock counts or inbound dates."
      ],
      "table": {
        "headers": [
          "Field",
          "Record for each size and location"
        ],
        "rows": [
          [
            "Identity",
            "Size, warehouse, old/new version and approval references"
          ],
          [
            "Opening stock",
            "Physical old units, reserved units, held units and usable balance"
          ],
          [
            "Demand",
            "Unallocated units by week and the forecast owner"
          ],
          [
            "New supply",
            "Confirmed quantity, receipt date and release status"
          ],
          [
            "Projection",
            "Old balance, new balance and unfilled demand by week"
          ],
          [
            "Decision",
            "Permitted use-up date, owner, exception and next review"
          ]
        ],
        "footnote": "Planning template. Check physical counts and approvals before release."
      }
    },
    {
      "id": "example",
      "heading": "Worked example with two sizes and two warehouses",
      "paragraphs": [
        "The following figures are hypothetical. Assume constant weekly unallocated demand, no transfers, and a fixed switch at the start of week 3. New stock is expected at the start of week 3, subject to receipt and release. Old stock may be used in weeks 1 and 2 only under the assumed fixed-date plan.",
        "Opening physical, reserved and held counts respectively are 1,200 / 150 / 50 for East small, 500 / 100 / 0 for West small, 800 / 100 / 0 for East large, and 300 / 0 / 0 for West large. The table uses the resulting usable quantities. The weekly demand excludes the reserved orders."
      ],
      "table": {
        "headers": [
          "Size and site",
          "Usable old",
          "Demand/week",
          "Old left after week 2",
          "Gap before week 3"
        ],
        "rows": [
          [
            "Small, East",
            "1,000",
            "400",
            "200",
            "0"
          ],
          [
            "Small, West",
            "400",
            "250",
            "0",
            "100"
          ],
          [
            "Large, East",
            "700",
            "200",
            "300",
            "0"
          ],
          [
            "Large, West",
            "300",
            "150",
            "0",
            "0"
          ]
        ],
        "footnote": "Hypothetical units. Gap is unmet demand in weeks 1–2 before new stock is available."
      },
      "afterListParagraphs": [
        "Small West uses 250 units in week 1 and has 150 left for 250 units of week 2 demand. The 100-unit gap needs an approved earlier receipt, a confirmed transfer or a revised fulfilment plan. Do not assume a transfer from East is available.",
        "At the start of week 3 the fixed-date plan leaves 200 small and 300 large old units in East. If controlled use-up is approved, East small can use 200 old units in week 3 and needs 200 new units that week. East large can use 200 old units in week 3 and has 100 left for week 4. The West small gap still needs its own decision."
      ]
    },
    {
      "id": "options",
      "heading": "Compare a fixed date with controlled use-up",
      "bullets": [
        "Fixed date — identify stock remaining at the switch, where it will be held and who decides its disposition. Check that released new stock can cover each location.",
        "Controlled use-up — define which sizes and sites may continue using old stock, the end condition and how the fulfilment team will distinguish versions.",
        "Mixed transition — use a location-specific plan only when the buyer and fulfilment partner can control the allocation and the approved customer presentation."
      ],
      "afterListParagraphs": [
        "The [Handle Branding discussion of overlapping packs](https://www.handlebranding.com.au/latest-news-blog/packaging-refresh-old-new-pack-overlap) highlights the need to consider what customers see during a transition. Confirm whether old and new presentation is acceptable for the actual product and channel. Any legal, contractual or certification restrictions need the appropriate review."
      ]
    },
    {
      "id": "release",
      "heading": "Release and check the first affected orders",
      "paragraphs": [
        "Give the warehouse the approved version by size and location, effective date, stock handling instructions and an owner for exceptions. Verify the first affected orders against the approved artwork and specification. Reconcile remaining old stock and unresolved gaps at the next review.",
        "Use the [repeat-order change record](https://www.zeropack.co/articles/control-packaging-changes-repeat-orders/) for revision approval and the [reorder worksheet](https://www.zeropack.co/articles/when-to-reorder-custom-packaging/) for replenishment planning. The transition ledger brings those decisions together for a specific cutover."
      ]
    }
  ],
  "faqs": [
    {
      "question": "When should the new mailer version go live?",
      "answer": "Set the date by size and location after checking usable stock, demand, confirmed receipt and release. The authorised owner must approve the changeover and any permitted overlap."
    },
    {
      "question": "Can we use old and new artwork together?",
      "answer": "Only where the responsible owners confirm that the versions are approved for the product, channel and intended use. Record the permitted scope and end condition."
    },
    {
      "question": "How do we handle a stock gap before the new mailers arrive?",
      "answer": "Check an earlier confirmed receipt, an approved transfer or a revised fulfilment plan. Keep the gap visible until the owner confirms a workable action."
    },
    {
      "question": "Should held stock count towards the cutover?",
      "answer": "Exclude held or quarantined units from usable stock until released. Record them separately and avoid subtracting reservations twice."
    }
  ],
  "cta": {
    "title": "Planning a custom mailer rebrand?",
    "text": "Discuss your sizes, artwork, quantities and delivery locations with Zero Pack before confirming the new specification.",
    "links": [
      {
        "label": "Explore custom compostable mailers",
        "href": "https://www.zeropack.co/custom-compostable-mailers/",
        "variant": "primary"
      }
    ]
  },
  "heroImage": "https://gwra1fss97zwjqtb.public.blob.vercel-storage.com/articles/ZP-GLOBAL-2026-018/hero-web.webp",
  "heroAlt": "Two sizes of ivory and sage mailers beside a blank stock worksheet on a warehouse workbench.",
  "heroWidth": 1672,
  "heroHeight": 941
};
