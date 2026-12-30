# Path to USA

A research companion for international students exploring universities and funding in the United States. This project grew out of my own interest in studying abroad and the challenge of finding reliable financial aid information.

[Explore the site](https://flynntaggart26.github.io/path-to-usa-scholarships/) · [Read the guide](GU%C4%B0DE.md) · [Sources](SOURCES.md)

## Why I created this

I want to study abroad, and I created this resource to support other people with the same goal. I hope it gives them another starting point for exploring U.S. universities and funding opportunities.

I used DeepSeek to help research information for the project. AI-assisted research can contain mistakes or become outdated, so readers should check each opportunity, eligibility requirement and deadline with the relevant university or program.

## What is inside

- A searchable directory of 35 universities, with links to their websites.
- A shortlist saved in your browser. If browser storage is unavailable, the shortlist lasts for the current session.
- Official starting points for funding research, clearly marked by study level.
- A planning guide, application checklist and essay planning prompts.

## About the data

The directory preserves the institution names, locations, institution types and homepage links from the earlier dataset. These details have **not all been independently reverified**. Check an institution’s official site before relying on them.

The previous dashboard displayed net prices, income figures, aid classifications and an “ROI” calculation. Those fields have been removed because the repository did not provide enough school-level evidence to verify them or apply them to individual international students.

College Scorecard and IPEDS can be useful research sources, but their averages describe particular groups and are not estimates of an individual international applicant's cost or future income. Deadlines, eligibility and funding change. Always consult each university or program directly.

## Run locally

This is a static site. Run a local server from the repository root, for example with Python 3:

```sh
python -m http.server 8000
```

Open `http://localhost:8000`. A server is needed because the page loads local JSON files. The hosted site does not require Python.

## Project structure

```text
index.html                    Website
assets/style.css              Layout and styles
assets/app.js                 Search, filters and shortlist
data/colleges.json            University directory
data/scholarships.json        Official funding starting points
GUİDE.md                      Research guide
SOURCES.md                    Sources and verification notes
checklists/                   Application checklist
essays/                       Essay planning prompts
LICENSE                       MIT license
```

## Contributing

Corrections are welcome. Please include an official source, the date checked, the affected school or program and the specific change. Avoid publishing personal financial information in an issue or pull request.

## License

[MIT License](LICENSE). Third-party websites and linked material have their own terms.
