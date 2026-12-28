import { timestamp } from "drizzle-orm/cockroach-core";
import { integer, pgTable, text, varchar} from "drizzle-orm/pg-core";


export const botsTable = pgTable("bots", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    vk_key: varchar({ length: 255 }).unique().notNull(),
    greetings_text: text("greetings_text"),
    company_name: varchar({ length: 120}).notNull(),
    avatar_key: text("avatar_key"),
    owner_vk_id: text("owner_vk_id"),
    created_at: timestamp("created_at").notNull().defaultNow(),
    updated_at: timestamp("updated_at").notNull().defaultNow()
})