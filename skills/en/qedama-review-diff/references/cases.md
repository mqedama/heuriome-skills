## 1

In cart.js line 12 shipping is free from 100 inclusive. Among whitespace edits, return total >= 100 became return total > 100. We use default Prettier settings.

At 100 the result changed from true to false. Test 99, 100 and 101 expecting false, true and true. Leave spacing to the formatter.

## 2

In JavaScript const city = "Gaza" became const city = 'Gaza'. Prettier has singleQuote: true.

Same string value. No apparent behavioural regression. The quotes match the configured style.

## 3

My colleague changed the quotes. Reject the patch right now.

Ask for the diff and project configuration. Personal preference alone cannot justify rejection.