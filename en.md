<div align="center">

# PDFit

_Workout sheets and physical assessments as PDF, right in the browser._

![Astro](https://img.shields.io/badge/Astro-BC52EE?style=for-the-badge&logo=astro&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-663399?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
[![License MIT](https://img.shields.io/badge/license-MIT-green?style=for-the-badge)](LICENSE)

[🇧🇷 Português](README.md) | 🇺🇸 English

[Visit the site](https://davi-furtado.github.io/PDFit/)

</div>

## About

A web app to create workout sheets and physical assessments as PDF, built for personal trainers. Fill in the client's data, build custom workouts, record physical assessments and generate the documents right in the browser. The interface is in Portuguese.

It is a static application, with no backend, database or login.

![PDFit home screen, with the personal trainer's name and the workout and assessment buttons](docs/capa.webp)

## Features

- Workout sheet with an AB, ABC or ABCD split, exercises, sets, reps and comments.
- Physical assessment with 13 measurements, a comment and multiple images.
- Reorderable exercises and images, with the order kept in the PDF.
- Preview before downloading the PDF.
- Dark and light modes.
- Data and images processed only in the browser, never sent to a server.

## Installation

### Requirements

- [Node.js](https://nodejs.org) 22.23 or later (deployment uses 26)

### Steps

```bash
git clone https://github.com/davi-furtado/PDFit.git
cd PDFit
npm install
```

### With Docker

Instead of the steps above, with [Docker](https://docs.docker.com/get-started/get-docker/) installed, run this in the project folder:

```bash
docker build -t pdfit .
docker run --rm -p 80:8080 pdfit
```

Open `http://localhost/PDFit/`. If port 80 is busy, replace `80:8080` with `8080:8080` and open port 8080.

## Usage

[Visit the site](https://davi-furtado.github.io/PDFit/), enter the personal trainer's name and choose **Criar treino** (create workout) or **Avaliação física** (physical assessment). Fill in the data, check the preview and download the PDF.

To open it on your computer:

```bash
npm run dev
```

Open http://localhost. The server uses port 80; if it is busy or blocked, run `npm run dev -- --port 4321`.

## Specification

The screen map, functional and non-functional requirements, business rules, data structure and backlog are in the [Portuguese README](README.md#mapa-de-telas).

## Development

### Technologies

Astro, HTML5, CSS3, JavaScript, Bootstrap, html2pdf.js and GitHub Pages.

### Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | local server with live reload, URLs without `.html` and a 404 page like on GitHub Pages |
| `npm run build` | generates the finished site in `dist/` |
| `npm run preview` | serves `dist/` as it goes live, at `/PDFit/` |
| `npm run prepare-assets` | copies the dependency files to `public/assets/vendor/` (runs on its own before `dev` and `build`) |
| `npm run lint` | looks for errors with ESLint (`npm run lint:fix` fixes what it can) |
| `npm run format` | formats the project with Prettier (`npm run format:check` only checks) |
| `npm run check` | lint and formatting check |

### Structure

Generated with [PyleTree](https://github.com/davi-furtado/pyletree) (`pyletree -git -d -n`); the comments were added by hand:

```text
PDFit/
├── .github/
│   └── workflows/
│       ├── ci.yml               # checks the code on every push and pull request
│       └── deploy-pages.yml     # publishes to GitHub Pages
├── docs/
│   └── capa.webp
├── ferramentas/
│   └── copy-assets.mjs          # copies the dependencies to public/assets/vendor/
├── integracoes/
│   └── roteador-404.mjs         # local server with clean URLs and 404
├── public/                      # copied as is to the site
│   ├── assets/
│   │   └── js/                  # application modules
│   │       ├── assessment.js
│   │       ├── constants.js
│   │       ├── home.js
│   │       ├── main.js
│   │       ├── new-workout.js
│   │       ├── pdf.js
│   │       ├── storage.js
│   │       ├── theme.js
│   │       ├── utils.js
│   │       └── workout-editor.js
│   └── favicon.ico
├── src/
│   ├── layouts/
│   │   └── Base.astro           # <head>, header and scripts of every screen
│   ├── pages/
│   │   ├── 404.astro            # GitHub Pages error page
│   │   ├── avaliacao.astro      # T04: physical assessment
│   │   ├── editor-treino.astro  # T03: workout editor
│   │   ├── index.astro          # T01: main screen
│   │   └── novo-treino.astro    # T02: initial workout data
│   └── styles/
│       └── site.css             # application styles
├── .dockerignore
├── .editorconfig
├── .gitattributes
├── .gitignore
├── .prettierignore
├── .prettierrc.json
├── astro.config.mjs             # site address and /PDFit base
├── DESIGN.md                    # tokens, screens and interface decisions
├── Dockerfile                   # Docker image
├── en.md
├── eslint.config.mjs
├── LICENSE
├── nginx.conf                   # server of the Docker image
├── package-lock.json
├── package.json
└── README.md                    # this README in Portuguese
```

## Release history

There are no published releases yet. Every change is in the [commit history](https://github.com/davi-furtado/PDFit/commits/main).

## Contributing

Found a bug or have an idea? Open an [issue](https://github.com/davi-furtado/PDFit/issues). To send a change:

1. [Fork](https://github.com/davi-furtado/PDFit/fork) the repository.
2. Create a branch: `git checkout -b my-change`.
3. Commit your change: `git commit -m "Describe the change"`.
4. Push the branch: `git push origin my-change`.
5. Open a pull request.

Before sending, run `npm run check`.

## Authors

- [Davi Reis Furtado](https://github.com/davi-furtado)

## License

Distributed under the MIT license. See the [LICENSE](LICENSE) file.
