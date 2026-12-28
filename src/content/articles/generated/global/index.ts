import type { Article } from "../../types";
import { planBrandedMailerCutoverRebrand } from "./plan-branded-mailer-cutover-rebrand";
import { compareCustomMailerPackingTimes } from "./compare-custom-mailer-packing-times";
import { testShippingLabelAreaCustomMailer } from "./test-shipping-label-area-custom-mailer";
import { whenToAddAnotherPackagingSize } from "./when-to-add-another-packaging-size";
import { reviewCustomPackagingSupplierScorecard } from "./review-custom-packaging-supplier-scorecard";
import { controlPackagingChangesRepeatOrders } from "./control-packaging-changes-repeat-orders";
import { supplierCorrectiveActionCustomPackaging } from "./supplier-corrective-action-custom-packaging";
import { approveCustomPackagingArtwork } from "./approve-custom-packaging-artwork";
import { checkCustomPackagingDelivery } from "./check-custom-packaging-delivery";
import { compareCustomPackagingQuotes } from "./compare-custom-packaging-quotes";
import { customPackagingOverrunsUnderruns } from "./custom-packaging-overruns-underruns";
import { customPackagingSpecificationSheet } from "./custom-packaging-specification-sheet";
import { howToDisposeOfCompostablePackaging } from "./how-to-dispose-of-compostable-packaging";
import { howToMeasureProductForCustomMailer } from "./how-to-measure-product-for-custom-mailer";
import { singleVsDoubleAdhesiveMailersReturns } from "./single-vs-double-adhesive-mailers-returns";
import { storeCompostablePackagingStockRotation } from "./store-compostable-packaging-stock-rotation";
import { testCustomMailerSampleBeforeProduction } from "./test-custom-mailer-sample-before-production";
import { whenToReorderCustomPackaging } from "./when-to-reorder-custom-packaging";

export const generatedGlobalArticles: Article[] = [
  planBrandedMailerCutoverRebrand,
  compareCustomMailerPackingTimes,
  testShippingLabelAreaCustomMailer,
  whenToAddAnotherPackagingSize,
  reviewCustomPackagingSupplierScorecard,
  controlPackagingChangesRepeatOrders,
  supplierCorrectiveActionCustomPackaging,
  approveCustomPackagingArtwork,
  checkCustomPackagingDelivery,
  compareCustomPackagingQuotes,
  customPackagingSpecificationSheet,
  customPackagingOverrunsUnderruns,
  storeCompostablePackagingStockRotation,
  testCustomMailerSampleBeforeProduction,
  whenToReorderCustomPackaging,
  howToMeasureProductForCustomMailer,
  singleVsDoubleAdhesiveMailersReturns,
  howToDisposeOfCompostablePackaging,
];
