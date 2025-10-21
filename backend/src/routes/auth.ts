import express from "express";
import { asyncHandler } from "../utils/requestHandler";
import authController from "../controllers/authController";

const router: express.Router = express.Router();

router.post("/signup", asyncHandler(authController.signup));
router.post("/login", asyncHandler(authController.login));

export default router;
