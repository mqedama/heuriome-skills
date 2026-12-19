## 1

Business targets are 30-minute RTO and 5-minute RPO. An isolated Pilot Light drill recovered in 18 minutes with under 1 minute of replication lag, passing data validation and return-path checks.

Record stage timings, lag and decision ownership, accept the posture and schedule the next isolated drill.

## 2

The drill restored service in 15 minutes (within RTO), but the replicated data was older than the agreed RPO limit.

Locate the replication lag bottleneck and compare tuning sync or moving to Warm Standby before signing off on the plan.

## 3

We take daily cross-region backups, but nobody has set a downtime limit and we have never tested a restore.

Ask service owners to define RTO and RPO first, then run an isolated recovery drill before treating the service as protected.