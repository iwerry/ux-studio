# Verification record

## Environment

Windows with local Google Chrome, Playwright Core and axe-core. Dependency versions are locked in package-lock.json. The browser is provided by the host.

## Reproduce

Run npm ci, then npm run check, npm test, npm run test:critical and npm run test:a11y from the repository root with Google Chrome installed.

The behavioral suite selects every command, exercises controls on both surfaces, verifies state changes or downloads, checks search and command deep links, changes language, reloads, checks viewport overflow and records browser errors. It covers English, Spanish and Portuguese at 1280 and 375 CSS pixels with reduced motion enabled.

The accessibility suite checks all 35 initial command views using axe WCAG A/AA tags. Manual inspection covers screenshots and the rendered English PDF. Automated tests support the audit and do not certify full WCAG conformance or usability with real participants.

## Artifacts

Tests write screenshots and machine-readable findings to the ignored test-results directory. The PDF generator is tools/build_manual.py and uses ReportLab, PyMuPDF and Pillow. It verifies that all commands appear in the exported PDF and renders a contact sheet for inspection.

## Limits

## Recorded results for 2.0.0

All 35 commands passed behavioral checks in three languages at both viewport sizes. All 35 initial English views returned zero axe violations for the configured rule tags. Critical scenarios passed for booking confirmation, keyboard validation, payment recovery, token JSON export, safe live text editing, audio context activation, WebGL depth testing and language continuity. Skill metadata and reference links passed validation. All 35 commands appear in the rendered English manual.

## Remaining verification

No real payment or booking integration is exercised. Browser coverage is Chrome in this release. Real-device touch, screen-reader sessions, cross-browser rendering and perceptual audio quality require additional verification. Research studies and independent agent output benchmarks remain future work.
