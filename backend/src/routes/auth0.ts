import express from "express";
import { asyncHandler } from "../utils/requestHandler";
import auth0Controller from "../controllers/auth0Controller";
import { authenticateAndSync } from "../middlewares/auth";

const router: express.Router = express.Router();

// All Auth0 routes require authentication
router.get("/profile", authenticateAndSync, asyncHandler(auth0Controller.getProfile));
router.put("/profile", authenticateAndSync, asyncHandler(auth0Controller.updateProfile));
router.delete("/account", authenticateAndSync, asyncHandler(auth0Controller.deleteAccount));

export default router;
