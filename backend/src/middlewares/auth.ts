import { NextFunction, Request, Response } from "express";
import { CustomError } from "../utils/error";
import { User } from "@prisma/client";
import prisma from "../config/prisma";
import { auth0Middleware } from "../config/auth0";
import logger from "../config/logger";

// Auth0 authentication middleware - validates JWT token
export const authenticate = auth0Middleware;

// Custom middleware to sync user with database after Auth0 authentication
export async function syncUser(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    // Debug: Check if token is being received
    const authHeader = req.headers.authorization?.split(" ")[1];
    console.log("Authorization header:", authHeader);

    const userInfo = await fetch(
      "https://dev-68uoz3f5kpnl14i3.us.auth0.com/userinfo",
      {
        headers: { Authorization: `Bearer ${authHeader}` },
      }
    );

    const userInfoData: any = await userInfo.json();
    console.log("userInfoData", userInfoData);

    if (!userInfoData || !userInfoData.sub) {
      throw new CustomError("Invalid Auth0 user data");
    }

    // Extract user info from Auth0 token
    const auth0Id = userInfoData.sub;
    const email =
      userInfoData.email || userInfoData[`${process.env.AUTH0_AUDIENCE}/email`];
    const name =
      userInfoData.name || userInfoData[`${process.env.AUTH0_AUDIENCE}/name`];

    if (!email) {
      throw new CustomError("Email not found in Auth0 token");
    }

    // Check if user exists in database, if not create them
    let user: User | null = await prisma.user.findFirst({
      where: {
        auth0Id: auth0Id,
      },
    });

    if (!user) {
      // Create new user if they don't exist
      user = await prisma.user.create({
        data: {
          auth0Id: auth0Id,
          email: email,
          name: name || "User",
          password: null, // No password needed for Auth0 users
        },
      });
    } else {
      // Update user info if needed
      user = await prisma.user.update({
        where: { id: user.id },
        data: {
          email: email,
          name: name || user.name,
        },
      });
    }

    // Attach database user to request (overwrites Auth0 user data)
    req.user = user;
    next();
  } catch (e) {
    next(e);
  }
}

// Combined middleware for Auth0 authentication + user sync
export const authenticateAndSync = [authenticate, syncUser];
