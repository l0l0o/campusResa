import { defineRelations } from "drizzle-orm";
import { booking, room, user } from "../schema";

export const bookingRelations = defineRelations(
  { booking, user, room },
  (r) => ({
    booking: {
      user: r.one.user({
        from: r.booking.userId,
        to: r.user.id,
        optional: false,
      }),
      room: r.one.room({
        from: r.booking.roomId,
        to: r.room.id,
        optional: false,
      }),
    },
  }),
);
