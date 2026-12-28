# Job application tracker

Add, search, filter and delete job applications, and update their status. Built with HTML, CSS and JavaScript. Records are saved in the browser with localStorage.

Live demo: https://nandana242002.github.io/Job_application/job-application-dashboard.html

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

Tested in Tag Manager Preview mode on 28 December 2026.

| Test | Expected | Result |
|---|---|---|
| Add an application | one application_added | Pass |
| Change status to Interview | status_changed, Interview | Pass (event seen) |
| Delete an application | one application_deleted | Pass |
| Filter by Offer, then All | two filter_used events | Pass |
| Search, then leave the box | one search_used, no typed text | Pass, no typed text sent |
| Submit an empty form | no event | Pass |
