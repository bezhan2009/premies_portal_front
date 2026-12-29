ACTIV DAILY UPDATE, 29 December 2026
Run on a PC inside the bank network. GitHub is not needed.
Extract the whole zip first. Keep all files together.

1. 1-check.cmd    Looks at both servers. Changes nothing.
2. 2-update.cmd   Test server first, then asks YES before production.
   On each server it saves the commits of all 14 projects and updates the containers.
   Test:       new pages, and "Monitoring PC" (Мониторинг ПЦ) in pages and backend.
   Production: new pages. The login stays as it is.

It asks for the server password itself, once per server. If something fails,
the previous version is started again.

UNDO (PowerShell in this folder)
  powershell -ExecutionPolicy Bypass -File .\update-activ-daily.ps1 -Rollback -Server production
  powershell -ExecutionPolicy Bypass -File .\update-activ-daily.ps1 -Rollback -Server test

SMS CODE AT LOGIN ON PRODUCTION (separate, choose a quiet time)
  Before this, sign in once on the test server and make sure the SMS really arrives.
  check:  powershell -ExecutionPolicy Bypass -File .\update-activ-daily.ps1 -ProductionOtp -CheckOnly
  on:     powershell -ExecutionPolicy Bypass -File .\update-activ-daily.ps1 -ProductionOtp
  off:    powershell -ExecutionPolicy Bypass -File .\update-activ-daily.ps1 -ProductionOtp -Rollback
  Everyone signed in is asked to sign in again with a code. Keep the window open for "off".

COMMITS
  On the servers: ~/daily_activ/releases/_git/commits/PROJECT.git
  To get a project from there:  git clone ~/daily_activ/releases/_git/commits/premies_portal.git
  Unfinished branches (security/..., feature/...) are saved there too, but not installed.
  This zip holds the full source history. Do not share it.
