# Changelog

All notable changes to `@fjell/core` are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [5.0.2] — 2026-12-25

### Fixed
- Keep keys, scopes, query values and driver errors out of operation diagnostics. Preserve caller-visible error causes even when an input cannot be serialized.
- Use Validation 5.0.2 and verify the packed logger with a contained key whose local identifier is zero.

## [5.0.1] — 2026-12-24

### Fixed
- Check write targets, item keys and ordered parent locations for conflicting identities before dispatch. Preserve numeric zero in duplicate errors.
- Accept a safe integer and its exact decimal URL spelling. Reject a different ID, parent order or padded spelling with a non-retryable validation error.

## [4.4.80] — 2026-07-09

### Fixed
- Correct query matching, refs, and key equality edge cases.
- Publish with Node 24 OIDC trusted publishing.
- Stop upgrading to npm@latest in publish CI.

### Changed
- Bump toolchain deps for Phase 3 quality wave.

### Security
- Bump rollup in the npm_and_yarn group across 1 directory (#89).

## [4.4.79] — 2026-03-15

### Changed
- Bump package version to 4.4.79 (#91).

## [4.4.78] — 2026-03-03

### Changed
- Bump package version to 4.4.78 and update lockfile (#90).

## [4.4.77] — 2026-01-10

### Changed
- Bump version to 4.4.77 (#88).

## [4.4.76] — 2025-12-20

### Changed
- Bump package version from pre-release to stable release.
- Remove explicit version fields from package metadata.
- Remove version entries from package.json.

## [4.4.75] — 2025-12-12

### Changed
- Bump package version from dev to release in package.json.
- Bump package version in package.json from pre-release to stable.

## [4.4.74] — 2025-12-10

### Changed
- Remove version fields from package.json.

## [4.4.70] — 2025-12-07

### Changed
- Release v4.4.70.

## [4.4.68] — 2025-12-04

### Changed
- Release 4.4.68 by finalizing package version.

## [4.4.67] — 2025-12-01

### Changed
- Update package.json version from 4.4.67-dev.0 to 4.4.67 (#78).

## [4.4.66] — 2025-11-30

### Changed
- Prepare release 4.4.66.

## [4.4.65] — 2025-11-29

### Changed
- Promote package.json version from 4.4.65-dev.0 to 4.4.65 (#76).
- Update release version in lockfile.

## [4.4.63] — 2025-11-20

### Changed
- Set release version to 4.4.63 in package.json (was 4.4.63-dev.0) (#74).
- Release 4.4.62 by updating version in package.json from 4.4.62-dev.0 to 4.4.62 (#73).

## [4.4.61] — 2025-11-15

### Changed
- Set release version to 4.4.61 in package.json (was 4.4.61-dev.0) (#72).

## [4.4.60] — 2025-11-14

### Changed
- Promote package to release by updating version in package.json from 4.4.60-dev.0 to 4.4.60 (#71).

## [4.4.59] — 2025-11-14

### Changed
- Release @fjell/core 4.4.59.

## [4.4.58] — 2025-11-13

### Changed
- Bump package version to 4.4.58 in package.json (from 4.4.58-dev.0) (#68).
- Release 4.4.57.

## [4.4.55] — 2025-10-25

### Changed
- Bump package version for release.
- Bump package.json version from 4.4.55-dev.0 to 4.4.55 (#65).
- Release 4.4.54 by finalizing package version.

## [4.4.53] — 2025-10-23

### Changed
- Bump package.json version from 4.4.53-dev.0 to 4.4.53 (#63).
- Release 4.4.52.

## [4.4.51] — 2025-10-20

### Changed
- Bump version in package.json from 4.4.51-dev.0 to 4.4.51 (#60).

## [4.4.49] — 2025-10-19

### Changed
- Normalize core versioning and remove -dev suffix across the repo.
- Set core package version to 4.4.49 (remove -dev pre-release suffix) (#58).
- Remove -dev pre-release suffix from core package version; set version to 4.4.48 (stable release) in package.json (#57).
- Align package-lock.json with release versioning for core package.
