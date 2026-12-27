# Activ Daily on Next.js

## Source release, 27 December 2026

These sources are in Git from this release on. Changes since v12:

- `client/retry.js`, `client/deferred.jsx`: a lost module download is retried for about six seconds, and a page that failed downloads again when it is reopened.
- `pages/_document.jsx`: the login card is centred.
- `client/LoginCode.jsx`, `client/session.js`: phone and SMS code steps at login. `stage.mjs` puts these screens in the TEST build only, because the code is on trial there.

Checks: `python check-otp.py test WORK_DIRECTORY` covers the login steps, the other checks are listed below.

`deploy/bank-update-20261227` builds the single `update-activ-daily.ps1` that installs both packages from a computer in the bank network. It replaces only the frontend versions of 23 December, checks a private copy first and returns the previous version after a failure. Undo: `update-activ-daily.ps1 -Rollback -Server production`.

## On-demand reports and exports, v12, 23 December 2026 (Dushanbe)

The signed-in shell now defers workbook parsing, workbook generation, PDF generation and chart rendering until an action or a mounted chart needs them. TEST still uses two PDF viewer components. They load on demand. Production uses the native document preview and no longer initializes the unused JavaScript PDF viewer. The production card margin panel loads separately. Customer and premium extensions load with their own screens. Operator reports request the premium extension before the reporting extension. The global assistance script still starts with the signed-in production client.

The operator flows use the same workbook and report implementations as the pinned releases. Installations differ, so each variant has a separate module graph. The common services file still contains recovered code. Several self-contained feature bundles have their own embedded spreadsheets. Those bundles load separately. The original sources for those dependencies remain unavailable. Do not regenerate the current screens from an earlier bundle.

The navigation adapter now reconciles a committed Next.js path even when a previous navigation was cancelled. The regression test opens /settings?view=theme#palette without a session, checks a rejected login, then verifies that a successful login restores the full address. The groups redirect check verifies both the operator feedback URL and the matching Next history entry.

### Signed-in startup

Three cold Chrome contexts per site and release visited /settings with fixture credentials and local API responses. Each run used the live host's frontend resources. The timer ends when the header search becomes visible. The byte measurement covers completed same-origin resources at that instant. These medians exclude sign-in, backend latency, and the subsequent time to fetch an export engine on first use. Network and workstation load varied. The old production baseline is the QR/ATM release observed immediately before v12.

| Site | Before ms | After ms | Before bytes | After bytes | Payload reduction |
| --- | ---: | ---: | ---: | ---: | ---: |
| test | 11839 | 4012 | 1,945,428 | 1,264,890 | 35.0% |
| production | 14271 | 2261 | 3,491,210 | 1,936,960 | 44.5% |

The later production transfers were faster across the network. For example, the unchanged 68,935-byte framework file took a median 2,217 ms in the earlier sample and 131 ms in the later sample. Treat the time differences as observations under those conditions. The main compressed module itself decreased from 1,705,676 to 999,877 bytes on TEST and from 2,303,642 to 1,244,035 bytes in production.

With real operator credentials and only sign-in plus allowed reads forwarded via SSH, a single submit-to-header observation took 3,420 ms on TEST and 2,678 ms in production. The sign-in and allowed reads returned HTTP 200. No token conversion requests occurred. Search, Knowledge Base, history, the QR section, Groups and settings opened. The financial and outbound message flows were not submitted. Charts, PDF generation, Excel content and customer, premium, report and auto-push rendering were checked locally with synthetic data. The production archive was checked on the TEST loopback server before deployment.

The raw samples are in verification/shell-v12.csv. See verification/routes-v12.csv for navigation checks with fixture responses. These checks validate rendering and routing. They cannot establish the outcome of a banking transaction. No transactions, applications or notification requests were sent by these checks.

### Verification and rollback

Run python check-split.py TARGET WORK_DIRECTORY after packaging. This uses only local fixtures to verify the unloaded settings page, a chart, the audit log Excel download and PDF output. For production it also checks the customer, premium, auto-push and operator report elements. Run the login, route, release and reporting tests below. Use python benchmark-session.py TARGET for the same cold measurement.

Each server has a guarded frontend rollback in ~/daily_activ/releases/next-daily-split-v12. Run bash deploy-modules.sh rollback test on TEST or bash deploy-modules.sh rollback production on production only while v12 is still active. TEST restores the previous split v11 release. Production restores the previously active QR/ATM release.

| Target | Archive SHA-256 | Live index SHA-256 |
| --- | --- | --- |
| test | 93377cba658250eccf34608770a7f592038691b7e79ecd623856e350f8e7e541 | e0c6bc8f40d43dc473ef88e030f1fe0306397c8177342df1fe10e7cc72d1d92b |
| production | d43d51136bb4f1ee3cab3f9f191e6b5fbf5adbf95da6679687111e237e06b258 | 06cba888d1de7aad7c239db7d7a48bf915c082c84dd221fa25efb274dfed5487 |

## Login and navigation release v10, 22 December 2026

The Next.js export uses a standalone sign-in screen and a separate signed-in client. The form only sends the sign-in POST. Both services already return V2 credentials. The old login handler attempted to translate them again. The production service has an explicit error for a V2 token presented to that endpoint. Neither web bundle contains the conversion endpoint or the embedded React Router runtime. Packaging rejects both.

Next.js owns navigation. The shared navigation module resolves the nested layout declarations, parameters, search changes and return URLs used by the existing screens. Signing in no longer depends on the screen library. The application module starts downloading on input. Add-on scripts and styles are inserted when the signed-in client starts. Their original order and per-environment asset names are preserved. Some recovered feature code, including table, PDF and spreadsheet dependencies, remains in a large shared module. This release does not reconstruct every original source file.

The production source incorporates the newer qr-atm-users-20261222-v1 deployment. This includes QR date batching and cancellation, ATM paging and report export, the 03:00–08:00 Dushanbe schedule text, manual postal and OKATO codes, employee grouping and preferred active phone selection. The release changes the frontend only.

## Measurements

Each sample used a fresh Chrome context on the same workstation, blocking external resources and API traffic. Timing ends when the password input is visible. Initial JavaScript totals include completed same-origin scripts at that point. The before measurements use the releases live immediately before this deployment. The older 6.045-second median came from a different run and production version. Network and workstation load varied. Three samples do not predict every user's experience.

| Site | Build | Visible in ms | Median ms | Encoded JS bytes | Decoded JS bytes |
| --- | --- | --- | ---: | ---: | ---: |
| TEST | Before | 8665, 7419, 7706 | 7706 | 1853309 | 6793660 |
| TEST | After | 1167, 665, 889 | 889 | 131937 | 413824 |
| PRODUCTION | Before | 13074, 10301, 7882 | 10301 | 3307790 | 11472288 |
| PRODUCTION | After | 1019, 793, 657 | 793 | 134446 | 418895 |

[Raw samples](verification/login-benchmark.csv)

A separate real operator run on each site measured from immediate submission to the authenticated header. TEST took 9550 ms and production took 14891 ms. This includes application loading and SSH-forwarded authentication under browser interception with caching disabled. It is one observation per site. It does not measure backend latency in isolation. The login-page improvement does not eliminate the cold cost of loading authenticated screens.

### Cold authenticated screen

The separate benchmark-session.py script loads /settings with a synthetic session, real static files, API responses intercepted and no live sockets. Each trial uses a new Chrome context and stops when the header search field appears. The report records the largest JavaScript file's resource timing, including transfer and queuing. The three samples are independent of the real sign-in observation above.

| Target | Three trials in ms | Median ms | Largest encoded JS file in bytes | Median load time of that file in ms |
| --- | --- | ---: | ---: | ---: |
| test | 6240, 8311, 5711 | 6240 | 1705676 | 4021 |
| production | 12238, 8139, 7264 | 8139 | 2294595 | 5703 |

[Cold authenticated samples](verification/session-benchmark.csv)

The shared JavaScript file is the largest remaining delay. The static server already sets immutable cache headers for versioned files. These samples do not measure a warm browser cache. The next optimization is to move PDF, workbook and report-specific code behind the screens that use it, with document and export comparisons before deployment.

## Verification

| Check | TEST | Production |
| --- | ---: | ---: |
| Pre-rendered URLs including root | 94 | 118 |
| URLs checked directly against nginx | 96 | 120 |
| JavaScript files verified | 85 | 102 |
| Signed-out paths in Chrome | 100 | 124 |
| Signed-in fixture paths in Chrome | 99 | 123 |
| Uncaught errors in the final fixture sweep | 0 | 0 |
| Requests to the token converter at real sign-in | 0 | 0 |

[Route comparisons](verification/routes.csv) include redirects. All final destinations matched v8. Both groups checks were repeated with an explicit wait for the second redirect. The first fixed-time sample saw the intermediate feedback tab. A private server on TEST checked the production package against 386 files and six URLs. Local tests covered failed and successful login, password visibility, link query and hash restoration, the redirect loop, role-based registration, four role combinations across five mass-issuance paths, malformed cashback records, and eight synthetic card application states. No live application or transaction was used.

Chrome loaded the published pages and assets. The real operator check used sign-in and selected read calls via verified SSH. Roles, knowledge bases, merchants, groups and unread counts returned 200. Search, Back and Forward, settings, groups and the feedback form were exercised. The separate deployed search test used synthetic data to check wallpaper, snow layers and keyboard navigation. Other requests and WebSockets were intercepted. No notifications, SMS or business writes were tested. This is not comprehensive financial workflow validation.

## Build and recovery

The production archive daily-assist-pos-20261204-v2/source.tar.gz, separate later releases and the older TEST checkout did not yield a single matching original JSX tree. The locally retained private/recovered.tar.gz has SHA-256 432c0b503b291b7b19b6323d807b70736f6f7c60e9663aba7b9b5217f264f667. It also exists under ~/daily_activ/releases/next-daily-source-v2/ on production. Original route functions were extracted from hash-verified published JavaScript. The recovery.json files record their initial hashes. TEST-only corrections remove the login response log and point the QR merchant lookup at TEST.

Normal builds use the source modules directly. They do not require private archives, the old Vite entry files or the recovery scripts. For forensic reproduction only, restore-inputs.sh reads the pinned baseline releases using reviewed SSH aliases. Only run recovery in a disposable copy. The extraction tools reproduce the historical format and do not recreate the subsequent routing and source edits.

1. Run npm ci inside next-portal. Run npm run build:test or npm run build:production. Each command writes a target-specific generated entry and replaces out/. Build sequentially.
2. Run python package-export.py TARGET WORK_DIRECTORY with a fresh existing directory. It rejects wrong-environment IP references and packages hashed client files without source maps or private inputs.
3. For isolated testing supply the existing static assets referenced by the corresponding manifest under WORK_DIRECTORY/next-TARGET/assets/. Run python check-export.py TARGET WORK_DIRECTORY and python route-check.py TARGET WORK_DIRECTORY REPORT.json with Playwright and Chrome.
4. Run node --test reporting.test.mjs and python check-login.py TARGET WORK_DIRECTORY. Run python release-check.py WORK_DIRECTORY for the production permission and malformed-response fixtures. Run python browser-check.py TARGET for a signed-out live check and python check-deployed-search.py TARGET for live static assets with simulated data. The latter blocks API calls and WebSockets.
5. Run python check-test-login.py TARGET only for authorized real operator checks. It prompts for credentials and uses verified SSH for sign-in and a fixed list of reads. Business writes and sockets are blocked. Run python benchmark.py TARGET for the static login-page measurements.

## Rollback and evidence

Both hosts retain guarded scripts in ~/daily_activ/releases/next-daily-login-v10. The command bash deploy-modules.sh rollback test restores next-daily-routes-v8 on TEST. The command bash deploy-modules.sh rollback production restores qr-atm-users-20261222-v1 on production. Each script checks the deployed image first. Never roll back over a newer release.

| Target | Archive SHA-256 | Live index SHA-256 |
| --- | --- | --- |
| test | 3fb2e87e8a6cc8bc1cb210bcb60692c6c29af1ab93599a8d5ac875ad72de88ef | 73c6234dd220fa1206ea01deff75651bd31acdf332c72faec499d6b72ecb823f |
| production | b1c6772eced45430c81451ccb896b16f54a30ec8413462477aa2693088ff1c17 | d5eabcf3d4538c5851f8186fccc03ecd6f5de1b7dd25945b390825e760bb9ea4 |
