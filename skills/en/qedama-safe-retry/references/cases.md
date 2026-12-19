## 1

An invoice creation call timed out. Reconciliation with the provider confirmed no completed or pending attempt, and the exact inputs and original key remain valid within the guarantee window.

Propose a reviewable replay using the same key and inputs, claiming intent atomically and serving the cached response to any concurrent caller.

## 2

After reconciling a stalled attempt, the invoice amount changed and the team wants to retry with the same Idempotency-Key.

Block the replay. Never reuse an idempotency key for a different intent or amount; start a new key only after the first attempt’s state is settled.

## 3

The payment request timed out with no reply and we do not know whether the gateway processed it. Retry it now.

Do not retry. Ask for reconciliation against the executing authority using a pseudonymous reference before taking any next step.