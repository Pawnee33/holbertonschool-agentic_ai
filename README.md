# holbertonschool-agentic_ai

Projects from the **Agentic AI Developer** Bachelor at Holberton School Bordeaux.

## Front-end Frameworks: React

A responsive landing page about **Agentic AI**, built with React, Vite and Tailwind CSS.

The same interface will later be adapted to other front-end frameworks (Vue, Svelte) to compare their approaches.

🔗 **Live demo:** [pawnee33.github.io/holbertonschool-agentic_ai/front_end-frameworks/react](https://pawnee33.github.io/holbertonschool-agentic_ai/front_end-frameworks/react/)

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

## Author

**Pawnee Defize** — [GitHub](https://github.com/Pawnee33)
