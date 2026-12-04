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

The new articles use section headings and readable paragraphs. Existing articles and their content are preserved. The site footer includes direct email, GitHub and LinkedIn links.

## Important before public deployment
This is still a frontend prototype, not production-secure authentication. The demo password is visible in the client bundle and browser storage is local to one browser. Posts created here will NOT automatically appear for other visitors or on another device.

The article like button remembers a like only in the visitor's current browser. It does not create a shared public like count.

For a real public blog, connect Supabase:
1. Create a Supabase project.
2. Enable Supabase Auth and create your admin user.
3. Create a `posts` table with row-level security (public can read published posts; only authenticated admin can insert/update/delete).
4. Create a likes table with suitable policies if you want shared like counts.
5. Add Supabase Storage for cover images.
6. Replace the demo login and localStorage data layer with Supabase Auth/Database/Storage.

Do not deploy the demo password as if it were secure. 
