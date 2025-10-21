import { Request, Response, NextFunction } from "express";
import { CustomError } from "../utils/error";
import prisma from "../config/prisma";
import { OrderItem } from "../interfaces/order";

export default {
  createOrder: async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const userId = req.user?.id;
      const { items }: { items: OrderItem[] } = req.body;

      if (!items || items.length === 0) {
        throw new CustomError("Your Cart is empty!!");
      }

      const cart = await prisma.cart.findUnique({
        where: { userId: Number(userId) },
        include: {
          items: {
            include: {
              product: true,
            },
          },
        },
      });

      if (!cart) {
        throw new CustomError("Cart not found");
      }

      const productIds = items.map((item) => item.productId);
      const products = await prisma.product.findMany({
        where: { id: { in: productIds } },
      });

      let total = 0;
      const orderItems: Array<any> = [];

      for (const item of items) {
        const product = products.find((p: any) => p.id === item.productId);
        if (!product) {
          throw new CustomError(`Product ${item.productId} not found`);
        }

        const itemTotal = product.price * item.quantity;
        total += itemTotal;

        orderItems.push({
          productId: Number(product.id),
          quantity: Number(item.quantity),
          cartId: cart.id
        });
      }

      // Create order and its items
      const order = await prisma.order.create({
        data: {
          userId: userId as number,
          total,
          billinAddress: JSON.stringify(req.body.billinInfo),
          shippingAddress: JSON.stringify(req.body.shippingInfo),
          items: {
            create: orderItems,
          },
        },
        include: { items: true },
      });


      res.status(201).json({
        message: "Order created successfully",
        order,
      });
    } catch (error) {
      next(error);
    }
  },
};
