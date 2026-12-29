# Data format of the page

The page has a database with four collections that you write: `projects`, `threads`, `feeds` and `meta`. The page itself writes `user/me` (last visit and saved filters). Do not change that document. All times are ISO 8601 in UTC, from the clock. All links start with `https://`. Leave a text field empty if you have nothing to say.

## A project: projects/<id>

`<id>` is a short word, for example `shop`.

- name: the name that the user uses
- order: a number. The lowest is first
- url: the project in Claude, or its repository
- source: `threads`. Write `prs` if you can see only its pull requests: the page then says so
- milestones: a list of {id, name, next, done, total, unit}, in the order of the user

For a milestone:

- next: the next step in ten words or fewer. Start with the verb. If it waits for the user, say what the user must do
- done, total, unit: only for something that you can count, for example 6, 9, "steps finished". Do not invent a percentage. Without them, the page counts the finished sessions
- proof: the https address of the result, for example the live page or the merged pull request. Leave it out if there is no result to open
- unit can explain the count after a colon: "steps: design, build, test"

## A session: threads/<id>

`<id>` is the id of the session. If it has none, use the project id and a short word.

- project, milestone: the ids from above
- title: the title of the session
- url: its claude.ai address. Leave it empty for a session that has none
- state: `you` (it cannot continue without the user), `bad` (it failed and cannot continue), `ok` (Claude works, or it waits for something else) or `done`
- since: the time when the state became `you` or `bad`. Do not change it while the state is the same. Empty for other states. The page shows how long it waits. Without it, the page shows how long there was no change
- lastAt: the time of the last real change
- outcome: what is true now, in one sentence. Not what you did
- needs: only for the states `you` and `bad`. The one thing that the user must do. Start with the verb. This text is the first thing that the user reads on the page
- proof: the https address of the result, or empty
- questions: the number of open questions on Deciderly, or 0
- later: the number of questions there that the user set for later, or 0
- deciderly: the address of these questions, or empty

## Pull requests: feeds/prs-<project id>

{items: [{project, milestone, repo ("owner/name"), number, title, url, draft, lastAt}]}. Only open pull requests. Write the full list each time.

## Old sessions outside projects: feeds/sessions

{items: [{title, url, state, lastAt, outcome}]}. Optional. The view "Quiet" shows those with no change for 7 days.

## State of the update: meta/<project id>

{at, ok, error, refresh}. refresh is `daily` if a scheduled task does the update, and `manual` if not. The page shows this time beside the name of the project, and the newest time at the top. It shows an alert if `ok` is false. It also shows one if a daily update is older than 26 hours, or a manual update is older than 3 days.
