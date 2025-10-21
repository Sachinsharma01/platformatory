import { NextFunction, Request, Response } from "express";
import prisma from "../config/prisma";

export default {
  getCart: async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const user = req.user;

      const cartDetails = await prisma.cart.findFirst({
        where: {
          userId: Number(user?.id),
        },
        include: {
          items: {
            include: {
              product: true,
            },
          },
        },
      });

      res.status(200).json({
        message: "Cart Details Fetched Successfully!!",
        data: cartDetails
      });
    } catch (error) {
      next(error);
    }
  },

  updateItemQuantity: async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const { quantity } = req.body;
      const updatedCart = await prisma.cartItem.update({
        where: { id: Number(id) },
        data: { quantity },
      });
      res.status(200).json({
        message: "Item Quantity Updated Successfully!!",
        data: updatedCart,
      });
    } catch (error) {
      next(error);
    }
  },

  removeItemFromCart: async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { id } = req.params;
      const removedCart = await prisma.cartItem.delete({
          where: { id: Number(id) },
        });
        res.status(200).json({
          message: "Item Removed From Cart Successfully!!",
          data: removedCart,
        });
      } catch (error) {
        next(error);
      }
    },

  addItemToCart: async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const { productId, quantity, create } = req.body;
        if (create) {
            const cart = await prisma.cart.create({
                data: {
                    userId: Number(req.user?.id),
                },
            });
            const cartItem = await prisma.cartItem.create({
                data: {
                    cartId: cart.id,
                    productId,
                    quantity,
                },
            });
            res.status(200).json({
                message: "Item Added To Cart Successfully!!",
                data: cartItem,
            });
            return;
        }
        const { id } = req.query;
        const cartItem = await prisma.cartItem.create({
            data: {
                cartId: Number(id),
                productId,
                quantity,
            },
        });
        res.status(200).json({
            message: "Item Added To Cart Successfully!!",
            data: cartItem,
        });
    } catch (error) {
      next(error);
    }   
  },
};
