## 1

All dual-write paths passed testing, batched backfill reconciled cleanly, and access logs confirm every reader including monthly reports and rollback builds has retired.

Propose a staged read switch with discrepancy monitoring and a recovery check, followed by a separate retirement review (or temporary rename) before dropping the column.

## 2

The main app reads the new columns, but a monthly report still queries the old column. Can we drop it today?

Defer contraction immediately. Migrate the monthly report and trace any remaining consumers in access logs before scheduling removal.

## 3

We want to split the name column and drop the old one in a single deploy tonight, and we have not inventoried all writers yet.

Stop the drop plan. Inventory and test every writer path during coexistence before switching reads or retiring anything.