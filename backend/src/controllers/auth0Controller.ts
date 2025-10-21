import { NextFunction, Request, Response } from "express";
import logger from "../config/logger";
import { CustomError } from "../utils/error";
import prisma from "../config/prisma";
import { User } from "@prisma/client";

export default {
  // Get current user profile (requires Auth0 authentication)
  getProfile: async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const user = req.user as User;
      
      if (!user) {
        throw new CustomError("User not authenticated");
      }

      // Return user profile without sensitive data
      const userProfile = {
        id: user.id,
        name: user.name,
        email: user.email,
        auth0Id: user.auth0Id,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      };

      res.status(200).json({
        message: "Profile retrieved successfully",
        user: userProfile,
      });
    } catch (error) {
      logger.error("Error occurred while getting profile", error);
      next(error);
    }
  },

  // Update user profile (requires Auth0 authentication)
  updateProfile: async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const user = req.user as User;
      const { name } = req.body;

      if (!user) {
        throw new CustomError("User not authenticated");
      }

      if (!name) {
        throw new CustomError("Name is required");
      }

      const updatedUser = await prisma.user.update({
        where: { id: user.id },
        data: { name },
      });

      // Return updated user profile without sensitive data
      const userProfile = {
        id: updatedUser.id,
        name: updatedUser.name,
        email: updatedUser.email,
        auth0Id: updatedUser.auth0Id,
        createdAt: updatedUser.createdAt,
        updatedAt: updatedUser.updatedAt,
      };

      res.status(200).json({
        message: "Profile updated successfully",
        user: userProfile,
      });
    } catch (error) {
      logger.error("Error occurred while updating profile", error);
      next(error);
    }
  },

  // Delete user account (requires Auth0 authentication)
  deleteAccount: async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const user = req.user as User;

      if (!user) {
        throw new CustomError("User not authenticated");
      }

      // Delete user and related data (cascading delete should handle related records)
      await prisma.user.delete({
        where: { id: user.id },
      });

      res.status(200).json({
        message: "Account deleted successfully",
      });
    } catch (error) {
      logger.error("Error occurred while deleting account", error);
      next(error);
    }
  },
};
