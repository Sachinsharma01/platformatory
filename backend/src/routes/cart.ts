import express from "express";
import { asyncHandler } from "../utils/requestHandler";
import cartController from "../controllers/cartController";

const router: express.Router = express.Router();

router.get("/", asyncHandler(cartController.getCart));
router.post('/', asyncHandler(cartController.addItemToCart));
router.put('/:id', asyncHandler(cartController.updateItemQuantity));
router.delete('/:id', asyncHandler(cartController.removeItemFromCart));

export default router;
