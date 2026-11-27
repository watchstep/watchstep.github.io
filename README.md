# Watchstep's Resume

<https://watchstep.site/> is one page with two tabs, switched from the top navigation:

- Resume: <https://watchstep.site/>
- Career Description: <https://watchstep.site/#career>

The KO / EN toggle at the top right switches the language. The choice is saved in the browser, and `?lang=ko` or `?lang=en` in the URL selects a language directly. Old addresses redirect: `/kr/` to `/?lang=ko`, and `/career/` to `/#career`.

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

Open <http://localhost:4000/> in a browser. <http://localhost:4000/#career> opens the Career Description tab directly.

### 4. Build

```bash
bundle exec jekyll build
```

The build output is written to `_site/`.

## How the site is put together

| Path | Role |
| --- | --- |
| `index.html` | The page. Front matter only: `layout: home`. |
| `kr/index.html`, `career/index.html` | Redirects from old addresses |
| `_layouts/default.html` | `<html>` shell, navigation, floating PDF button (`$ watch --your-step > resume.pdf`) |
| `_layouts/home.html` | Renders both tabs once per language: `.view-resume` and `.view-career` inside `.l-ko` and `.l-en` |
| `_includes/about-body.html`, `_includes/career-body.html` | Resume tab and Career Description tab content for one language |
| `_includes/row.html`, `project.html`, `block.html`, `chips.html`, `contacts.html`, `link-line.html` | Shared pieces |
| `_includes/head.html` | `<head>`. Sets the language and tab before the page paints, and loads Pretendard (Career Description body text) from jsDelivr. |
| `assets/js/site.js` | KO / EN buttons, the tab links (`data-view-link`) including the browser back button, and the jump from a Resume row to its entry in Career Description |
| `css/resume.css` | All styles, including print |
| `_includes/svg.html` | Icons: `email`, `github`, `blog`, `linkedin`; any other name shows a link icon |

Both languages and both tabs are in the HTML. CSS hides the ones that aren't selected, so printing and copying only include the selected language and tab. Without JavaScript the page shows Korean, with the two tabs one after the other.

## Resume data

Each language has its own file with the same structure.

| Language | Data file |
| --- | --- |
| Korean | `_data/resume/ko.yml` |
| English | `_data/resume/en.yml` |

Keep the two files in sync: the same entries, in the same order. Entries appear in YAML order.

Strings can contain trusted HTML. Use `<b>text</b>` for emphasis and `<a href="https://example.com" target="_blank" rel="noopener noreferrer">text</a>` for links; links in project text get an accent-colored underline. To add an example under an item, append `<span class="item-note">예) …</span>`; it shows on its own line in smaller gray text. Quote a string that contains `: ` (colon and space), and use single quotes when it also contains double quotes.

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
    key: jinhaksa                  # same in ko.yml and en.yml; links the Resume row to /#career-jinhaksa
    preview: "API 비용 약 85% 절감 · 기업 1.3만 개 데이터 생성"  # optional, see "Row links and previews"
    role: AI 엔지니어
    note: 채용연계형 인턴 후 전환     # optional, shown in parentheses after the role
    period: 2025.01 — 2025.12
    summary: One line shown on the Resume tab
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
    key: movie
    preview: "Recall@10 약 70% 개선 · Private 5위"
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
    key: yai
    preview: "YAICON 2기 3등 · Linq 산학협력 리랭킹 실험"   # optional
    period: 2022.07 — 2024.08
    org: 연세대학교 공과대학 인공지능 학회
    url: https://example.com   # optional
    items:
      - The first item is also shown on the Resume tab.
```

### Row links and previews

Every experience, project, and activity row on the Resume tab opens its entry in Career Description. The whole row is the link, and the address becomes `/#career-<key>`, which can be shared. The entry you land on is briefly highlighted, and "← 이력서 / <entry>" at the top of Career Description goes back to the same row.

`key` is required for this and must be the same in `ko.yml` and `en.yml`. Use lowercase letters, digits, and hyphens.

`preview` is a one-line result that appears under the row when you point at it with a mouse. It is hidden on touch screens, in print, and when copying. Leave it out when an entry has no clear result. Writing guide:

- Results only, not the process. Keep numbers exactly as in the career description.
- Short noun phrases, up to three, separated by ` · `.
- Don't repeat what the row already says.
- Quote the value, since it may contain characters YAML treats specially.

## Saving as PDF

Each tab prints differently:

| Tab | Printout |
| --- | --- |
| Resume | The resume only: profile, intro, experience list, education, projects, activities |
| Career Description | The application file: the resume (profile, intro, experience list, education) on the first page, then the career description starting on a new page |

To submit an application, save the PDF from the Career Description tab. The resume part at the front is hidden on screen and appears only in print.

Select the language, then click the `$ watch --your-step > resume.pdf` button at the bottom right (or use the browser's print command) and choose "Save as PDF". On narrow screens the button shortens to `$ > resume.pdf`. Screen readers announce it as "PDF 저장" or "Save PDF". Navigation and the button are left out of the printout.

The browser names the saved file after the page title, for example `김주의 — 경력기술서.pdf`, not `resume.pdf`.

Every printed page has a footer with the name and document on the left and `page / total` on the right. Page numbers are counted at print time, so they stay correct as entries are added. They print in Chrome and Edge; Safari and Firefox leave them out.

The first page of the application file ends with "경력기술서는 다음 쪽부터 이어집니다 →" so readers know more follows. It says "next page" rather than a number, so it stays true if the resume part grows past one page.

## Moving the resume to Google Docs

1. Open the page and select the language and tab.
2. Select everything (Cmd+A or Ctrl+A) and copy it.
3. Paste into a Google Doc.

Copying only picks up what is on screen, so the print-only resume part of the Career Description tab is not included. For the full application document, paste the Resume tab first and then the Career Description tab.

The markup uses headings, lists, bold text, and links, so these carry over. The two-column layout and the chip styling don't; each row pastes as "period" followed by "organization | role", and the tech stack pastes as "Tech stack: A, B, C". Navigation and the PDF button aren't selected.

Opening a PDF in Google Docs from Drive also works, but Drive converts the PDF with text recognition, so line breaks, lists, and layout usually come out broken. Use copy and paste when you want an editable document.

---

Originally based on the [crispgm/resume](https://github.com/crispgm/resume/tree/master) Jekyll theme. See the [Jekyll documentation](https://jekyllrb.com/docs/) for more details.
