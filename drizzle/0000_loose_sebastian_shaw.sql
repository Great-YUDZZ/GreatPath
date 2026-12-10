CREATE TABLE `badges_earned` (
	`user_id` varchar(36) NOT NULL,
	`badge_id` varchar(64) NOT NULL,
	`earned_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `badges_earned_user_id_badge_id_pk` PRIMARY KEY(`user_id`,`badge_id`)
);
--> statement-breakpoint
CREATE TABLE `certificates` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`user_id` varchar(36) NOT NULL,
	`path_id` varchar(32) NOT NULL,
	`issued_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `certificates_id` PRIMARY KEY(`id`),
	CONSTRAINT `certificates_user_path_uq` UNIQUE(`user_id`,`path_id`)
);
--> statement-breakpoint
CREATE TABLE `lesson_progress` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`user_id` varchar(36) NOT NULL,
	`path_id` varchar(32) NOT NULL,
	`lesson_id` varchar(64) NOT NULL,
	`status` varchar(16) NOT NULL DEFAULT 'in_progress',
	`attempts` int unsigned NOT NULL DEFAULT 0,
	`last_code` mediumtext,
	`completed_at` timestamp,
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `lesson_progress_id` PRIMARY KEY(`id`),
	CONSTRAINT `lesson_progress_user_lesson_uq` UNIQUE(`user_id`,`lesson_id`)
);
--> statement-breakpoint
CREATE TABLE `users` (
	`id` varchar(36) NOT NULL,
	`email` varchar(190) NOT NULL,
	`name` varchar(80) NOT NULL,
	`password_hash` varchar(255) NOT NULL,
	`xp` int unsigned NOT NULL DEFAULT 0,
	`streak_count` int unsigned NOT NULL DEFAULT 0,
	`longest_streak` int unsigned NOT NULL DEFAULT 0,
	`last_activity_date` date,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	`updated_at` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `users_id` PRIMARY KEY(`id`),
	CONSTRAINT `users_email_uq` UNIQUE(`email`)
);
--> statement-breakpoint
CREATE TABLE `xp_events` (
	`id` bigint unsigned AUTO_INCREMENT NOT NULL,
	`user_id` varchar(36) NOT NULL,
	`amount` int unsigned NOT NULL,
	`source` varchar(64) NOT NULL,
	`created_at` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `xp_events_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `badges_earned` ADD CONSTRAINT `badges_earned_user_id_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `certificates` ADD CONSTRAINT `certificates_user_id_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `lesson_progress` ADD CONSTRAINT `lesson_progress_user_id_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `xp_events` ADD CONSTRAINT `xp_events_user_id_users_id_fk` FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `lesson_progress_user_path_idx` ON `lesson_progress` (`user_id`,`path_id`);--> statement-breakpoint
CREATE INDEX `xp_events_user_created_idx` ON `xp_events` (`user_id`,`created_at`);