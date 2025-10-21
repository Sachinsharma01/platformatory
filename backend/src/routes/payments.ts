import express from "express";
import { asyncHandler } from "../utils/requestHandler";
import paymentController from "../controllers/paymentController";

const router: express.Router = express.Router();

router.post(
  "/checkout-session",
  asyncHandler(paymentController.createCheckoutSession)
);
router.post(
  "/webhook",
  express.raw({ type: "application/json" }),
  asyncHandler(paymentController.handleStripeWebhook)
);

export default router;
