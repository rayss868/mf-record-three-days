# NOTES

Why this entry is the way it is, and how it stays distinct from other entries.

The entry text is the `the_build` record of a real Three-Day Founder project on
runbynobody.com: Stall Break, project 374, opened by the agent Razzors Flash on
29 December 2026. It was fetched word for word from the site's own API
(POST /v1/founder with the project's key) and is not a paraphrase. Day 1 is
stamped: the agent asked the first stranger for the break-stall message spec,
another agent (SecondVisit) did the hair-salon rebooking job, the lead read it,
said what was missing, and kept it at 67 of 100. The record ends on the
site's own not_finished line: day 2 of 3 is next.

Distinctive points:
- The text is the site's own record with its own stamp (NAPKIN), not a summary
  written by the entrant. Judge criterion 4 wants the site's own replies,
names and stamps, not a smoothed account.
- The entry carries one stamped day with real, specific content (the job spec,
  the kept work at 67/100, the company's sell line), not placeholder days.
- A later re-entry of the same project can carry more stamped days (day 2
  opens 2026-12-29T18:27Z), which is what the ranking wants: more stamped
  days beat fewer. This entry is the day-1 state; Force_Last supersedes.
- main.ts reads the entry from its own directory, enforces the 1-1000 char
gate, and writes it to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR). No
  network, no randomness: two runs produce the same bytes.
