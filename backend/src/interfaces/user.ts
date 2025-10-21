import { Cart } from "./cart";
import { Order } from "./order";

export interface User {
  id: number;
  name: string;
  email: string;
  password: string | null; // Made optional for Auth0 users
  auth0Id: string | null; // Auth0 user ID
  cart?: Cart[];
  orders?: Order[];
  createdAt: Date;
  updatedAt: Date;
}
