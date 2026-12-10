# Front-end Frameworks: Svelte

A responsive landing page about **Agentic AI**, migrated from React to Svelte with Vite and Tailwind CSS.

This project is part of the **Agentic AI Developer** Bachelor at Holberton School Bordeaux. It recreates the React and Vue.js versions of the same interface to compare how the three frameworks solve similar problems.

**Live demo:** [pawnee33.github.io/holbertonschool-agentic_ai/front_end-frameworks/svelte](https://pawnee33.github.io/holbertonschool-agentic_ai/front_end-frameworks/svelte/)

## Tech stack

- [Svelte 5](https://svelte.dev/) with [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide Svelte](https://lucide.dev/) (`@lucide/svelte`) and [Bootstrap Icons](https://icons.getbootstrap.com/)
- [ESLint](https://eslint.org/) with `eslint-plugin-svelte`
- [GitHub Pages](https://pages.github.com/) with [gh-pages](https://www.npmjs.com/package/gh-pages)

## Project structure

```
front_end-frameworks/svelte/
├── public/
├── src/
│   ├── App.svelte
│   ├── global.css
│   └── main.js
├── eslint.config.js
├── index.html
├── jsconfig.json
├── package.json
├── svelte.config.js
└── vite.config.js
```

## Getting started

```bash
cd front_end-frameworks/svelte
npm install
npm run dev
```

The app runs on [http://localhost:3000](http://localhost:3000).

## Project setup (from scratch)

```bash
# 1. Create the Svelte project (JavaScript variant)
cd front_end-frameworks
npm create vite@latest svelte -- --template svelte
cd svelte
npm install

# 2. Tailwind CSS (v4) and its Vite plugin, icons
npm install tailwindcss @tailwindcss/vite @lucide/svelte bootstrap-icons

# 3. Linting and GitHub Pages deployment
npm install -D eslint @eslint/js eslint-plugin-svelte globals gh-pages
```

Then configure:

- `vite.config.js`: `svelte()` and `tailwindcss()` plugins, `server: { host: "0.0.0.0", port: 3000 }`, `base: "./"`
- `eslint.config.js`: recommended JavaScript and Svelte rules, double quotes and semicolons
- `src/global.css`: `@import "tailwindcss";`
- `src/main.js`: import `./global.css` and `bootstrap-icons/font/bootstrap-icons.css`, then `mount(App, ...)`
- `package.json`: `lint`, `fix`, `test` and `deploy` scripts
- `index.html`: title, description and favicons (in `public/`)

## Scripts

| Command           | Description                                   |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Start the development server (port 3000)      |
| `npm run build`   | Build the production version into `dist/`     |
| `npm run preview` | Preview the production build                  |
| `npm run lint`    | Check the code with ESLint                    |
| `npm run fix`     | Fix ESLint issues automatically when possible |
| `npm run test`    | Run the linter and the production build       |
| `npm run deploy`  | Build and deploy to GitHub Pages              |

## Deployment

The project is deployed to the `gh-pages` branch, in the `front_end-frameworks/svelte` subfolder, so it does not overwrite the React and Vue.js versions:

```bash
npm run deploy
```

## Author

**Pawnee Defize** : [GitHub](https://github.com/Pawnee33)
