import { PrismaClient } from "@prisma/client";

const options: any = {};
if (process.env.NODE_ENV !== "production") {
  options.log = ["query", "info", "warn", "error"];
}
const prisma = new PrismaClient(options);

export async function connectToDatabase(): Promise<void> {
  await prisma.$connect();
}

export default prisma;
