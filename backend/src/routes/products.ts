import express from 'express';
import productController from '../controllers/productController';
import { asyncHandler } from '../utils/requestHandler';


const router : express.Router = express.Router();

router.get('/', asyncHandler(productController.getProducts) );
router.get('/:id', asyncHandler(productController.getProductById));

export default router;