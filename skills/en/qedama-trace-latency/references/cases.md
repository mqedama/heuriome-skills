## 1

A gateway queues a job. Peak p95 rose from 90 to 620 ms. Fleet CPU averages 22%. One slow trace took 610 ms, with 490 ms spent fetching display preferences twice and 8 ms enqueueing.

Verify repeated reads across traces. Compare request-local reuse against baseline while checking correctness, errors and queue depth.

## 2

Every core reaches 99% at peak. Multiple traces show image compression dominates and there are no repeated queries.

Prioritise CPU saturation and test capacity at matched load. Do not force a database diagnosis.

## 3

Our app is slow. Will adding servers save us 60%?

Ask for load, latency and a slow trace. Promise no savings and defer the purchasing decision.