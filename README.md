# Path to USA

**A research companion for international students exploring universities and funding in the United States.**

[Explore the website](https://flynntaggart26.github.io/path-to-usa-scholarships/) · [Research guide](GU%C4%B0DE.md) · [Sources and data notes](SOURCES.md) · [Application checklist](checklists/application-checklist.md)

## Why I created this

I want to study abroad, and I created this project to support other people with the same goal. Finding universities, understanding financial aid and keeping track of application requirements can be difficult when information is spread across many websites. I wanted to bring together a useful starting point that encourages students to continue their research with official sources.

I used DeepSeek to help research information for the project. AI-assisted research can contain mistakes or become outdated, so readers should check each opportunity, eligibility requirement and deadline with the relevant university or program.

## What the project offers

### University directory

The website provides a starting list of **35 universities**. Each entry includes the institution name, city, state, public or private classification, and a link to its website.

You can:

- Search by university name, city or state.
- Filter the list by public or private institution.
- Save schools to a shortlist and show only saved entries.
- Open an institution's website to research its current admission and financial aid policies.

The shortlist is stored in the browser using local storage. It remains on that browser and device when storage is available. Clearing browser data can remove it. If storage is unavailable, the shortlist is available only during the current session.

### Funding research

The site links to official starting points for different stages of study. These resources have different purposes and eligibility requirements:

| Resource | Starting point |
| --- | --- |
| EducationUSA | Undergraduate and graduate financial planning resources |
| Fulbright Foreign Student Program | Country-specific graduate and research opportunities |
| Knight-Hennessy Scholars | Graduate funding at Stanford |
| Rotary Peace Fellowship | Graduate and professional peace and development programs |

These entries are **research starting points**, not a guarantee of eligibility, admission or funding. Consult the program's official website for the current application cycle, requirements, coverage and deadlines.

### Planning resources

- [Research guide](GU%C4%B0DE.md) explains how to approach costs, eligibility and international financial aid.
- [Application checklist](checklists/application-checklist.md) helps track requirements and questions for each institution.
- [Essay planning prompts](essays/scholarship-essay-template.md) help applicants organize their own experiences and respond to a program's prompt.
- [Sources and data notes](SOURCES.md) explain the references used and what remains to be checked.

## Important information about the data

The university names, locations, institution types and homepage links were retained from an earlier version of the project. **Not every directory entry has been independently reverified.** Visit each institution's official site and contact its admissions or financial aid office when information is unclear.

The earlier dashboard included net prices, earnings, acceptance rates, aid classifications and a calculation labeled ROI. Those fields were removed because the repository did not provide enough school-level evidence to verify them or apply them to an individual international student. They have not been replaced with estimates.

A published average net price describes a specific group of students. It does not tell you what you personally will pay. Financial aid policies may also differ by citizenship and change between application cycles. The [IPEDS average net price FAQ](https://nces.ed.gov/IPEDS/report-your-data/faq-average-net-price) explains the groups and definitions behind its statistics.

The source notes were reviewed on **December 30, 2026**. This date does not mean every university record, deadline or award has been verified. For the details of what was checked and the references to use, see [SOURCES.md](SOURCES.md).

## How to use it

1. Open the [website](https://flynntaggart26.github.io/path-to-usa-scholarships/) and search for a university or location.
2. Save schools you want to investigate using the **Save** button.
3. Visit each institution's official website. Look for international admissions, estimated cost of attendance and financial aid requirements.
4. Explore the funding resources that match your degree level and circumstances.
5. Record current deadlines, requirements and source links in the [application checklist](checklists/application-checklist.md).

When estimating expenses, consider tuition and fees alongside housing, meals, insurance, books, travel and other living costs. Ask each institution whether its cost calculator applies to international students.

## Run locally

The website uses HTML, CSS and JavaScript and does not require a build step. It loads university and funding data from JSON files, so use a local web server instead of opening the HTML file directly.

Clone the repository and enter its directory:

```sh
git clone https://github.com/Flynntaggart26/path-to-usa-scholarships.git
cd path-to-usa-scholarships
```

Start a local server with Python 3:

```sh
python -m http.server 8000
```

Then open `http://localhost:8000`. Python is used here to serve the files locally. The website itself runs in the browser and does not require Python on the hosted site.

## Project structure

```text
.
├── index.html                          Website
├── assets/
│   ├── style.css                       Layout and styling
│   └── app.js                          Search, filters and shortlist
├── data/
│   ├── colleges.json                   University directory
│   └── scholarships.json               Funding research starting points
├── GUİDE.md                            Research guide
├── SOURCES.md                          Sources and verification notes
├── checklists/
│   └── application-checklist.md        Research and application checklist
├── essays/
│   └── scholarship-essay-template.md   Essay planning prompts
├── CHANGELOG.md                        Project changes
└── LICENSE                             MIT license
```

## Maintaining the information

University policies, program requirements and deadlines can change. When proposing an update:

1. Link to the institution's or program's official source.
2. Identify the specific record or statement and the date you checked it.
3. For any proposed numerical data, include the field definition, reporting year and population.
4. Avoid presenting an aggregate statistic as a personal cost, award or predicted outcome.

Corrections are welcome through GitHub issues and pull requests. Please do not include personal financial information, identification documents or other sensitive records in public contributions.

## License

This project's source code and documentation are available under the [MIT License](LICENSE). Linked third-party websites and their materials have their own terms.
