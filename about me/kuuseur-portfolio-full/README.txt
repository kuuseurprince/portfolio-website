KUUSEUR KANI-E PRINCE — PORTFOLIO WEBSITE
Full code backup · 30 October 2026
==========================================================

WHAT IS IN THIS FOLDER
----------------------

1. portfolio-html\
   The simple version: plain HTML, CSS and JavaScript.
   Double-click index.html to open the site in your browser.
   This is the easiest one to edit in VS Code.

2. portfolio-react\
   The real code of the live site (React + TanStack Start).
   This is what Lovable runs. Keep it as the master copy.

3. README.txt
   This guide.


----------------------------------------------------------
VERSION A — portfolio-html (simple, no setup needed)
----------------------------------------------------------

HOW TO OPEN
  · Unzip the file, open the portfolio-html folder,
    double-click index.html.

HOW TO EDIT IN VS CODE
  · Open the portfolio-html folder in VS Code
    (File → Open Folder).
  · Edit a file, press Ctrl+S, then refresh the browser (F5).

FILES
  index.html      Home page
  about.html      About page
  skills.html     Skills page
  services.html   Services page
  contact.html    Contact page
  style.css       All colours, fonts and spacing
  script.js       Menu highlight, dark/light button, skill bars
  images\prince.png   Your photo

WHERE TO CHANGE THINGS
  · Colours: open style.css. The colours are at the top,
    under ":root" (dark mode) and "body.light" (light mode).
    Change the values after "color-" and save.
  · Phone number: open contact.html and search for 053 660 3521.
    Change the shown number AND the number inside
    href="tel:+233536603521".
  · Email: search all .html files for kuuseurprince@gmail.com.
  · Add a skill: open script.js and add one line inside the
    baseSkills list, for example
    { name: "Solar installation", level: 75 },
  · Remove a skill: delete its line from that same list.
  · Change the photo: replace images\prince.png with a new
    PNG of the same name (keep the transparent background).


----------------------------------------------------------
VERSION B — portfolio-react (the live site)
----------------------------------------------------------

WHAT YOU NEED INSTALLED
  · Node.js 20 or newer (from nodejs.org), and
  · Bun (from bun.sh) — or use npm if you prefer.

HOW TO RUN IT ON YOUR COMPUTER
  1. Open the portfolio-react folder in VS Code.
  2. Open the terminal inside VS Code (Ctrl + `).
  3. Type:  bun install     (downloads the libraries — one time)
  4. Type:  bun run dev     (starts the site)
  5. Open the web address it prints, usually
     http://localhost:5173 or http://localhost:8080

  With npm instead of Bun:  npm install  then  npm run dev

FILES AND WHAT THEY DO
  src\routes\index.tsx      Home page
  src\routes\about.tsx      About page
  src\routes\skills.tsx     Skills page (skill list is at the top)
  src\routes\services.tsx   Services page
  src\routes\contact.tsx    Contact page (phone, email, links)
  src\components\SiteLayout.tsx   Top menu, footer, page headings
  src\styles.css            Colours and fonts (the design system)
  src\assets\prince-cutout.png    Your photo
  src\routes\__root.tsx     Site-wide settings: page title,
                            description, Google Fonts links
  src\router.tsx            Sets the router up (leave as is)
  src\routeTree.gen.ts      Auto-generated menu of pages (leave as is)

WHERE TO CHANGE THINGS
  · Colours: src\styles.css.
    Dark colours are in the ":root" block, light colours in the
    ".light" block. They use oklch(...) values. The main gold
    colour is "--primary".
  · Fonts: src\styles.css lines with --font-display and
    --font-sans, plus the Google Fonts link in
    src\routes\__root.tsx.
  · Phone number: src\routes\contact.tsx — change both the
    shown "053 660 3521" and "tel:+233536603521".
  · Email: src\routes\contact.tsx and the footer in
    src\components\SiteLayout.tsx.
  · Add a skill: src\routes\skills.tsx — add a line to the
    "skills" list at the top, for example
    { n: "Solar installation", v: 75 },
  · Remove a skill: delete its line from that list.
  · Change the photo: replace src\assets\prince-cutout.png,
    or change the import line at the top of src\routes\index.tsx.
  · Page title / search-engine text: each page has a head()
    line near the top with its title and description.

IF THE SITE BREAKS
  · White screen or error in the terminal: read the line that
    says "error" and the file name next to it. Usually a missing
    comma, a deleted bracket, or a file name that no longer
    matches the import at the top of a file.
  · A page shows "Page not found": the page's file is missing
    from src\routes, or the link points to a name that has no
    matching file.
  · After any change: save the file (Ctrl+S) and look at the
    terminal. If it prints an error, fix that file.


----------------------------------------------------------
BOTH VERSIONS
----------------------------------------------------------
  · Dark / light mode: the "☀ Light" button at the end of the
    top menu. The choice is remembered in the browser.
  · The TikTok and Facebook buttons open a search for
    "Kuuseur Prince". To link straight to your profiles,
    replace those web addresses in contact.html
    (Version A) or src\routes\contact.tsx (Version B).
