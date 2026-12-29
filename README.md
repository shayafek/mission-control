# Mission Control

All your Claude projects on one page.

When Claude works on more than one project, it is hard to see the big picture. Mission Control shows each project with its milestones, the next step, the progress and what waits for you. You read it. Claude keeps it up to date.

![Mission Control with four example projects](docs/home.png)

## What you can do

- **Start with what waits for you.** "For you" is at the top, with the longest wait first. Each line says what to do and opens the right session.
- **See what changed.** "Since your last visit" lists what finished, failed or started to wait.
- **See every project at once.** Each milestone is one row: the next step, how far it is, and if it waits for you.
- **Open a milestone.** You see its Claude sessions and pull requests, with a link to each one.
- **Find forgotten work.** The view "Quiet" lists work with no change for 7 days.
- **Filter.** Search, or show one project, or only milestones that are finished, in progress or waiting for you. Save a filter that you use often.
- **Install it as a desktop app.** The menu bar shows how many items wait for you, and a notification tells you about a new one. This part is new and not tested on many computers.
- **Keep work and personal apart.** Use one page for everything, or a separate page for each space.

## Install

You need a paid Claude plan with artifacts.

In Claude Code:

```
claude plugin marketplace add shayafek/mission-control
claude plugin install mission-control@mission-control
```

Then start a session in one of your projects and write:

> Set up Mission Control

Claude asks if you want one page or separate pages. It suggests the milestones, and you correct them. Then it makes your own private page and gives you the link.

## Examples

Write these in a Claude session:

1. `Set up Mission Control` makes your page, one time.
2. `Add this project to Mission Control` adds the project of this session, with its milestones.
3. `Update Mission Control` reads the sessions and pull requests again and corrects the page.
4. `Update Mission Control every morning` makes a daily update, if your Claude app can run scheduled tasks.
5. `Rename the milestone "Launch" on Mission Control` changes the page. You can also merge, move or remove milestones.

## How it stays up to date

- A session that is on the page writes its own row when it finishes a step or needs you.
- `Update Mission Control` corrects the rest, for example open pull requests and sessions that ended.
- The page shows when it was last updated. If an update fails or the data is old, the page says so at the top.

## Works with Deciderly

[Deciderly](https://github.com/shayafek/deciderly) shows one question at a time. Mission Control shows the big picture. If you use both, a row in Mission Control shows how many questions wait on Deciderly, with a link. You do not need Deciderly.

## Your data

- The page is an artifact in your own Claude account. It is private until you share it.
- This project has no server, and the author gets no data. It is one page and a few text files, so you can read all of it. It has no scripts that run by themselves.
- Updates use your own Claude usage.
- The page loads two fonts from Google Fonts. It connects to nothing else outside Claude.

More in [PRIVACY.md](PRIVACY.md).

## Limits

- This is an early version. The author started to use it in December 2026. The setup on a new account is not tested yet, so please tell us how it went.
- You cannot change a project on the page itself. Tell Claude what to change.
- Claude sees only the sessions and repositories that your app gives it access to.

## If something does not work

| Problem | What to do |
|---|---|
| The page is old | Write `Update Mission Control` |
| Claude does not find the page | Write `Set up Mission Control` again. Claude looks for your page before it makes a new one |
| Claude cannot publish the page file | Write `Copy the Mission Control page to the working folder and publish the copy` |
| A milestone is wrong | Tell Claude what is wrong, for example `Merge "Tests" into "Launch" on Mission Control` |
| You updated the plugin and the page looks the same | Write `Update my Mission Control page to the new version`. Your data stays |

## Demo

Download [demo/index.html](demo/index.html) and open it in a browser. It has invented projects. It saves and sends nothing.

## Help and feedback

Open an [issue](https://github.com/shayafek/mission-control/issues). Do not put private data in it.

## Not affiliated

Mission Control is a community project. It is not made or endorsed by Anthropic.

## License

MIT
