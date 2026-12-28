# Bin Zaman Group Admin Panel — cPanel Deployment Guide

## 1. MySQL Setup (cPanel → MySQL Databases)
1. Create database (e.g. `binzaman_admin`) and user with full privileges.
2. Import `admin-api/database/schema.sql`, then `admin-api/database/seed.sql` via phpMyAdmin.
3. Update the default `admin@binzamangroup.com` password hash immediately after first login.

## 2. PHP 8.1+ API (`admin.binzamangroup.com/api`)
1. Point subdomain `admin.binzamangroup.com` document root to a dedicated folder (e.g. `/home/<user>/admin.binzamangroup.com/`).
2. Copy `admin/dist/*` into `/home/<user>/admin.binzamangroup.com/`.
3. Copy `admin-api/` outside `public_html` (e.g. `/home/<user>/binzaman-admin-api/`), and symlink or copy `admin-api/public/` to `/home/<user>/admin.binzamangroup.com/api/`.
4. Copy `admin-api/.env.example` to `admin-api/.env` and set `DB_*`, `VAULT_PATH=/home/<user>/binzaman_vault`, and `COOKIE_SECURE=true`.
5. Create `/home/<user>/binzaman_vault` with `0750` permissions (never inside `public_html`).
