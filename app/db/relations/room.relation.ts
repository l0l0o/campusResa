import { defineRelationsPart } from "drizzle-orm";
import { booking, room, user } from "../schema";

export const roomRelations = defineRelationsPart(
  { booking, room, user },
  (r) => ({
    room: {
      proprietaire: r.one.user({
        from: r.room.proprietaireId,
        to: r.user.id,
        optional: false,
      }),
      bookings: r.many.booking(),
    },
  }),
);
