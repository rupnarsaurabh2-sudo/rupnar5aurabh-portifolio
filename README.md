# Saurav Rupnar — Portfolio

React + Vite portfolio, deployed on Vercel.

## Structure

```
├── index.html              # entry HTML, mounts React app
├── src/
│   ├── main.jsx             # React entry point
│   ├── App.jsx               # assembles all sections
│   ├── index.css             # all styling
│   ├── data/
│   │   ├── profile.json      # your name, email, socials, resume link, bio, skills
│   │   └── projects.json     # your project cards (name, tag, link)
│   └── components/
│       ├── Navbar.jsx
│       ├── DotNav.jsx
│       ├── Hero.jsx
│       ├── About.jsx
│       ├── Projects.jsx
│       └── Contact.jsx
```

## To edit content

- **Email / resume link / socials / bio / skills** → edit `src/data/profile.json`
- **Projects** → edit `src/data/projects.json`
- **Design/colors/layout** → edit `src/index.css`
- **Section structure** → edit the relevant file in `src/components/`

## Local development (optional)

```
npm install
npm run dev
```

## Deployment

Push to GitHub, import the repo in Vercel. Vercel auto-detects Vite and builds it —
no manual configuration needed.
