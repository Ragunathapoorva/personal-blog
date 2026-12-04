# Ragunath.S - documentary

### A fresher personal journal and blog of journey from campus to what comes next!
A personal space to document the journey, share experiences, and explore ideas. rRagunath.S is a personal publishing platform built to document life after graduation, the journey from fresher to professional, software development experiences, AI projects, career lessons, and the technologies shaping the future.
The platform combines a minimal editorial design with a comfortable reading experience, making every article feel like a page from a personal journal.
A React + Vite personal blog for Ragunath's real experiences after college, job searching, learning technology and finding his way into the professional world.



## Screenshots

### Homepage

![Homepage](src/assets/main.png.png)

### Article Page

![Article Page](src/assets/mainPage.png.png)

### Writing Blogs

![Writing Blogs](src/assets/writing.png)
### Homepage
![Homepage](src/assets/main.png.png)

### Article Page
![Article](src/assets/mainPage.png.png)

### writing blogs View
![blogs](src/assets/writing.png)

### structure of the web 
```
ragunath-personal-journal/
│
├── public/
│   ├── favicon.ico
│   └── images/
│
├── src/
│   ├── assets/
│   │   ├── main.png.png
│   │   ├── mainPage.png.png
│   │   └── writing.png
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── BlogCard.jsx
│   │   └── ...
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Article.jsx
│   │   └── ...
│   │
│   ├── data/
│   │   └── posts.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```
## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Admin prototype
- Visit `/admin/login`.
- Demo password: `journal2026`.
- Create, edit, delete, publish and save draft stories.
- Posts are saved in this browser's `localStorage`.

## Published stories
The journal includes the original two articles, followed by four new long-form stories:
1. Life after college: the days between graduation and my first job.
2. Why I rejected a 4 LPA Machine Learning Engineer offer as a fresher.
3. 2,500 Applications, 4,000 Connections, and Radio Silence: My Job Hunt in the Off-Season.
4. You Can’t Cram for a Tech Career: Why Two Focused Hours Beat a One-Day Marathon.
5. I’m Documenting the Job Hunt in Public. Here’s Why.
6. AI Is Becoming Part of the Basics: A Fresher’s Guide to Learning It Without the Hype.

### ------------------------thank you for visiting----------------------
6. Replace the demo login and localStorage data layer with Supabase Auth/Database/Storage.

Do not deploy the demo password as if it were secure. 
