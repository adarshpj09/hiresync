import { sqliteTable, text, integer, uniqueIndex } from "drizzle-orm/sqlite-core";
export const profiles = sqliteTable("profiles", {
  userId: text("user_id").primaryKey(), name:text("name").notNull(), email:text("email").notNull(), headline:text("headline").notNull().default(""), location:text("location").notNull().default(""), skills:text("skills").notNull().default(""), company:text("company").notNull().default(""), bio:text("bio").notNull().default(""), resumeName:text("resume_name").notNull().default("")
});
export const jobs = sqliteTable("jobs", {
  id:text("id").primaryKey(), owner:text("owner").notNull(), title:text("title").notNull(), company:text("company").notNull(), location:text("location").notNull(), type:text("type").notNull(), workplace:text("workplace").notNull(), category:text("category").notNull(), salary:text("salary").notNull(), description:text("description").notNull(), skills:text("skills").notNull(), created:integer("created").notNull(), status:text("status").notNull().default("Open")
});
export const saved = sqliteTable("saved", {userId:text("user_id").notNull(),jobId:text("job_id").notNull()},t=>[uniqueIndex("saved_unique").on(t.userId,t.jobId)]);
export const applications = sqliteTable("applications", {
 id:text("id").primaryKey(), userId:text("user_id").notNull(),jobId:text("job_id").notNull(), name:text("name").notNull(),email:text("email").notNull(),note:text("note").notNull(),status:text("status").notNull().default("Applied"),created:integer("created").notNull()
},t=>[uniqueIndex("application_unique").on(t.userId,t.jobId)]);
