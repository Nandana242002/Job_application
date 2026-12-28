# Job application tracker

Add, search, filter and delete job applications, and update their status. Built with HTML, CSS and JavaScript. Records are saved in the browser with localStorage.

## Analytics events (dataLayer, for Google Tag Manager)

| Action | Event | Extra value |
|---|---|---|
| Add an application | application_added | none |
| Change a status | status_changed | application_status |
| Delete an application | application_deleted | none |
| Choose a status filter | filter_used | filter_value |
| Finish a search | search_used | none |

No company names, job titles or search text are sent.

## Test plan

Fill in the result after you run each test in Tag Manager Preview mode.

| Test | Expected | Result |
|---|---|---|
| Add an application | one application_added | |
| Change status to Interview | status_changed, Interview | |
| Delete an application | one application_deleted | |
| Filter by Offer, then All | two filter_used events | |
| Search, then leave the box | one search_used, no typed text | |
| Submit an empty form | no event | |
