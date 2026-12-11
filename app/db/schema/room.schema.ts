import { pgTable, serial, text, varchar } from "drizzle-orm/pg-core";
import { user } from "./user.schema";
import { timestamps } from "./common/timestamps.schema";

export const room = pgTable("room", {
  id: serial("id").primaryKey(),
  proprietaireId: serial("proprietaire_id")
    .notNull()
    .references(() => user.id),
  name: varchar("name").notNull(),
  description: text("description"),
  ...timestamps,
});
