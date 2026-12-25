CREATE TABLE `applications` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`job_id` text NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`note` text NOT NULL,
	`status` text DEFAULT 'Applied' NOT NULL,
	`created` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `application_unique` ON `applications` (`user_id`,`job_id`);--> statement-breakpoint
CREATE TABLE `jobs` (
	`id` text PRIMARY KEY NOT NULL,
	`owner` text NOT NULL,
	`title` text NOT NULL,
	`company` text NOT NULL,
	`location` text NOT NULL,
	`type` text NOT NULL,
	`workplace` text NOT NULL,
	`category` text NOT NULL,
	`salary` text NOT NULL,
	`description` text NOT NULL,
	`skills` text NOT NULL,
	`created` integer NOT NULL,
	`status` text DEFAULT 'Open' NOT NULL
);
--> statement-breakpoint
CREATE TABLE `profiles` (
	`user_id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`headline` text DEFAULT '' NOT NULL,
	`location` text DEFAULT '' NOT NULL,
	`skills` text DEFAULT '' NOT NULL,
	`company` text DEFAULT '' NOT NULL,
	`bio` text DEFAULT '' NOT NULL,
	`resume_name` text DEFAULT '' NOT NULL
);
--> statement-breakpoint
CREATE TABLE `saved` (
	`user_id` text NOT NULL,
	`job_id` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `saved_unique` ON `saved` (`user_id`,`job_id`);