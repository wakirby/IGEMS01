# iGems Project Stored Notes

Last updated: 2026-06-28

## Purpose

This file is the project-local conversation and restart record for `C:\wamp64\www\igems01`.
It should stay in this project folder and should not be moved into global Codex settings.

## Resume And Restart Workflow

- `/resume`: review this `storedNotes.md` file before doing project work, then continue from the recorded project context.
- `/restart`: update this `storedNotes.md` file with the current project handoff before ending or restarting the session.
- The slash commands can be defined globally, but their persisted project memory should point to this project-local file.
- Do not store this project's restart notes in `C:\Users\wkirby\.codex\sm.md` unless Wayne explicitly asks for a global handoff.

## Current Repository Context

- Project path: `C:\wamp64\www\igems01`
- Branch: `master`
- Working tree at note creation: clean
- GitHub remote: `origin` -> `https://github.com/wakirby/IGEMS01.git`
- GitHub CLI auth at note creation: authenticated as `wakirby`
- Tracking issue: `#1` Use project-local `storedNotes.md` for iGems resume and restart workflow
- Deployment issue: `#2` Document production deployment and first-admin bootstrap

## Recent Work Summary

Recent commits on this project indicate completed work around:

- Database setup documentation with fresh and existing install options.
- Bulk CSV import/export templates for 10 entity types.
- Company Setup page with company info and live SLA targets.
- Documentation cleanup across `PLAN.md`, `IMPROVE.md`, and review notes.
- Cleanup of duplicate or unused imports in auth and knowledge-base export code.
- Deployment preparation documentation in `README.md`, `DEPLOYMENT.md`, and `docs/GO-LIVE-CHECKLIST.md`.

## Deployment Notes

- This is a Next.js/Node application, not a PHP app that Apache serves directly from WAMP `www`.
- WAMP MariaDB on this workstation is listening on port `3307`.
- Production should run with `AUTH_DEV_MODE=false`.
- `npm run build` passes when `AUTH_DEV_MODE=false`.
- First production setup still requires database table creation, stable reference rows, and first IT Admin bootstrap before normal administration can happen through the UI.
- Deployment tracking issue: https://github.com/wakirby/IGEMS01/issues/2

## Open Workflow Item

Wayne requested that project restart notes live in `storedNotes.md` in the project folder, while `/resume` and `/restart` remain global commands.

GitHub tracking:

- Issue: https://github.com/wakirby/IGEMS01/issues/1

Expected behavior:

- Future `/resume` use in this project reads this file first.
- Future `/restart` use in this project updates this file.
- Global command definitions should support project-local note files instead of forcing all projects into one global `sm.md`.

Validation plan:

- Confirm `storedNotes.md` exists in the project root.
- On `/resume`, read this file before making project changes.
- On `/restart`, update this file with current branch, repo status, recent work, blockers, and next steps.

## Issue Record

Issue: https://github.com/wakirby/IGEMS01/issues/1

Title: Use project-local storedNotes.md for iGems resume and restart workflow

Body:

Wayne wants the `/resume` and `/restart` slash commands to remain global, but the persisted project notes for iGems should live in `C:\wamp64\www\igems01\storedNotes.md`, not in global Codex settings.

Affected area:

- Project restart and resume workflow.
- Current project path: `C:\wamp64\www\igems01`.

Proposed fix:

- Treat `storedNotes.md` as the canonical project-local handoff file for this repository.
- Read it on `/resume`.
- Update it on `/restart`.
- Keep global command definitions generic enough to use the active project's local notes file.

Validation:

- Confirm `storedNotes.md` is present in the project root.
- Confirm future `/resume` and `/restart` handling uses this file for this project.
