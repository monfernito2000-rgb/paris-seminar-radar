# Paris seminar radar

Upcoming mathematics seminars in greater Paris on geometry, moduli spaces and dynamics,
collected by hand by Claude whenever Adrian asks for a refresh in the Claude project.

- `data/seminars.json`: the data. One entry per talk (date, Paris-time start/end, area, title,
  speaker, series, place, room, abstract, source URL), plus the list of sources checked.
- `app/template.html`: the phone app (calendar colour coded by area, and a chronological list).
- `app/build.py`: inlines the data into the template. `python3 -I app/build.py .` writes `app/index.html`,
  which is published as a private Claude artifact.

## Refresh routine

1. Re-check every source in `data/seminars.json` → `sources`, for the next 8 weeks.
2. Drop past talks, add new ones, fill in titles that were "to be announced".
3. Bump `updated` and `window`, rebuild, republish the artifact, commit here.

Areas: `geometry` (blue), `moduli` (red), `dynamics` (orange). `area` is the colour, `tags` can hold several.
