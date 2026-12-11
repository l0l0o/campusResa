import { pgTable, serial, text, varchar } from "drizzle-orm/pg-core";
import { timestamps } from "./common/timestamps.schema";

export const ROLE = {
  LOCATAIRE: "locataire",
  PROPRIETAIRE: "proprietaire",
};

export const user = pgTable("user", {
  id: serial("id").primaryKey(),
  role: text("role").notNull().default(ROLE.LOCATAIRE),
  name: varchar("name").notNull(),
  surname: varchar("surname").notNull(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  ...timestamps,
});
