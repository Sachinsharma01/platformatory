import { User } from "../interfaces/user";
import jwt from "jsonwebtoken";
import { CustomError } from "./error";

export function signToken(user: User) {
  return jwt.sign({ id: user.id }, process.env.JWT_SECRET as string, {
    expiresIn: "1h",
  });
}

export function verifyToken(token: string) {
  const verified: any = jwt.verify(token, process.env.JWT_SECRET as string);

  if (verified instanceof Error) {
    throw new CustomError("Invalid token");
  }

  return verified as { id: number };
}
