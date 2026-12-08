import type { Article } from "../../types";
import { howToDisposeOfCompostablePackaging } from "./how-to-dispose-of-compostable-packaging";
import { howToMeasureProductForCustomMailer } from "./how-to-measure-product-for-custom-mailer";
import { singleVsDoubleAdhesiveMailersReturns } from "./single-vs-double-adhesive-mailers-returns";
import { storeCompostablePackagingStockRotation } from "./store-compostable-packaging-stock-rotation";
import { testCustomMailerSampleBeforeProduction } from "./test-custom-mailer-sample-before-production";
import { whenToReorderCustomPackaging } from "./when-to-reorder-custom-packaging";

export const generatedGlobalArticles: Article[] = [
  storeCompostablePackagingStockRotation,
  testCustomMailerSampleBeforeProduction,
  whenToReorderCustomPackaging,
  howToMeasureProductForCustomMailer,
  singleVsDoubleAdhesiveMailersReturns,
  howToDisposeOfCompostablePackaging,
];

