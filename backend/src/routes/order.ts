import express from 'express';
import { asyncHandler } from '../utils/requestHandler';
import orderController from '../controllers/orderController';

const router: express.Router = express.Router();


router.post('/', asyncHandler(orderController.createOrder))

export default router;