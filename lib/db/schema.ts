import { pgTable, serial, text, timestamp, varchar } from "drizzle-orm/pg-core";

export const quotes = pgTable("quotes", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).notNull(),
  phone: varchar("phone", { length: 20 }).notNull(),
  address: text("address").notNull(),
  city: varchar("city", { length: 100 }).notNull(),
  serviceType: varchar("service_type", { length: 100 }).notNull(),
  projectDescription: text("project_description").notNull(),
  budget: varchar("budget", { length: 50 }),
  preferredContactMethod: varchar("preferred_contact_method", { length: 20 }).default("email"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Quote = typeof quotes.$inferSelect;
export type NewQuote = typeof quotes.$inferInsert;
