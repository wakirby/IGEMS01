# IGEMS01 Table Coverage

Last updated: 2026-06-28

This document explains how database tables are surfaced in the web interface.

## Direct Lookup/Admin Tables

These tables are editable on `/admin/lookups` for IT Admin users. The UI supports create, update, and deactivate actions. Deactivate sets `is_active = 0` so existing references are preserved.

- `ticket_categories`
- `ticket_priorities`
- `user_roles`
- `departments`
- `job_titles`
- `locations`
- `equipment_catalog`
- `software_catalog`
- `consumables_catalog`
- `kb_categories`
- `kb_tags`
- `onboarding_task_types`
- `share_access_levels`
- `ad_security_groups`
- `ad_distribution_lists`
- `ad_dynamic_distribution_lists`
- `shared_folders`

The lookup API at `/api/lookups/[table]` also supports these tables plus `ticket_statuses`.

## Module-Managed Tables

These tables are managed through their feature modules rather than direct table editing:

- Employees: `employees`, `user_role_assignments`, `employee_job_history`
- Tickets: `tickets`, `ticket_comments`, `ticket_assignments`, `ticket_sequences`
- Knowledge Base: `kb_articles`, `kb_keywords`, `kb_article_tags`, `kb_article_sources`
- Onboarding: `onboarding_checklists`, `onboarding_tasks`, `employee_onboarding`, `employee_onboarding_tasks`
- Offboarding: `offboarding_checklists`, `offboarding_tasks`, `employee_offboarding`, `employee_offboarding_tasks`
- Assets: `assets`, `asset_assignments`
- Governance: `governance_profiles`, `governance_ad_groups`, `governance_dist_lists`, `governance_dyn_dist_lists`, `governance_equipment`, `governance_shared_folders`, `governance_software`
- SLA: `sla_policies`
- Company setup: `company_settings`

## Internal Or Read-Only Tables

These tables should not be directly edited through a generic table editor:

- `audit_logs`
- `notifications`
- `widget_notifications`
- `widget_notification_reads`
- `role_permissions`
- `consumables_inventory`
- `consumables_issued`

If these need UI access later, add purpose-built read-only reports or workflow screens instead of generic CRUD.
