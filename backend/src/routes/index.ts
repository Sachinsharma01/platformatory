import express from "express";
import authRoutes from "./auth";
import auth0Routes from "./auth0";
import cartRoutes from "./cart";
import { authenticateAndSync } from "../middlewares/auth";
import productsRoutes from "./products";
import paymentsRoutes from "./payments";
import orderRoutes from "./order";

const router: express.Router = express.Router();

// Public routes (no authentication required)
router.use("/auth", authRoutes);
router.use('/products', productsRoutes);

// Auth0 protected routes
router.use("/auth0", auth0Routes);

// Protected routes (Auth0 authentication required)
router.use("/cart", authenticateAndSync, cartRoutes);
router.use('/payments', authenticateAndSync, paymentsRoutes);
router.use('/orders', authenticateAndSync, orderRoutes);

export default router;
