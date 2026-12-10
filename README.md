# holbertonschool-agentic_ai

Projects from the **Agentic AI Developer** Bachelor at Holberton School Bordeaux.

## Front-end Frameworks: React

A responsive landing page about **Agentic AI**, built with React, Vite and Tailwind CSS.

The same interface is also adapted to other front-end frameworks (Vue.js, Svelte) to compare their approaches.

**Live demo:** [pawnee33.github.io/holbertonschool-agentic_ai/front_end-frameworks/react](https://pawnee33.github.io/holbertonschool-agentic_ai/front_end-frameworks/react/)

### Tech stack

- [React](https://react.dev/) with [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/) and [Bootstrap Icons](https://icons.getbootstrap.com/)
- [ESLint](https://eslint.org/)
- [GitHub Pages](https://pages.github.com/) with [gh-pages](https://www.npmjs.com/package/gh-pages)

### Features

- **Header**: fixed navigation with anchor links
- **Hero**: introduction, call-to-action links and key stats
- **About**: Traditional AI vs Agentic AI comparison and steps rendered from data
- **Features**: reusable feature cards rendered from data
- **Insights**: data loaded asynchronously through a service layer (`useState`, `useEffect`, `async` / `await`)
- **Contact**: controlled form with frontend validation, dynamic styling and simulated submission
- **Footer**: brand, social links, internal and external navigation, dynamic copyright year
- Reusable UI components (`Button`, `SectionBadge`, `SectionTitle`, `Brand`, `SocialLink`) and cards (`StatCard`, `FeatureCard`, `InsightCard`) configured through props
- Responsive, mobile-first layout using semantic HTML

### Project structure

```
front_end-frameworks/react/
├── public/
├── src/
│   ├── components/
│   │   ├── cards/
│   │   ├── layout/
│   │   ├── sections/
│   │   └── ui/
│   ├── data/
│   ├── services/
│   ├── global.css
│   ├── App.jsx
│   └── main.jsx
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

### Getting started

```bash
cd front_end-frameworks/react
npm install
npm run dev
```

The app runs on [http://localhost:3000](http://localhost:3000).

### Project setup (from scratch)

Commands used to create and configure the project:

```bash
# 1. Create the React project with Vite (React + JavaScript)
cd front_end-frameworks
npm create vite@latest react -- --template react
cd react
npm install

# 2. Tailwind CSS (v4) and its Vite plugin
npm install tailwindcss @tailwindcss/vite

# 3. Icons
npm install lucide-react bootstrap-icons

# 4. ESLint (interactive setup: JavaScript, problems, esm, React, no TypeScript, browser)
npm init @eslint/config@latest

# 5. GitHub Pages deployment
npm install -D gh-pages
```

Then configure:

- `vite.config.js`: `react()` and `tailwindcss()` plugins, `server: { host: "0.0.0.0", port: 3000 }`, `base: "./"`
- `src/global.css`: `@import "tailwindcss";`
- `src/main.jsx`: import `./global.css` and `bootstrap-icons/font/bootstrap-icons.css`
- `eslint.config.js`: ignore the build folder with `globalIgnores(["dist"])`
- `package.json`: add the `fix` and `deploy` scripts (see below)
- `index.html`: `<title>`, `<meta name="description">` and favicons (in `public/`)

### Scripts

| Command           | Description                                   |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Start the development server (port 3000)      |
| `npm run build`   | Build the production version into `dist/`     |
| `npm run preview` | Preview the production build (port 8080)      |
| `npm run lint`    | Check the code with ESLint                    |
| `npm run fix`     | Fix ESLint issues automatically when possible |
| `npm run deploy`  | Build and deploy to GitHub Pages              |

### Deployment

The project is deployed to the `gh-pages` branch, in the `front_end-frameworks/react` subfolder, so that other framework versions can be added without overwriting it:

```bash
npm run deploy
```

## Front-end Frameworks: Vue.js

A responsive landing page about **Agentic AI**, migrated from React to Vue.js with Vite and Tailwind CSS.

It recreates the React version of the same interface to compare how both frameworks solve similar problems.

**Live demo:** [pawnee33.github.io/holbertonschool-agentic_ai/front_end-frameworks/vue](https://pawnee33.github.io/holbertonschool-agentic_ai/front_end-frameworks/vue/)

### Tech stack

- [Vue 3](https://vuejs.org/) with [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide Vue](https://lucide.dev/) (`lucide-vue-next`) and [Bootstrap Icons](https://icons.getbootstrap.com/)
- [ESLint](https://eslint.org/) with `eslint-plugin-vue`
- [GitHub Pages](https://pages.github.com/) with [gh-pages](https://www.npmjs.com/package/gh-pages)

### Project structure

```
front_end-frameworks/vue/
├── public/
├── src/
│   ├── components/
│   ├── data/
│   ├── services/
│   ├── App.vue
│   ├── global.css
│   └── main.js
├── comparison.md
├── eslint.config.js
├── index.html
├── jsconfig.json
├── package.json
└── vite.config.js
```

### Getting started

```bash
cd front_end-frameworks/vue
npm install
npm run dev
```

The app runs on [http://localhost:3000](http://localhost:3000).

### Project setup (from scratch)

```bash
# 1. Create the Vue project (JavaScript, Linter enabled, blank project)
cd front_end-frameworks
npm create vue@latest
cd vue
npm install

# 2. Tailwind CSS (v4) and its Vite plugin
npm install tailwindcss @tailwindcss/vite

# 3. Icons
npm install lucide-vue-next bootstrap-icons

# 4. GitHub Pages deployment
npm install -D gh-pages
```

Then configure:

- `vite.config.js`: `vue()` and `tailwindcss()` plugins, `server: { host: "0.0.0.0", port: 3000 }`, `base: "./"`
- `src/global.css`: `@import "tailwindcss";`
- `src/main.js`: import `./global.css` and `bootstrap-icons/font/bootstrap-icons.css`
- `package.json`: `lint`, `fix` and `deploy` scripts
- `index.html`: title, description and favicons (in `public/`)

### Scripts

| Command           | Description                                   |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Start the development server (port 3000)      |
| `npm run build`   | Build the production version into `dist/`     |
| `npm run preview` | Preview the production build                  |
| `npm run lint`    | Check the code with ESLint                    |
| `npm run fix`     | Fix ESLint issues automatically when possible |
| `npm run deploy`  | Build and deploy to GitHub Pages              |

### Deployment

The project is deployed to the `gh-pages` branch, in the `front_end-frameworks/vue` subfolder, so it does not overwrite the React version:

```bash
npm run deploy
```

## Front-end Frameworks: Svelte

A responsive landing page about **Agentic AI**, migrated from React to Svelte with Vite and Tailwind CSS.

It recreates the React and Vue.js versions of the same interface to compare how the three frameworks solve similar problems.

**Live demo:** [pawnee33.github.io/holbertonschool-agentic_ai/front_end-frameworks/svelte](https://pawnee33.github.io/holbertonschool-agentic_ai/front_end-frameworks/svelte/)

### Tech stack

- [Svelte 5](https://svelte.dev/) with [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide Svelte](https://lucide.dev/) (`@lucide/svelte`) and [Bootstrap Icons](https://icons.getbootstrap.com/)
- [ESLint](https://eslint.org/) with `eslint-plugin-svelte`
- [GitHub Pages](https://pages.github.com/) with [gh-pages](https://www.npmjs.com/package/gh-pages)

### Project structure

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

### Getting started

```bash
cd front_end-frameworks/svelte
npm install
npm run dev
```

The app runs on [http://localhost:3000](http://localhost:3000).

### Project setup (from scratch)

```bash
## 1. Create the Svelte project (JavaScript variant)
cd front_end-frameworks
npm create vite@latest svelte -- --template svelte
cd svelte
npm install

## 2. Tailwind CSS (v4) and its Vite plugin, icons
npm install tailwindcss @tailwindcss/vite @lucide/svelte bootstrap-icons

## 3. Linting and GitHub Pages deployment
npm install -D eslint @eslint/js eslint-plugin-svelte globals gh-pages
```

Then configure:

- `vite.config.js`: `svelte()` and `tailwindcss()` plugins, `server: { host: "0.0.0.0", port: 3000 }`, `base: "./"`
- `eslint.config.js`: recommended JavaScript and Svelte rules, double quotes and semicolons
- `src/global.css`: `@import "tailwindcss";`
- `src/main.js`: import `./global.css` and `bootstrap-icons/font/bootstrap-icons.css`, then `mount(App, ...)`
- `package.json`: `lint`, `fix`, `test` and `deploy` scripts
- `index.html`: title, description and favicons (in `public/`)

### Scripts

| Command           | Description                                   |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Start the development server (port 3000)      |
| `npm run build`   | Build the production version into `dist/`     |
| `npm run preview` | Preview the production build                  |
| `npm run lint`    | Check the code with ESLint                    |
| `npm run fix`     | Fix ESLint issues automatically when possible |
| `npm run test`    | Run the linter and the production build       |
| `npm run deploy`  | Build and deploy to GitHub Pages              |

### Deployment

The project is deployed to the `gh-pages` branch, in the `front_end-frameworks/svelte` subfolder, so it does not overwrite the React and Vue.js versions:

```bash
npm run deploy
```

## Author

**Pawnee Defize** : [GitHub](https://github.com/Pawnee33)
