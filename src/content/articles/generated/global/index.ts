import type { Article } from "../../types";
import { customPackagingOverrunsUnderruns } from "./custom-packaging-overruns-underruns";
import { customPackagingSpecificationSheet } from "./custom-packaging-specification-sheet";
import { howToDisposeOfCompostablePackaging } from "./how-to-dispose-of-compostable-packaging";
import { howToMeasureProductForCustomMailer } from "./how-to-measure-product-for-custom-mailer";
import { singleVsDoubleAdhesiveMailersReturns } from "./single-vs-double-adhesive-mailers-returns";
import { storeCompostablePackagingStockRotation } from "./store-compostable-packaging-stock-rotation";
import { testCustomMailerSampleBeforeProduction } from "./test-custom-mailer-sample-before-production";
import { whenToReorderCustomPackaging } from "./when-to-reorder-custom-packaging";

export const generatedGlobalArticles: Article[] = [
  customPackagingSpecificationSheet,
  customPackagingOverrunsUnderruns,
  storeCompostablePackagingStockRotation,
  testCustomMailerSampleBeforeProduction,
  whenToReorderCustomPackaging,
  howToMeasureProductForCustomMailer,
  singleVsDoubleAdhesiveMailersReturns,
  howToDisposeOfCompostablePackaging,
];
