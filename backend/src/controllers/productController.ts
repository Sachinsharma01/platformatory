import { NextFunction, Request, Response } from "express";
import prisma from "../config/prisma";
import logger from "../config/logger";
import { CustomError } from "../utils/error";

export default {
  getProducts: async ( req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      logger.info("Fetching products with query...", req.query);
      const limit: Number = req.query.limit ? Number(req.query.limit) : 10;
      const offset: Number = req.query.offset ? Number(req.query.offset) : 0;
      const search: string = req.query.q ? String(req.query.q) : "";
      const sortOrder: string = req.query.sortOrder ? String(req.query.sortOrder) : "asc";
      const sortBy: string = req.query.sortBy ? String(req.query.sortBy) : "price";

      const whereClause: any = {};
      const orderByClause: any = {};

      if (search && search.length) {
        whereClause.name = {
          contains: search,
          mode: "insensitive",
        };
      }

      if (sortBy && sortOrder) {
        orderByClause[sortBy] = sortOrder;
      }

      logger.info("Products fetch query: ", { where: whereClause, orderBy: orderByClause });

      const products = await prisma.product.findMany({
        where: whereClause,
        orderBy: orderByClause,
        skip: Number(offset),
        take: Number(limit),
      });
      res.status(200).json({
        message: "Products Fetched Successfully!!",
        data: products,
      });
    } catch (error) {
      next(error);
    }
  },


  getProductById: async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { id } = req.params;
      const product = await prisma.product.findUnique({
        where: { id: Number(id) },
      });

      if (!product) {
        throw new CustomError("Product not found");
      }

      res.status(200).json({
        message: "Product Fetched Successfully!!",
        data: product,
      });
    } catch (error) {
      next(error);
    }
  },
};
