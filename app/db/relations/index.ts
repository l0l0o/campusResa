// db/relations/index.ts
import { userRelations } from "./user.relation";
import { roomRelations } from "./room.relation";
import { bookingRelations } from "./booking.relation";

export const relations = {
  ...userRelations,
  ...roomRelations,
  ...bookingRelations,
};
