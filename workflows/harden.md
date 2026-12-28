# harden: survive real data and failures

Test each and fix what breaks:

| Area | Cases |
|---|---|
| Volume | 0, 1, 1,000 rows; filter with no result; page beyond the last |
| Content | 100-character name; title with no spaces; missing optional value; large number |
| Network | slow (skeleton after 3 s), offline, timeout, 500; retry keeps the input |
| Form | paste with spaces; NIK with letters; double submit; back button; session expiry; unsaved changes |
| Upload | wrong type, too large, zero bytes, same file twice, failed midway |
| Permission | not logged in, wrong role, deleted record |

Client validation is for the user; the server must validate again. Say so if you only
changed the client. Report which cases were run and which were only reasoned about.
