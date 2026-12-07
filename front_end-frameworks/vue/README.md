# Front-end Frameworks: Vue.js

A responsive landing page about **Agentic AI**, migrated from React to Vue.js with Vite and Tailwind CSS.

This project is part of the **Agentic AI Developer** Bachelor at Holberton School Bordeaux. It recreates the React version of the same interface to compare how both frameworks solve similar problems.

🔗 **Live demo:** [pawnee33.github.io/holbertonschool-agentic_ai/front_end-frameworks/vue](https://pawnee33.github.io/holbertonschool-agentic_ai/front_end-frameworks/vue/)

## Tech stack

- [Vue 3](https://vuejs.org/) with [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide Vue](https://lucide.dev/) (`lucide-vue-next`) and [Bootstrap Icons](https://icons.getbootstrap.com/)
- [ESLint](https://eslint.org/) with `eslint-plugin-vue`
- [GitHub Pages](https://pages.github.com/) with [gh-pages](https://www.npmjs.com/package/gh-pages)

## Project structure

```
front_end-frameworks/vue/
├── public/
├── src/
│   ├── App.vue
│   ├── global.css
│   └── main.js
├── eslint.config.js
├── index.html
├── jsconfig.json
├── package.json
└── vite.config.js
```

## Getting started

```bash
cd front_end-frameworks/vue
npm install
npm run dev
```

The app runs on [http://localhost:3000](http://localhost:3000).

## Project setup (from scratch)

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

## Scripts

| Command           | Description                                   |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Start the development server (port 3000)      |
| `npm run build`   | Build the production version into `dist/`     |
| `npm run preview` | Preview the production build                  |
| `npm run lint`    | Check the code with ESLint                    |
| `npm run fix`     | Fix ESLint issues automatically when possible |
| `npm run deploy`  | Build and deploy to GitHub Pages              |

## Deployment

The project is deployed to the `gh-pages` branch, in the `front_end-frameworks/vue` subfolder, so it does not overwrite the React version:

```bash
npm run deploy
```

## Author

**Pawnee Defize** : [GitHub](https://github.com/Pawnee33)
