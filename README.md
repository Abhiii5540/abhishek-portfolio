# Abhishek Kumar — Developer Portfolio

A responsive, framework-free portfolio for Abhishek Kumar, a full-stack software engineer focused on dependable backend systems, thoughtful product experiences, and practical AI automation.

The site is built with semantic HTML, modern CSS, and vanilla JavaScript. It has no package-manager or build dependencies and can be hosted directly as a static website.

## Highlights

- Responsive single-page layout with Home, About, Experience, Capabilities, Work, Education, and Contact sections
- Animated canvas ambience, scrolling technology ticker, scroll reveals, and active navigation states
- Mobile navigation with keyboard and focus handling
- Reduced-motion support for visitors who prefer fewer animations
- Accessible skip link, semantic landmarks, ARIA labels, and visible focus states
- Downloadable PDF résumé and links to GitHub, LinkedIn, and selected projects
- Contact form that prepares an email in the visitor's email application without storing or submitting form data

## Built with

- HTML5
- CSS3
- Vanilla JavaScript
- Canvas API
- Intersection Observer API
- Google Fonts: Manrope and Space Grotesk
- Netlify configuration

## Run locally

From the repository root, start a simple static server:

~~~powershell
python -m http.server 4173
~~~

Then open [http://127.0.0.1:4173/](http://127.0.0.1:4173/) in a browser.

Opening `index.html` directly also works, but using a local server more closely matches production hosting.

## Project structure

~~~text
abhishek-portfolio/
├── assets/
│   ├── Abhishek_Kumar_resume.pdf
│   ├── abhishek-profile-pic.png
│   └── favicon.svg
├── .gitignore
├── GITHUB_SETUP.md
├── index.html
├── netlify.toml
├── README.md
├── robots.txt
├── script.js
└── styles.css
~~~

## Customize the site

| What to update | File |
| --- | --- |
| Profile content, experience, projects, social links, and contact details | `index.html` |
| Colors, typography, animation, layout, and responsive breakpoints | `styles.css` |
| Navigation, scroll reveals, canvas effect, and email composer | `script.js` |
| Profile photograph, résumé, and favicon | `assets/` |
| Netlify publishing settings, security headers, and asset caching | `netlify.toml` |

## Publish to GitHub

Follow the complete Windows instructions in [GITHUB_SETUP.md](GITHUB_SETUP.md). The guide covers repository creation, the first push, authentication, future updates, and connecting the existing Netlify site.

## Deploy to Netlify

This repository is ready for Netlify without a build step. The included `netlify.toml` publishes the repository root and adds basic security and caching headers.

### Manual deployment

Open the existing site in Netlify, go to **Deploys**, and drag the entire project folder into the manual deploy area.

### Continuous deployment from GitHub

Connect the GitHub repository to the existing Netlify site and use:

- Production branch: `main`
- Build command: leave blank
- Publish directory: `.`

After that, every push to `main` will create a new Netlify deployment while keeping the existing site URL.

## Privacy note

The portfolio contains a profile photograph, résumé, and professional contact details intended for public display. Review these files and details before publishing the repository publicly.

## Author

- [GitHub](https://github.com/Abhiii5540)
- [LinkedIn](https://www.linkedin.com/in/kumar-abhishek-07)

## License

No open-source license is currently included. Add a license before allowing reuse or redistribution.
