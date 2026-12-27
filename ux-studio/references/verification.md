# Critique and audit

Critique reconstructs user intent and identifies costly decisions. Audit records reproducible technical evidence. A screenshot supports visual observations; source supports static findings; behavior requires execution.

Prioritize blocked tasks and data loss, then significant friction, then polish. State initial conditions, action, observed result, expected behavior and severity. Reproduce failures after a fix.

Choose checks by risk. Exercise entry, success, failure, recovery, back navigation, refresh, repeated action and pending operations. Use test data for consequential external actions.

For web accessibility, check semantics, names, keyboard order, focus visibility and restoration, status announcements, contrast, zoom, reflow and alternatives to dragging. Apply current WCAG 2.2 AA criteria and document exceptions. Automated results need manual interpretation.

For performance, compare the same scenario and environment before and after. Record timing, long tasks, frame cost or memory according to the problem. Repeat mounting and navigation for resource leaks.

Use [demonstration verification](demos.md) for interactive catalogs. Deliver findings and actual checks, including anything blocked or unverified. Avoid claiming compliance from a single automated scan.
