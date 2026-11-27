> A perfect resume did not exi...

<p align="center">
	<img width="340" src="https://mustafatufan.de/og-mustafatufan-de.png" alt="mustafatufan.de">
</p>

---
# Printable Resume Website
[**`mustafatufan.de`**](https://mustafatufan.de) is my resume website in 26 languages, hosted on Github Pages.

## Languages
German is the primary language and lives at the root. Every other language has its own folder, named after its language code.

| Page | German (primary) | English | Other languages |
|---|---|---|---|
| Resume | [`/`](https://mustafatufan.de/) | [`/en/`](https://mustafatufan.de/en/) | `/<code>/`, for example [`/fr/`](https://mustafatufan.de/fr/) |
| Beyond the Resume | [`/beyond.html`](https://mustafatufan.de/beyond.html) | [`/en/beyond.html`](https://mustafatufan.de/en/beyond.html) | `/<code>/beyond.html` |
| PDF | `/pdf/Mustafa_Tufan_Software_Entwickler_Lebenslauf.pdf` | `/pdf/Mustafa_Tufan_Software_Engineer_Resume.pdf` | `/pdf/Mustafa_Tufan_CV_<CODE>.pdf` |

The language menu shows German first, then English, then the other languages by number of speakers worldwide:

Spanish (`es`), French (`fr`), Portuguese (`pt`), Turkish (`tr`), Italian (`it`), Polish (`pl`), Dutch (`nl`), Romanian (`ro`), Greek (`el`), Hungarian (`hu`), Czech (`cs`), Swedish (`sv`), Bulgarian (`bg`), Danish (`da`), Finnish (`fi`), Slovak (`sk`), Croatian (`hr`), Lithuanian (`lt`), Slovene (`sl`), Latvian (`lv`), Estonian (`et`), Irish (`ga`), Maltese (`mt`), Luxembourgish (`lb`).

- German and English each have a button of their own, showing the two-letter code, a middle dot and the flag. The flags are image files, not emoji, so they also show on Windows. The other languages are in the menu next to them, and the language of the page gets a button while it is open.
- Each page names all its translations in the `hreflang` links of its `<head>`. `x-default` points to the German page.
- All languages share the same stylesheet, script, images and icons.
- Links that end up in the printed PDF are absolute (`https://mustafatufan.de/...`), because a PDF cannot resolve relative links.

## How the pages are built
The HTML pages are generated. Do not edit `index.html`, `beyond.html` or the files in the language folders by hand: the next build overwrites them.

| Source | Purpose |
|---|---|
| `src/resume.html`, `src/beyond.html` | Page templates, shared by all languages |
| `src/i18n/<code>.json` | The texts of one language |
| `src/i18n/common.json` | Texts that are the same in every language, such as the technology lists |
| `src/print.json` | Print font size per language, written by the PDF export |
| `build.py` | Writes every page and `sitemap.xml`. Needs Python 3 and nothing else |

```sh
python3 build.py            # write all pages and the sitemap
python3 build.py --pdf      # also export all resume PDFs (needs Google Chrome)
python3 build.py --pdf fr   # export only the French PDF
```

The generated pages are committed, so Github Pages serves them as plain static files.

### Changing content
1. Change the text in `src/i18n/en.json` and in every other language file. A key that is missing in a language stops the build with a message.
2. Run `python3 build.py --pdf` and commit the result.

A change to the structure of the page goes into the template once and reaches every language.

### Text markup
- `[[key|text]]` in a text becomes a link. The targets are listed under `LINKS` in `build.py`.
- `[[nowrap|text]]` keeps a term on one line.
- `[[beyond]]` becomes a link to the Beyond page of that language.

### Adding a language
1. Copy `src/i18n/en.json` to `src/i18n/<code>.json` and translate the values.
2. Add the language to `LANGS` in `build.py`. Its position there is its position in the menu.
3. Put the flag of its country into `images/flags/<country>.png`, from `https://flagcdn.com/h40/<country>.png`. A missing flag stops the build with a message.
4. Run `python3 build.py --pdf`.

## Design
The design follows the brand kit in `mustafa-tufan-brand-kit/`: the business card at another size. Read its `README.md` and `Sites.md` before changing anything visual.

- Two faces: a page is white, the footer band is navy. No other ground, no gradient, no shadow, no rounded corner.
- One typeface, Poppins, in two weights: Medium (500) names things, Regular (400) says things. No bold, no italics.
- One ornament: the short bar under the name and under each section heading.
- One column, centred in the window. The running text of the sections (profile, bullet points, skills, tech stack, Beyond the Resume) is justified, on screen and in the PDFs. The header, the headings and the heads of the entries are left-aligned; only the footer band has centred text.
- Five icons (phone, mail, pin, web, download) as inline SVG. Profile links are words.

`css/style.css` has three parts: the tokens of the kit, the kit's `components/bundle.css` unchanged, and the rules of this site. To take a newer kit, replace the first two parts.

Poppins has no Greek, no Cyrillic and no Maltese `ħ`. The Greek, Bulgarian and Maltese pages are therefore set in the system face as a whole (`SYSTEM_FACE` in `build.py`), so that a page is never set in two faces.

## Tech Stack
- Plain CSS, no framework
- Poppins 4.004 served from `fonts/` (SIL Open Font License, see `fonts/OFL.txt`), Latin and Latin Extended subsets
- Flag icons of [Flagpedia](https://flagpedia.net) (public domain) served from `images/flags/`. The files are 40px high and keep the proportions of each flag; the stylesheet shows them all in one shape, 18 by 12px
- A few lines of vanilla JavaScript that close the language menu. The menu works without them
- Python 3 for the build (standard library only)

Styles, fonts, flags and the script come from the site itself: no CDN, no web font service. Two things are loaded from Google: the Google tag on every page (Google Tag Manager, for Google Analytics; `ANALYTICS` in `build.py`) and the ad script on the German resume (`HEAD_EXTRA` in `build.py`).

## Rules
- Printable
- Must represent whole career, experience and skills
- Clear & minimal
- Readable by applicant tracking systems (ATS)

## Usage
Fork and complete [Github Pages setup](https://help.github.com/en/articles/configuring-a-publishing-source-for-github-pages).

Change information as yours: `/src/i18n/*.json`, then run `python3 build.py --pdf`

Remove the Google tag and the ad script, or put in your own: `ANALYTICS` and `HEAD_EXTRA` in `build.py`. As they are, they report the visits of your copy to the accounts of this site.

Change website icon: `/favicon.svg`, `/favicon-32.png`, `/apple-touch-icon.png` and the `icon-*.png` files named in `/site.webmanifest`

Change link preview image: `/og-mustafatufan-de.png`

Change resume photo: `/images/me.jpeg`

## Printing to PDF
`python3 build.py --pdf` exports every resume with headless Chrome. The result is the same as opening a page in Chrome, pressing `Ctrl/Cmd + P` and saving as PDF with the default settings:

- Margins: **Default**
- Scale: **Default** (100)
- Headers and footers: **off**

Every resume prints on A4 in two pages. The print size is 9pt at most. A language that needs more room gets the largest smaller size with which it still fits, down to 7.6pt, the size of the lines on the business card, and that size is stored in `src/print.json`. With Poppins the sizes lie between 7.9pt and 8.5pt. If a language does not fit even at 7.6pt, the export stops and names it: shorten its texts.

The name prints at 15pt or larger, the size it has on the card. The toolbar and the footer band are not printed.

The export prints without the network. A page needs nothing from another server to print, and the export would otherwise wait for the ad script of the German page.

## ATS rules
The printed PDF is what applicant tracking systems parse, so the pages keep to these rules:

- One column of real headings (`h1`, `h2`, `h3`), paragraphs and lists. No tables for layout.
- Standard section names: Summary, Skills, Experience, Projects, Education (German: Profil, Kenntnisse, Berufserfahrung, Projekte, Ausbildung).
- Name on the first line, then contact details as plain text (phone, e-mail, postcode and town, website, LinkedIn, GitHub).
- Each job has its title and dates on one line, then company and location on the next. Dates are `Mon YYYY - Mon YYYY` in English and `MM/YYYY - MM/YYYY` in every other language, which does not depend on a parser knowing the month names of that language.
- No icon font: its icons would end up as unreadable characters in the PDF text. The icons are inline SVG and carry no text. Parts that are only for the screen have the class `no-print`.
- The pages without Poppins print in Helvetica Neue, not in the system UI face: Chrome writes the system UI face of macOS into the PDF without the spaces between the words.
- The photo is printed at the top right, as is customary on German CVs. It is a plain flex item, not a positioned element: Chrome writes positioned elements after the rest of the page, which would move the header text behind the Summary.
- No page numbers or other page margin content: Chrome writes it as the first text of the PDF, ahead of the name.
- No automatic hyphenation in print: a word split across two lines is split in the PDF text as well. Only on the screen of a phone may the browser split the words of the running text, because justified lines of four or five words would otherwise have wide gaps; the lists of skills and technologies are left-aligned there and never split. A keyword with a hyphen that lands on a line end is kept together with `[[nowrap|...]]`.

To check what a parser reads, run `pdftotext -raw pdf/Mustafa_Tufan_Software_Entwickler_Lebenslauf.pdf - | head`. The first line must be the name, followed by the headline and the contact details.

---
##### Tech stack tag ordering convention
1. Industry, domain
2. Programming languages
3. Frameworks, libraries, etc. that are related with those programming languages
4. Development terms like *RESTful API*
5. Databases
6. Version control tools
7. Container tools
8. Other CI/CD tools
9. Servers like *Tomcat*
10. Third party services like *Admob* or *Google Play Game Services*

- *The order of the same types should be according to importance & experience.*
- *Typing of the all terms must be the same with title of its Wikipedia article. (For example, it should be Apache Ant, not Ant.)*

## Contributing
Pull requests are welcome without changing personal information.

## License
[MIT](https://choosealicense.com/licenses/mit/)
