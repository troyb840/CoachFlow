import { sqliteTable, text, integer, primaryKey } from "drizzle-orm/sqlite-core";
import { relations } from "drizzle-orm";
import type { AdapterAccountType } from "@auth/core/adapters"

// --- Auth Tables (NextAuth) ---

export const users = sqliteTable("user", {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    name: text("name"),
    email: text("email").notNull().unique(),
    emailVerified: integer("emailVerified", { mode: "timestamp_ms" }),
    image: text("image"),
    hashedPassword: text("hashedPassword"),
    createdAt: integer("createdAt", { mode: "timestamp_ms" }).$defaultFn(() => new Date()),
    updatedAt: integer("updatedAt", { mode: "timestamp_ms" }).$defaultFn(() => new Date()),
});

export const accounts = sqliteTable("account", {
    userId: text("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
    type: text("type").$type<AdapterAccountType>().notNull(),
    provider: text("provider").notNull(),
    providerAccountId: text("providerAccountId").notNull(),
    refresh_token: text("refresh_token"),
    access_token: text("access_token"),
    expires_at: integer("expires_at"),
    token_type: text("token_type"),
    scope: text("scope"),
    id_token: text("id_token"),
    session_state: text("session_state"),
},
    (account) => ({
        compoundKey: primaryKey({ columns: [account.provider, account.providerAccountId] }),
    })
);

export const sessions = sqliteTable("session", {
    sessionToken: text("sessionToken").primaryKey(),
    userId: text("userId").notNull().references(() => users.id, { onDelete: "cascade" }),
    expires: integer("expires", { mode: "timestamp_ms" }).notNull(),
});

export const verificationTokens = sqliteTable("verificationToken", {
    identifier: text("identifier").notNull(),
    token: text("token").notNull(),
    expires: integer("expires", { mode: "timestamp_ms" }).notNull(),
},
    (vt) => ({
        compoundKey: primaryKey({ columns: [vt.identifier, vt.token] }),
    })
);

// --- Domain Tables ---

export const coachProfiles = sqliteTable("coachProfile", {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    userId: text("userId").notNull().unique().references(() => users.id, { onDelete: "cascade" }),
    slug: text("slug").notNull().unique(),
    bio: text("bio"),
    avatarUrl: text("avatarUrl"),
    timezone: text("timezone").default("UTC").notNull(),
    stripeAccountId: text("stripeAccountId"),
    phone: text("phone"),
    location: text("location"),
    createdAt: integer("createdAt", { mode: "timestamp_ms" }).$defaultFn(() => new Date()),
    updatedAt: integer("updatedAt", { mode: "timestamp_ms" }).$defaultFn(() => new Date()),
});

export const services = sqliteTable("service", {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    coachId: text("coachId").notNull().references(() => coachProfiles.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    description: text("description"),
    durationMinutes: integer("durationMinutes").notNull(),
    priceCents: integer("priceCents").notNull(),
    currency: text("currency").default("USD").notNull(),
    isActive: integer("isActive", { mode: "boolean" }).default(true).notNull(),
    locationType: text("locationType").default("ONLINE"), // ONLINE, IN_PERSON, HYBRID
    locationDetails: text("locationDetails"),
    createdAt: integer("createdAt", { mode: "timestamp_ms" }).$defaultFn(() => new Date()),
    updatedAt: integer("updatedAt", { mode: "timestamp_ms" }).$defaultFn(() => new Date()),
});

export const availabilityRules = sqliteTable("availabilityRule", {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    coachId: text("coachId").notNull().references(() => coachProfiles.id, { onDelete: "cascade" }),
    dayOfWeek: integer("dayOfWeek").notNull(), // 0=Sun, 6=Sat
    startTimeMinutes: integer("startTimeMinutes").notNull(),
    endTimeMinutes: integer("endTimeMinutes").notNull(),
    createdAt: integer("createdAt", { mode: "timestamp_ms" }).$defaultFn(() => new Date()),
    updatedAt: integer("updatedAt", { mode: "timestamp_ms" }).$defaultFn(() => new Date()),
});

export const clients = sqliteTable("client", {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    coachId: text("coachId").references(() => coachProfiles.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    email: text("email").notNull(),
    phone: text("phone"),
    location: text("location"),
    hashedPassword: text("hashedPassword"),
    createdAt: integer("createdAt", { mode: "timestamp_ms" }).$defaultFn(() => new Date()),
    updatedAt: integer("updatedAt", { mode: "timestamp_ms" }).$defaultFn(() => new Date()),
});

export const bookings = sqliteTable("booking", {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    coachId: text("coachId").notNull().references(() => coachProfiles.id, { onDelete: "cascade" }),
    serviceId: text("serviceId").notNull().references(() => services.id, { onDelete: "cascade" }),
    clientId: text("clientId").notNull().references(() => clients.id, { onDelete: "cascade" }),
    startTime: integer("startTime", { mode: "timestamp_ms" }).notNull(),
    endTime: integer("endTime", { mode: "timestamp_ms" }).notNull(),
    status: text("status").default("PENDING").notNull(), // PENDING, CONFIRMED, CANCELLED
    stripePaymentIntentId: text("stripePaymentIntentId"),
    createdAt: integer("createdAt", { mode: "timestamp_ms" }).$defaultFn(() => new Date()),
    updatedAt: integer("updatedAt", { mode: "timestamp_ms" }).$defaultFn(() => new Date()),
});

export const intakeResponses = sqliteTable("intakeResponse", {
    id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
    bookingId: text("bookingId").notNull().unique().references(() => bookings.id, { onDelete: "cascade" }),
    answers: text("answers").notNull(), // stored as JSON string
});

// --- Relations ---

export const usersRelations = relations(users, ({ one, many }) => ({
    accounts: many(accounts),
    sessions: many(sessions),
    coachProfile: one(coachProfiles, {
        fields: [users.id],
        references: [coachProfiles.userId],
    }),
}));

export const accountsRelations = relations(accounts, ({ one }) => ({
    user: one(users, {
        fields: [accounts.userId],
        references: [users.id],
    }),
}));

export const sessionsRelations = relations(sessions, ({ one }) => ({
    user: one(users, {
        fields: [sessions.userId],
        references: [users.id],
    }),
}));

export const coachProfilesRelations = relations(coachProfiles, ({ one, many }) => ({
    user: one(users, {
        fields: [coachProfiles.userId],
        references: [users.id],
    }),
    services: many(services),
    availability: many(availabilityRules),
    bookings: many(bookings),
    clients: many(clients),
}));

export const servicesRelations = relations(services, ({ one, many }) => ({
    coach: one(coachProfiles, {
        fields: [services.coachId],
        references: [coachProfiles.id],
    }),
    bookings: many(bookings),
}));

export const availabilityRulesRelations = relations(availabilityRules, ({ one }) => ({
    coach: one(coachProfiles, {
        fields: [availabilityRules.coachId],
        references: [coachProfiles.id],
    }),
}));

export const clientsRelations = relations(clients, ({ one, many }) => ({
    coach: one(coachProfiles, {
        fields: [clients.coachId],
        references: [coachProfiles.id],
    }),
    bookings: many(bookings),
}));

export const bookingsRelations = relations(bookings, ({ one }) => ({
    coach: one(coachProfiles, {
        fields: [bookings.coachId],
        references: [coachProfiles.id],
    }),
    service: one(services, {
        fields: [bookings.serviceId],
        references: [services.id],
    }),
    client: one(clients, {
        fields: [bookings.clientId],
        references: [clients.id],
    }),
    intakeResponse: one(intakeResponses, {
        fields: [bookings.id],
        references: [intakeResponses.bookingId],
    }),
}));

export const intakeResponsesRelations = relations(intakeResponses, ({ one }) => ({
    booking: one(bookings, {
        fields: [intakeResponses.bookingId],
        references: [bookings.id],
    }),
}));
