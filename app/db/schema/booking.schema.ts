import { pgTable, serial, timestamp } from "drizzle-orm/pg-core";
import { user } from "./user.schema";
import { room } from "./room.schema";
import { timestamps } from "./common/timestamps.schema";

export const booking = pgTable("booking", {
  id: serial("id").primaryKey(),
  userId: serial("user_id")
    .notNull()
    .references(() => user.id),
  roomId: serial("room_id")
    .notNull()
    .references(() => room.id),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date").notNull(),
  ...timestamps,
});
