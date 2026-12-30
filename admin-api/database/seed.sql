-- Seed RBAC Roles, Initial Admin Account, and Flagship Project (Al Qamar Palace)

INSERT INTO `roles` (`slug`, `name`, `permissions_json`) VALUES
('super_admin', 'Super Admin / Director', '["*"]'),
('accounts_finance', 'Accounts & Finance', '["clients.read","payments.read","payments.write","installments.write","reports.read","reports.export"]'),
('legal_docs', 'Legal & Documentation', '["clients.read","legal.read","legal.write","documents.read","documents.write","units.read"]'),
('sales_manager', 'Sales Manager', '["clients.read","clients.write","activities.write","units.read","units.book","reports.read"]'),
('sales_executive', 'Sales Executive', '["clients.read_assigned","clients.write","activities.write","units.read"]'),
('auditor', 'Auditor (Read-Only)', '["clients.read","payments.read","reports.read","audit.read"]')
ON DUPLICATE KEY UPDATE `name` = VALUES(`name`), `permissions_json` = VALUES(`permissions_json`);

-- Initial Admin User (Password: ChangeMeImmediately!2026 — replace hash before production)
INSERT INTO `users` (`role_id`, `full_name`, `email`, `phone`, `password_hash`, `is_active`)
SELECT id, 'Bin Zaman Super Admin', 'admin@binzamangroup.com', '+880 1954-220792',
       '$2y$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 1
FROM `roles` WHERE `slug` = 'super_admin'
ON DUPLICATE KEY UPDATE `full_name` = VALUES(`full_name`);

-- Flagship Project: Al Qamar Palace
INSERT INTO `projects` (
  `slug`, `name`, `location`, `landmark`, `description`, `plot_area`, `facing`,
  `building_plan`, `unit_size_sqft`, `road_access`, `product_label`, `total_shares`, `share_price_bdt`, `lifecycle_stage`
) VALUES (
  'al-qamar-palace',
  'Al Qamar Palace',
  'Zam Zam City, Dhaka',
  'Only 3km away from Bosila Bridge',
  '5.5 Katha North/South-facing residential plot in Zam Zam City, Dhaka with planned 10-storey building (3 flats/floor, 1,200 sq ft each), 25 ft & 30 ft roads, and electricity.',
  '5.5 Katha',
  'North / South Facing',
  '10-Storey · 3 Flats/Floor',
  1200,
  '25 ft & 30 ft Roads',
  'Land Shares',
  30,
  470000.00,
  'land_share_open'
) ON DUPLICATE KEY UPDATE `name` = VALUES(`name`), `description` = VALUES(`description`), `product_label` = VALUES(`product_label`);

-- Seed 30 Land Shares for Al Qamar Palace (26 sold, 4 available)
INSERT IGNORE INTO `project_units` (`project_id`, `unit_code`, `unit_type`, `price_bdt`, `status`)
SELECT p.id, CONCAT('AQP-S', LPAD(n.num, 2, '0')), 'land_share', 470000.00,
       IF(n.num <= 26, 'sold_saf_kabla', 'available')
FROM `projects` p
JOIN (
  SELECT 1 num UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 4 UNION ALL SELECT 5 UNION ALL
  SELECT 6 UNION ALL SELECT 7 UNION ALL SELECT 8 UNION ALL SELECT 9 UNION ALL SELECT 10 UNION ALL
  SELECT 11 UNION ALL SELECT 12 UNION ALL SELECT 13 UNION ALL SELECT 14 UNION ALL SELECT 15 UNION ALL
  SELECT 16 UNION ALL SELECT 17 UNION ALL SELECT 18 UNION ALL SELECT 19 UNION ALL SELECT 20 UNION ALL
  SELECT 21 UNION ALL SELECT 22 UNION ALL SELECT 23 UNION ALL SELECT 24 UNION ALL SELECT 25 UNION ALL
  SELECT 26 UNION ALL SELECT 27 UNION ALL SELECT 28 UNION ALL SELECT 29 UNION ALL SELECT 30
) n
WHERE p.slug = 'al-qamar-palace';

-- Legal Verification Checklist for Al Qamar Palace
INSERT IGNORE INTO `project_legal_checklist` (`project_id`, `doc_name`, `doc_code`, `status`, `notes`)
SELECT p.id, d.doc_name, d.doc_code, 'verified', 'Verified for Saf Kabla transfer'
FROM `projects` p
JOIN (
  SELECT 'CS, SA, RS, and BS / BRSA Khatian Chain' AS doc_name, 'KHATIAN_CHAIN' AS doc_code UNION ALL
  SELECT 'Mutation (Namjari) & DCR Receipt', 'MUTATION_DCR' UNION ALL
  SELECT 'Bia Deed (Linked Transfer Chain)', 'BIA_DEED' UNION ALL
  SELECT 'Mouza Map & Physical Demarcation', 'MOUZA_MAP' UNION ALL
  SELECT 'Khajna Receipt (Up-to-date Land Tax)', 'KHAJNA' UNION ALL
  SELECT 'Non-Encumbrance Certificate (NEC)', 'NEC'
) d
WHERE p.slug = 'al-qamar-palace';
