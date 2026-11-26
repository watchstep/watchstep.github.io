# Watchstep's Resume

- About: <https://watchstep.site/>
- Career details: <https://watchstep.site/career/>

Both pages switch between Korean and English with the KO / EN toggle at the top right. The choice is saved in the browser, and `?lang=ko` or `?lang=en` in the URL selects a language directly. The old Korean address `/kr/` redirects to `/?lang=ko`.

## Setup

### 1. Install Ruby

Install Ruby with [RubyInstaller for Windows](https://rubyinstaller.org/downloads/) or Homebrew on macOS.

```bash
brew install ruby
ruby -v
```

### 2. Install dependencies

```bash
gem install bundler
bundle config set --local path vendor/bundle
bundle install
```

### 3. Run locally

```bash
bundle exec jekyll serve
```

Open the pages in a browser:

- About: <http://localhost:4000/>
- Career details: <http://localhost:4000/career/>

### 4. Build

```bash
bundle exec jekyll build
```

The build output is written to `_site/`.

## How the site is put together

| Path | Role |
| --- | --- |
| `index.html`, `career/index.html` | Pages. Front matter only: `layout` and `page_key` (`about` or `career`). |
| `_layouts/default.html` | `<html>` shell, navigation, floating PDF button (`$ watch --your-step > resume.pdf`) |
| `_layouts/about.html`, `_layouts/career.html` | Render the page body once per language, wrapped in `.l-ko` and `.l-en` |
| `_includes/about-body.html`, `_includes/career-body.html` | Page content for one language |
| `_includes/row.html`, `project.html`, `block.html`, `chips.html`, `contacts.html`, `link-line.html` | Shared pieces |
| `_includes/head.html` | `<head>`. Sets the language before the page paints. |
| `assets/js/lang.js` | KO / EN buttons |
| `css/resume.css` | All styles, including print |
| `_includes/svg.html` | Icons: `email`, `github`, `blog`, `linkedin`; any other name shows a link icon |

Both languages are in the HTML. CSS hides the one that isn't selected, so printing and copying only include the selected language. Without JavaScript the page shows Korean.

## Resume data

Each language has its own file with the same structure.

| Language | Data file |
| --- | --- |
| Korean | `_data/resume/ko.yml` |
| English | `_data/resume/en.yml` |

Keep the two files in sync: the same entries, in the same order. Entries appear in YAML order.

Strings can contain trusted HTML. Use `<b>text</b>` for emphasis and `<a href="https://example.com" target="_blank" rel="noopener noreferrer">text</a>` for links; links in project text get an accent-colored underline. Quote a string that contains `: ` (colon and space).

### Top-level keys

| Key | Contents |
| --- | --- |
| `meta` | `titles.about`, `titles.career` (browser tab titles), `description` |
| `ui` | Interface text: navigation, section titles, block labels, button text |
| `profile` | `name`, `role`, `contacts`, `intro` |
| `experience` | Paid work, newest first. Each entry has projects with labeled blocks. |
| `education` | Schools |
| `projects` | Side and team projects outside paid work |
| `activities` | Clubs, communities, and programs |

### `profile`

```yaml
profile:
  name: 김주의
  role: AI Engineer · AI 서비스 개발 및 데이터 분석
  contacts:
    - icon: email            # name from _includes/svg.html
      label: me@example.com  # text shown next to the icon
      url: mailto:me@example.com
  intro:
    - One paragraph per line.
```

### `experience`

```yaml
experience:
  - org: 진학사 AI팀
    role: AI 엔지니어
    note: 채용연계형 인턴 후 전환     # optional, shown in parentheses after the role
    period: 2025.01 — 2025.12
    summary: One line shown on the About page
    projects:
      - title: Project title
        period: 2025.06 — 2025.08
        team: 단독 개발              # optional, shown after the period
        links:                       # optional
          - label: example.com/demo
            url: https://example.com/demo
        stack: [Python, Gemini API]  # optional, shown as chips
        blocks:
          - type: problem            # overview | problem | action | result | work
            suffix: "1"              # optional: "문제 1"
            heading: Optional bold line under the label
            items:
              - One item renders as a paragraph; two or more render as a list.
          - type: action
            steps:                   # optional numbered sub-steps
              - heading: 1) 시나리오 생성
                items:
                  - Step detail
```

Block labels come from `ui.blocks` (for example `problem: 문제` and `problem: Problem`).

### `education`

```yaml
education:
  - school: 연세대학교
    major: 응용통계학과 · 문헌정보학과 (복수전공)
    period: 2020.03 — 2025.02
    gpa: 3.92 / 4.30       # optional
    courses: 강화학습, ...  # optional
```

### `projects`

Same as an experience project, with `context` instead of `team` and a single `url` instead of `links`. Use `work` and `result` blocks.

```yaml
projects:
  - title: Movie Recommendation
    period: 2023.05 — 2023.06
    context: 부스트캠프 AI Tech 내부 경진대회
    url: https://github.com/example/repo
    blocks:
      - type: work
        items: [...]
      - type: result
        items: [...]
```

### `activities`

```yaml
activities:
  - title: YAI
    period: 2022.07 — 2024.08
    org: 연세대학교 공과대학 인공지능 학회
    url: https://example.com   # optional
    items:
      - The first item is also shown on the About page.
```

## Saving as PDF

Select the language, then click the `$ watch --your-step > resume.pdf` button at the bottom right (or use the browser's print command) and choose "Save as PDF". On narrow screens the button shortens to `$ > resume.pdf`. Screen readers announce it as "PDF 저장" or "Save PDF". Navigation and the button are left out of the printout.

The browser names the saved file after the page title, for example `김주의 — 경력기술서.pdf`, not `resume.pdf`.

## Moving the resume to Google Docs

1. Open the page and select the language.
2. Select everything (Cmd+A or Ctrl+A) and copy it.
3. Paste into a Google Doc.

The markup uses headings, lists, bold text, and links, so these carry over. The two-column layout and the chip styling don't; each row pastes as "period" followed by "organization | role", and the tech stack pastes as "Tech stack: A, B, C". Navigation and the PDF button aren't selected.

Opening a PDF in Google Docs from Drive also works, but Drive converts the PDF with text recognition, so line breaks, lists, and layout usually come out broken. Use copy and paste when you want an editable document.

---

Originally based on the [crispgm/resume](https://github.com/crispgm/resume/tree/master) Jekyll theme. See the [Jekyll documentation](https://jekyllrb.com/docs/) for more details.
