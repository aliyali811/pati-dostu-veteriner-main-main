import { sqliteTable, text } from "drizzle-orm/sqlite-core";
export const requests = sqliteTable("requests", {
  id: text("id").primaryKey(),
  kind: text("kind").notNull(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  pet: text("pet"),
  species: text("species"),
  message: text("message").notNull(),
  date: text("date"),
  time: text("time"),
  createdAt: text("created_at").notNull(),
});
