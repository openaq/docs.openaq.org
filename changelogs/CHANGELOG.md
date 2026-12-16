# Changelog

## [2026-12-11]

### Added
- Structured error responses for all HTTP errors: `status`, `error`, `message`, plus an `errors` list on 422s with 
  `parameter`, `code`, `message`, `received` and `examples` per item.

### Changed
- `bbox` regex pattern changed so trailing or leading characters outside of valid bbox pattern are rejected.

### Fixed

- `coordinates` with the wrong number of parts or non-numeric values now return a 422 instead of a 500.

## [2026-12-02]

### Added

 - `order_by` and `sort_order` query parameters added for `/parameters/{parameters_id}/latest` endpoint.
    provides options for `sensorsId` and `locationsId` for `order_by` and `asc` and `desc`
    options for `sort_order`. e.g `https://api.openaq.org/v3/parameters/2/latest?order_by=locationsId&sort_order=asc`

### Changed

 - `/parameters/{parameters_id}/latest` results are now ordered by `sensorsId` field in ascending
 - Resources that take a primary key in as a path query are now bounded to the int32 range (0-2147483647),
   previously if a user passed an int out of this range the API returned an HTTP 500 due to SQL error,
   now an HTTP 422 is thrown.
 - Query parameters for resources are now bounded to the int32 range (0-2147483647) preventing HTTP 500
   from upstream SQL error. Out of range values now return 422.
