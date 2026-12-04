# Dan Sa’a FX Journal · Review build

The journal stores trade entries and screenshots in the current browser. It does not sync between devices or import records from the Claude prototype. Use test trades until the handoff is approved.

## Install

Serve these files together over HTTPS (GitHub Pages is suitable). In Chrome on Android, open the journal and use Install app, or use the browser menu’s Install app / Add to Home screen when available. The browser may not show a native installation option in an embedded preview. This is an installable web app, not an APK. After its first successful load, its app screens work offline; a first-time report fetch needs internet.

## Prepare and publish a report

1. From COT & Calendar, open Prepare a report. Enter the report, positions, and comparison dates, the exact HTTPS source, the futures series for XAU, NQ, and DXY, and current and prior non-commercial futures-only long and short counts. Add your own notes.
2. Save a device-local draft if needed. Preview the calculations, then use Download report JSON. This creates cot-report.json and publishes nothing.
3. As an authorized repository collaborator, replace cot-report.json on a review branch and check it before merging through the agreed GitHub process. Never include personal trade logs or credentials. The null placeholder keeps the historical example visible until a reviewed replacement exists. The public schedule stays below the report; Friday is after 2:30 p.m. WAT.
