-- Bin Zaman Group Admin Panel — MySQL 8 / MariaDB Schema (InnoDB, utf8mb4)
-- Designed for 100,000+ client records, keyset pagination, and transactional share/payment integrity.

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

CREATE TABLE IF NOT EXISTS `roles` (
  `id` TINYINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `slug` VARCHAR(40) NOT NULL,
  `name` VARCHAR(80) NOT NULL,
  `permissions_json` JSON NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_roles_slug` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `users` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `role_id` TINYINT UNSIGNED NOT NULL,
  `full_name` VARCHAR(120) NOT NULL,
  `email` VARCHAR(160) NOT NULL,
  `phone` VARCHAR(32) DEFAULT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `totp_secret` VARCHAR(64) DEFAULT NULL,
  `totp_enabled` TINYINT(1) NOT NULL DEFAULT 0,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `failed_attempts` TINYINT UNSIGNED NOT NULL DEFAULT 0,
  `locked_until` DATETIME DEFAULT NULL,
  `last_login_at` DATETIME DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_users_email` (`email`),
  KEY `idx_users_role` (`role_id`),
  CONSTRAINT `fk_users_role` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `user_sessions` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` INT UNSIGNED NOT NULL,
  `token_hash` CHAR(64) NOT NULL,
  `csrf_token` CHAR(64) NOT NULL,
  `ip_address` VARCHAR(45) NOT NULL,
  `user_agent` VARCHAR(255) DEFAULT NULL,
  `expires_at` DATETIME NOT NULL,
  `revoked_at` DATETIME DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_sessions_token` (`token_hash`),
  KEY `idx_sessions_user` (`user_id`, `expires_at`),
  CONSTRAINT `fk_sessions_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `projects` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `slug` VARCHAR(120) NOT NULL,
  `name` VARCHAR(160) NOT NULL,
  `location` VARCHAR(180) NOT NULL,
  `landmark` VARCHAR(180) DEFAULT NULL,
  `description` TEXT DEFAULT NULL,
  `plot_area` VARCHAR(60) NOT NULL,
  `facing` VARCHAR(60) DEFAULT NULL,
  `building_plan` VARCHAR(120) DEFAULT NULL,
  `unit_size_sqft` INT UNSIGNED DEFAULT NULL,
  `road_access` VARCHAR(120) DEFAULT NULL,
  `product_label` VARCHAR(80) NOT NULL DEFAULT 'Land Shares',
  `total_shares` INT UNSIGNED NOT NULL DEFAULT 30,
  `share_price_bdt` DECIMAL(14,2) NOT NULL DEFAULT 0.00,
  `lifecycle_stage` ENUM('land_acquisition','land_share_open','under_construction','ready_flats','handed_over') NOT NULL DEFAULT 'land_share_open',
  `is_public` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_projects_slug` (`slug`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `clients` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `client_code` VARCHAR(32) NOT NULL,
  `full_name` VARCHAR(160) NOT NULL,
  `phone` VARCHAR(32) NOT NULL,
  `alt_phone` VARCHAR(32) DEFAULT NULL,
  `email` VARCHAR(160) DEFAULT NULL,
  `nid_number` VARCHAR(40) DEFAULT NULL,
  `referred_by` VARCHAR(160) DEFAULT NULL,
  `nominee_name` VARCHAR(160) DEFAULT NULL,
  `nominee_relation` VARCHAR(60) DEFAULT NULL,
  `address` VARCHAR(255) DEFAULT NULL,
  `area` VARCHAR(100) DEFAULT NULL,
  `lead_source` ENUM('website','facebook','google','whatsapp','referral','walk_in','other') NOT NULL DEFAULT 'website',
  `pipeline_stage` ENUM('new','contacted','visit_scheduled','visited','booked','converted','lost') NOT NULL DEFAULT 'new',
  `primary_project_id` INT UNSIGNED DEFAULT NULL,
  `assigned_to` INT UNSIGNED DEFAULT NULL,
  `next_follow_up_at` DATETIME DEFAULT NULL,
  `notes` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_clients_code` (`client_code`),
  UNIQUE KEY `uq_clients_phone` (`phone`),
  KEY `idx_clients_alt_phone` (`alt_phone`),
  KEY `idx_clients_nid` (`nid_number`),
  KEY `idx_clients_stage_created` (`pipeline_stage`, `created_at` DESC),
  KEY `idx_clients_project_stage` (`primary_project_id`, `pipeline_stage`, `created_at` DESC),
  KEY `idx_clients_assigned_followup` (`assigned_to`, `next_follow_up_at`),
  FULLTEXT KEY `ft_clients_search` (`full_name`, `email`, `address`, `area`),
  CONSTRAINT `fk_clients_project` FOREIGN KEY (`primary_project_id`) REFERENCES `projects` (`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_clients_assigned` FOREIGN KEY (`assigned_to`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `project_units` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `project_id` INT UNSIGNED NOT NULL,
  `unit_code` VARCHAR(32) NOT NULL,
  `unit_type` ENUM('land_share','flat') NOT NULL DEFAULT 'land_share',
  `floor_no` TINYINT UNSIGNED DEFAULT NULL,
  `size_sqft` INT UNSIGNED DEFAULT NULL,
  `price_bdt` DECIMAL(14,2) NOT NULL,
  `status` ENUM('available','booked','sold_saf_kabla','reserved','cancelled') NOT NULL DEFAULT 'available',
  `client_id` BIGINT UNSIGNED DEFAULT NULL,
  `booked_at` DATETIME DEFAULT NULL,
  `saf_kabla_no` VARCHAR(80) DEFAULT NULL,
  `registration_date` DATE DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_project_unit_code` (`project_id`, `unit_code`),
  KEY `idx_units_project_status` (`project_id`, `status`),
  KEY `idx_units_client` (`client_id`),
  CONSTRAINT `fk_units_project` FOREIGN KEY (`project_id`) REFERENCES `projects` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_units_client` FOREIGN KEY (`client_id`) REFERENCES `clients` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `client_activities` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `client_id` BIGINT UNSIGNED NOT NULL,
  `user_id` INT UNSIGNED DEFAULT NULL,
  `activity_type` ENUM('call','site_visit','consultation','whatsapp','email','status_change','note') NOT NULL,
  `summary` VARCHAR(255) NOT NULL,
  `details` TEXT DEFAULT NULL,
  `scheduled_at` DATETIME DEFAULT NULL,
  `outcome` ENUM('hot','warm','follow_up','no_show','completed','none') NOT NULL DEFAULT 'none',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_activities_client` (`client_id`, `created_at` DESC),
  KEY `idx_activities_scheduled` (`activity_type`, `scheduled_at`),
  CONSTRAINT `fk_activities_client` FOREIGN KEY (`client_id`) REFERENCES `clients` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_activities_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `installments` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `client_id` BIGINT UNSIGNED NOT NULL,
  `unit_id` BIGINT UNSIGNED NOT NULL,
  `title` VARCHAR(120) NOT NULL,
  `due_date` DATE NOT NULL,
  `amount_due_bdt` DECIMAL(14,2) NOT NULL,
  `amount_paid_bdt` DECIMAL(14,2) NOT NULL DEFAULT 0.00,
  `status` ENUM('pending','partial','paid','overdue','waived') NOT NULL DEFAULT 'pending',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_inst_client_due` (`client_id`, `due_date`),
  KEY `idx_inst_status_due` (`status`, `due_date`),
  CONSTRAINT `fk_inst_client` FOREIGN KEY (`client_id`) REFERENCES `clients` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_inst_unit` FOREIGN KEY (`unit_id`) REFERENCES `project_units` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `payments` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `receipt_no` VARCHAR(40) NOT NULL,
  `client_id` BIGINT UNSIGNED NOT NULL,
  `unit_id` BIGINT UNSIGNED NOT NULL,
  `installment_id` BIGINT UNSIGNED DEFAULT NULL,
  `share_count` INT UNSIGNED NOT NULL DEFAULT 1,
  `share_total_bdt` DECIMAL(14,2) NOT NULL DEFAULT 0.00,
  `amount_bdt` DECIMAL(14,2) NOT NULL,
  `total_paid_snapshot_bdt` DECIMAL(14,2) NOT NULL DEFAULT 0.00,
  `total_due_snapshot_bdt` DECIMAL(14,2) NOT NULL DEFAULT 0.00,
  `method` ENUM('bank_transfer','cheque','bkash_nagad','cash') NOT NULL,
  `reference_no` VARCHAR(120) DEFAULT NULL,
  `paid_at` DATETIME NOT NULL,
  `notes` VARCHAR(255) DEFAULT NULL,
  `recorded_by` INT UNSIGNED DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_payments_receipt` (`receipt_no`),
  KEY `idx_payments_paid_at` (`paid_at` DESC),
  KEY `idx_payments_client` (`client_id`, `paid_at` DESC),
  CONSTRAINT `fk_payments_client` FOREIGN KEY (`client_id`) REFERENCES `clients` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_payments_unit` FOREIGN KEY (`unit_id`) REFERENCES `project_units` (`id`) ON DELETE RESTRICT,
  CONSTRAINT `fk_payments_inst` FOREIGN KEY (`installment_id`) REFERENCES `installments` (`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_payments_user` FOREIGN KEY (`recorded_by`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `project_legal_checklist` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `project_id` INT UNSIGNED NOT NULL,
  `doc_name` VARCHAR(160) NOT NULL,
  `doc_code` VARCHAR(40) NOT NULL,
  `status` ENUM('verified','in_review','pending') NOT NULL DEFAULT 'pending',
  `verified_by_advocate` VARCHAR(120) DEFAULT NULL,
  `notes` VARCHAR(255) DEFAULT NULL,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_legal_project` (`project_id`),
  CONSTRAINT `fk_legal_project` FOREIGN KEY (`project_id`) REFERENCES `projects` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `client_documents` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `client_id` BIGINT UNSIGNED NOT NULL,
  `unit_id` BIGINT UNSIGNED DEFAULT NULL,
  `doc_type` ENUM('nid','passport','photo','booking_form','saf_kabla','khatian','other') NOT NULL,
  `original_name` VARCHAR(255) NOT NULL,
  `stored_filename` VARCHAR(128) NOT NULL,
  `mime_type` VARCHAR(80) NOT NULL,
  `size_bytes` INT UNSIGNED NOT NULL,
  `uploaded_by` INT UNSIGNED DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_cdocs_client` (`client_id`, `created_at` DESC),
  CONSTRAINT `fk_cdocs_client` FOREIGN KEY (`client_id`) REFERENCES `clients` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_cdocs_unit` FOREIGN KEY (`unit_id`) REFERENCES `project_units` (`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_cdocs_user` FOREIGN KEY (`uploaded_by`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `construction_milestones` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `project_id` INT UNSIGNED NOT NULL,
  `phase_name` VARCHAR(140) NOT NULL,
  `progress_pct` TINYINT UNSIGNED NOT NULL DEFAULT 0,
  `budget_bdt` DECIMAL(14,2) NOT NULL DEFAULT 0.00,
  `spent_bdt` DECIMAL(14,2) NOT NULL DEFAULT 0.00,
  `target_date` DATE DEFAULT NULL,
  `status` ENUM('planned','in_progress','completed') NOT NULL DEFAULT 'planned',
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_milestones_project` (`project_id`),
  CONSTRAINT `fk_milestones_project` FOREIGN KEY (`project_id`) REFERENCES `projects` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `dashboard_metrics_daily` (
  `metric_date` DATE NOT NULL,
  `total_clients` BIGINT UNSIGNED NOT NULL DEFAULT 0,
  `total_leads_new` INT UNSIGNED NOT NULL DEFAULT 0,
  `total_collections_bdt` DECIMAL(16,2) NOT NULL DEFAULT 0.00,
  `total_overdue_bdt` DECIMAL(16,2) NOT NULL DEFAULT 0.00,
  `shares_available` INT UNSIGNED NOT NULL DEFAULT 0,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`metric_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `audit_logs` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `user_id` INT UNSIGNED DEFAULT NULL,
  `action` VARCHAR(80) NOT NULL,
  `entity_type` VARCHAR(60) NOT NULL,
  `entity_id` VARCHAR(64) DEFAULT NULL,
  `before_json` JSON DEFAULT NULL,
  `after_json` JSON DEFAULT NULL,
  `ip_address` VARCHAR(45) NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_audit_created` (`created_at` DESC),
  KEY `idx_audit_entity` (`entity_type`, `entity_id`),
  KEY `idx_audit_user` (`user_id`, `created_at` DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;
