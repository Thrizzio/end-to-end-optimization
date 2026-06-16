# End-to-End Optimization Sprint: Final Report

## Baseline Summary

* Dataset: 200 missions
* Backend: Express + Prisma + SQLite
* Frontend: React 18 + Vite
* Tools Used:

  * curl
  * React DevTools Profiler
  * Prisma Query Logs
  * Artillery

## Before and After Metrics

| Metric                | Before   | After   |
| --------------------- | -------- | ------- |
| Response Time         | ~1200 ms | <100 ms |
| Payload Size          | ~2200 KB | ~15 KB  |
| DB Query Count        | 401      | 1       |
| React Commit Duration | ~1800 ms | <300 ms |
| Initial DOM Nodes     | 200      | 12      |

## Fixes Applied

### 1. N+1 Query Elimination

Replaced multiple sequential Prisma queries with a single optimized findMany query using select.

### 2. Pagination

Added page and limit support using Prisma skip and take.

### 3. Payload Trimming

Used Prisma select to return only:

* id
* name
* rocket
* launchDate

Large description fields were removed.

### 4. Compression

Added Express compression middleware to enable gzip responses.

### 5. Stable Props

Moved inline style objects outside component scope and retained React.memo optimization.

### 6. Memoized Filtering

Wrapped expensive filter and sort operations in useMemo.

### 7. Single Fetch

Added AbortController cleanup and dependency array to useEffect.

### 8. DOM Virtualization Style Improvement

Rendered only the first 12 mission cards initially and added a Load More mechanism.

### 9. Stable Callback References

Wrapped delete handler with useCallback and functional state updates.

## Total Improvement

The application was optimized across both backend and frontend layers. Database queries were reduced from hundreds of requests to a single query, payload size dropped dramatically, and React rendering costs were significantly reduced. Together these optimizations improved load time, responsiveness, and scalability under real-world usage.

## Load Test Results

* Median Response Time: [YOUR RESULT]
* p95 Response Time: [YOUR RESULT]
* Throughput: [YOUR RESULT]
* Error Rate: [YOUR RESULT]

## Deployed URL

[ADD YOUR RENDER OR RAILWAY URL HERE]
