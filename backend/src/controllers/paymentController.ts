import { NextFunction, Request, Response } from "express";
import Stripe from "stripe";
import logger from "../config/logger";
import prisma from "../config/prisma";
import { CustomError } from "../utils/error";
import constants from "../utils/constants";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string);

export default {
  createCheckoutSession: async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      logger.info("Initiating the payment checkour for ", req.body);
      const { orderId } = req.body;
      const order = await prisma.order.findUnique({
        where: {
          id: orderId,
        },
        include: {
          items: {
            include: {
              product: true,
            },
          },
        },
      });

      if (!order) {
        throw new CustomError("Order not found");
      }

      const cart = await prisma.cart.findUnique({
        where: { userId: Number(req.user?.id) },
        include: {
          items: {
            include: {
              product: true,
            },
          },
        },
      });

      const lineItemsToCreate: Stripe.Checkout.SessionCreateParams.LineItem[] =
        order.items.map((item: any) => ({
          price_data: {
            currency: "inr",
            product_data: { name: item.product.name },
            unit_amount: Math.round(item.product.price * 100),
          },
          quantity: item.quantity,
        }));

        const add = JSON.parse(order.shippingAddress as string)
        const customer = await stripe.customers.create({
          name: add?.firstNname || "Customer",
          email: req.user?.email,
          address: {
            line1: add.address,
            line2: add.address,
            city: add.city,
            state: add.state,
            postal_code: add.postalCode,
            country: add.country,
          }
        });

      const params: Stripe.Checkout.SessionCreateParams = {
        mode: "payment",
        line_items: lineItemsToCreate,
        success_url:
          `http://localhost:5173/checkout/success`,
        cancel_url: "http://localhost:3000/cancel",
        metadata: {
          orderId: order.id.toString(),
          user: req?.user?.id?.toString() || "",
        },
        customer: customer?.id,
      };

      const session = await stripe.checkout.sessions.create(params);

      await prisma.order.update({
        where: { id: orderId },
        data: { stripeSessionId: session.id, paymentStatus: "pending" },
      });

      logger.info("Checkout Session Created Successfully!!", session);

      // Clear the cart after successful order creation
      await prisma.cartItem.deleteMany({
        where: { cartId: cart?.id },
      });

      await prisma.cart.delete({
        where: { id: cart?.id },
      });

      res.status(200).json({
        message: "Checkout Session Created Successfully!!",
        data: session,
      });
    } catch (error) {
      next(error);
    }
  },

  handleStripeWebhook: async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const signature: string | undefined =
        req.headers["stripe-signature"]?.toString();
      let event: Stripe.Event | null = null;

      try {
        event = stripe.webhooks.constructEvent(
          req.body,
          signature as string,
          process.env.STRIPE_WEBHOOK_SECRET as string
        );
      } catch (error) {
        logger.error("Error occured while constructing an event", error);
        next(error);
      }

      switch (event?.type) {
        case constants.Stripe.events.COMPLETE:
          const session = event.data.object as Stripe.Checkout.Session;

          await prisma.order.updateMany({
            where: { stripeSessionId: session.id },
            data: { paymentStatus: "paid" },
          });
          logger.info("Payment Successfull form session: ", session);
          break;

        case constants.Stripe.events.EXPIRED:
          const expiredSession = event.data.object as Stripe.Checkout.Session;
          await prisma.order.updateMany({
            where: { stripeSessionId: expiredSession.id },
            data: { paymentStatus: "expired" },
          });
          logger.info("Payment Expired for session: ", expiredSession);
          break;

        default:
          logger.info("Unhandled event type: ", event?.type);

          res.json({ received: true });
      }
    } catch (error) {
      logger.error("error occured in stripe webhook", error);
      next(error);
    }
  },
};
