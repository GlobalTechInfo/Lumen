# Changelog

All notable changes to Lumen are documented here.

## [1.0.1] - 2026-12-05

### Removed
- Notification-listener based notification counting. Lumen no longer requests
  notification access, which caused Play Protect to refuse sideloaded installs.

### Changed
- Existing history is preserved through a database migration; only the removed
  notification counters are dropped, everything else stays on device.
- Watch sync and JSON exports no longer carry notification counts.

### Fixed
- The Declutter "Uninstall" button now opens the system app-info screen with
  the uninstall action (previously it used a non-public intent and did
  nothing).
- Exported report images: the "Top apps" section no longer overlaps the
  metrics above it, all top 5 apps are visible instead of being cut off, and
  the metric/app duration values are right-aligned so they are no longer
  clipped at the right edge.

## [1.0.0] - 2026-06-01

- Initial release.
