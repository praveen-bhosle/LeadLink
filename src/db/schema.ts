
import { relations, sql } from "drizzle-orm";

import { pgTable, text, timestamp, boolean , pgEnum , primaryKey ,serial } from "drizzle-orm/pg-core";

const timestamps = { 
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
}

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").default(false).notNull(),
  image: text("image"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
});

export const session = pgTable("session", {
  id: text("id").primaryKey(),
  expiresAt: timestamp("expires_at").notNull(),
  token: text("token").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
});

export const account = pgTable("account", {
  id: text("id").primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: text("user_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: timestamp("access_token_expires_at"),
  refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
  scope: text("scope"),
  password: text("password"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
});

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
});

export const leadStatusEnum = pgEnum('lead_status' , ['Pending','Contacted','Responsded','Converted'])
export const campaignStatusEnum     = pgEnum('campaign_status' , ['Draft','Active','Paused','Completed']) 

export const lead = pgTable("lead", { 
  id : serial("id").primaryKey(), 
  full_name : text("name").notNull() , 
  linkedin_url : text("linkedin_url").notNull() , 
  job_title : text("job_title") , 
  company : text("company") , 
  status : leadStatusEnum() , 
  ...timestamps
})

export const leadRelations = relations(lead, ({many}) => ( { 
  campaignToLead : many(campaignToLead) , 
}))

export const campaign = pgTable("campaign" , { 
  id : serial("id").primaryKey() , 
  name : text("name").notNull().unique() , 
  description : text("description") , 
  status : campaignStatusEnum() , 
  ...timestamps
})

export const campaignRelations = relations(campaign,({many}) => ({  
  campaignToLead : many(campaignToLead)
}))

export const campaignToLead = pgTable(
  'campaign_to_lead' , 
  { id : serial("id") ,
    campaignId : serial("campaign_id").notNull().references(()=>campaign.id) , 
    leadId : serial("lead_id").notNull().references(()=>lead.id)
  } , 
  (t) => [primaryKey({columns:[t.leadId ,t.campaignId]})]
)

export const campaignToLeadRelations = relations( campaignToLead , ({one}) => ({ 
  lead : one(lead,{ fields : [campaignToLead.leadId]  , references : [lead.id] }) , 
  campaign : one( campaign , { fields : [campaignToLead.campaignId] , references : [campaign.id] })
}))