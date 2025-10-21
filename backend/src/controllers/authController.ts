import { NextFunction, Request, Response } from "express";
import logger from "../config/logger";
import { CustomError } from "../utils/error";
import prisma from "../config/prisma";
import bcryptjs from "bcryptjs";
import { User } from "../interfaces/user";
import { signToken } from "../utils/jwt";

export default {
  signup: async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const { name, email, password } = req.body;
      const existingUserCount: number = await prisma.user.count({
        where: {
          email,
        },
      });

      if (existingUserCount) {
        throw new CustomError("User with same email already exists");
      }

      const hashedPassword: string = await bcryptjs.hash(password, 10);
      const user: User | null = await prisma.user.create({
        data: {
          name,
          email,
          password: hashedPassword,
        },
      });

      if (!user) {
        throw new CustomError("Failed to create user");
      }

      delete (user as any).password;

      res.status(201).json({
        message: "User created successfully",
        user,
      });
    } catch (error) {
      logger.error("error occurred while signing up", error);
      throw error;
    }
  },

  login: async (req: Request, res: Response): Promise<void> => {
    try {
      const { email, password } = req.body;
      const user: User | null = await prisma.user.findFirst({
        where: {
          email,
        },
      });
      if (!user) {
        throw new CustomError("User not found");
      }

      if (!user.password) {
        throw new CustomError("User account is not set up with password authentication. Please use Auth0 login.");
      }

      const isPasswordValid: boolean = await bcryptjs.compare(
        password,
        user.password
      );
      if (!isPasswordValid) {
        throw new CustomError("Invalid password");
      }
      const token = signToken(user);
      const responseData = {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
        token,
      };
      res.status(200).json(responseData);
    } catch (error) {
      logger.error("error occurred while logging in", error);
      throw error;
    }
  },
};
