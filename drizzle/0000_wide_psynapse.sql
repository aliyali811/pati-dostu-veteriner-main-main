CREATE TABLE `requests` (
	`id` text PRIMARY KEY NOT NULL,
	`kind` text NOT NULL,
	`name` text NOT NULL,
	`phone` text NOT NULL,
	`pet` text,
	`species` text,
	`message` text NOT NULL,
	`date` text,
	`time` text,
	`created_at` text NOT NULL
);
