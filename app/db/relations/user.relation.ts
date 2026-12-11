import { defineRelations } from "drizzle-orm";
import { user, room, booking } from "../schema";

export const userRelations = defineRelations({ user, room, booking }, (r) => ({
  user: {
    rooms: r.many.room(),
    bookings: r.many.booking(),
  },
}));
