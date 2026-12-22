 <div align="center">

# ragunath Suresh

### A Personal Journal. A Journey in Progress 

**Stories about life after college, finding a career, learning technology, and everything in between.**

[![Live Website](https://img.shields.io/badge/Live%20Website-Visit%20Journal-9C8B70?style=for-the-badge)](https://ragu-journeydoc.netlify.app/)
[![GitHub](https://img.shields.io/badge/GitHub-Source%20Code-181717?style=for-the-badge&logo=github)](https://github.com/Ragunathapoorva/personal-blog)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

<br/>

<img src="https://readme-typing-svg.demolab.com?font=Playfair+Display&weight=500&size=22&pause=1200&color=B8A98E&center=true&vCenter=true&width=650&lines=Life+after+college.;Stories+from+the+job+search.;Learning%2C+building%2C+and+growing.;A+personal+journal%2C+written+honestly." alt="Animated journal tagline"/>

<br/>

*A quiet corner of the internet to document the journey from campus to what comes next.*

</div>

---

## About the Project

**ragunath.** is a personal publishing platform and digital journal created to document my journey from being a college graduate to becoming a professional.

Life after graduation comes with new experiences, uncertainty, opportunities, challenges, and lessons. This website is where I document those moments in my own words.

The journal covers topics such as:

- Life after college and the fresher experience.
- Job searching, interviews, and career decisions.
- Software development and technology.
- Artificial Intelligence and learning.
- Personal experiences and lessons.
- Moving from a hometown to a professional city.

The goal is simple: document the journey honestly, share useful experiences, and create a space where other freshers can relate.

## Live Website

<div align="center">

### [Explore the Personal Journal](https://ragu-journeydoc.netlify.app/)

Read the stories and follow the journey.

**No reader account or sign-up required.**

</div>

---

## Screenshots

### Homepage

The homepage introduces the journal, presents the personal story, and displays the latest published articles.

![Personal Blog Homepage](src/assets/main.png.png)

### Article Page

A focused reading experience with article details, cover images, and long-form content.

![Personal Blog Article Page](src/assets/mainPage.png.png)

### Writing Experience

A look at the journal's writing and publishing interface.

![Personal Blog Writing Interface](src/assets/writing.png)

---

## Features

### 1. Personal Journal Homepage

- Minimal editorial-style design.
- Personal introduction and background.
- Featured journal section.
- Recent published stories.
- Responsive navigation.
- Smooth scrolling and interactive elements.

### 2. Article Reading Experience

- Individual article pages.
- Dynamic article routing.
- Article title, category, date, and reading time.
- Cover images and descriptions.
- Structured long-form content.
- Navigation back to the journal.
- Like button for individual stories.

### 3. Admin Dashboard

A browser-based content management prototype for managing journal entries.

- Admin login screen.
- Create new stories.
- Edit existing stories.
- Delete stories.
- Publish articles.
- Save articles as drafts.
- Search stories by title and category.
- View published and draft counts.

### 4. Story Editor

Write and manage articles through a dedicated editor.

- Story title.
- Short introduction.
- Article content.
- Category selection.
- Cover image URL.
- Image description.
- Draft or published visibility.
- Automatic reading-time calculation.

### 5. Browser-Based Storage

The current implementation uses browser storage:

- `localStorage` stores journal posts.
- `sessionStorage` maintains the demo admin session.
- Like preferences are stored locally.
- No database or backend API is currently required.

**Important:** Admin-created or edited stories are stored only in the browser where they are created. They are not automatically synchronized across devices or visitors.

### 6. Responsive Design

- Desktop-friendly editorial layout.
- Mobile navigation menu.
- Responsive article layouts.
- Flexible images and typography.
- Touch-friendly controls.

### 7. Personal Branding

The website includes:

- Personal identity and introduction.
- GitHub profile link.
- LinkedIn profile link.
- Email contact.
- Consistent typography and visual identity.

---

## How the Website Works

```mermaid
flowchart TD
    A["Open Personal Journal"] --> B["Homepage"]
    B --> C["Explore Published Stories"]
    C --> D["Open an Article"]
    D --> E["Read the Story"]
    E --> F["Like the Article"]
    B --> G["About Section"]
    G --> H["Personal Background"]
    B --> I["Admin Area"]
    I --> J["Demo Login"]
    J --> K["Admin Dashboard"]
    K --> L["Create / Edit / Delete"]
    L --> M["Save to Browser Storage"]
```

---

## Technology Stack

| Technology | Purpose |
|---|---|
| React 18 | Component-based user interface |
| Vite 6 | Development server and build tool |
| JavaScript ES6+ | Application logic |
| React Router DOM | Page navigation and dynamic routes |
| CSS3 | Styling and responsive layouts |
| Lucide React | Interface icons |
| LocalStorage | Browser-based post persistence |
| SessionStorage | Demo admin session |
| Google Fonts | DM Sans and Playfair Display |
| Netlify | Static website hosting |

---

## Project Structure

```text
personal-blog/
│
├── public/
│   ├── favicon.ico
│   └── images/
│
├── src/
│   ├── assets/
│   │   ├── main.png.png
│   │   ├── mainPage.png.png
│   │   ├── writing.png
│   │   └── ima.jpeg
│   │
│   ├── components/
│   │   └── Reusable UI components
│   │
│   ├── data/
│   │   └── posts.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
├── LICENSE
└── README.md
```

---

## Run Locally

Want to explore the source code or make improvements? Follow these steps.

### Prerequisites

- Node.js
- npm
- Git
- Visual Studio Code (recommended)

### 1. Clone the repository

```bash
git clone https://github.com/Ragunathapoorva/personal-blog.git
```

### 2. Navigate to the project

```bash
cd personal-blog
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open in your browser

Visit the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

The application is now running locally.

---

## Available Scripts

| Command | Description |
|---|---|
| `npm install` | Install project dependencies |
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run preview` | Preview production build locally |

---

## Admin Dashboard

The project includes a prototype admin dashboard.

### Admin features

1. Open the admin login page.
2. Enter the demo password configured in the source code.
3. Access the dashboard.
4. Create, edit, publish, or delete stories.
5. Save drafts for later.
6. Search existing stories.

**Security note:** The current admin login is a frontend-only demonstration. Its password is present in client-side JavaScript and is not secure authentication. Browser storage is also local to the current browser. Do not use this prototype to protect sensitive content or deploy it as a production CMS.

### Future backend integration

A future version could use Supabase or another backend service for:

- Secure authentication.
- Database-backed article storage.
- Cross-device synchronization.
- Image uploads.
- Server-side access control.
- Reliable publishing workflows.

---

## Published Stories

The journal documents real experiences and reflections around the transition from college to professional life.

Some of the published topics include:

1. **Life after college: the days between graduation and my first job.**  
   Reflections on graduation, preparation, applications, and first experiences in Bengaluru.

2. **Why I rejected a 4 LPA Machine Learning Engineer offer as a fresher.**  
   A personal account of evaluating employment conditions and making a career decision.

3. **2,500 Applications, 4,000 Connections, and Radio Silence: My Job Hunt in the Off-Season.**  
   Thoughts on job searching, hiring cycles, patience, and persistence.

4. **You Can’t Cram for a Tech Career: Why Two Focused Hours Beat a One-Day Marathon.**  
   Reflections on consistent learning and building technical skills.

5. **I’m Documenting the Job Hunt in Public. Here’s Why.**  
   Why sharing experiences can help other freshers.

6. **AI Is Becoming Part of the Basics: A Fresher’s Guide to Learning It Without the Hype.**  
   Thoughts on understanding AI and learning it practically.

More stories will be added as the journey continues.

---

## Design Philosophy

The journal follows a minimal editorial design rather than a conventional blog template.

The visual direction focuses on:

- Dark, warm backgrounds.
- Muted neutral colours.
- Serif typography for storytelling.
- Clean sans-serif typography for readability.
- Large editorial headlines.
- Comfortable reading spaces.
- Subtle hover interactions.
- Responsive layouts.

### Typography

| Font | Usage |
|---|---|
| Playfair Display | Editorial headings and titles |
| DM Sans | Body text, navigation, and interface |

---

## Privacy and Limitations

- Readers can access public stories without creating an account.
- No LinkedIn authentication is involved.
- No backend database is currently connected.
- Admin changes are saved in the current browser only.
- The demo admin authentication is not suitable for production security.
- Article likes are stored locally and are not shared between visitors.
- Images and Google Fonts may load from external services.

---

## Roadmap

Planned improvements for future versions:

- [ ] Integrate Supabase for backend storage.
- [ ] Implement secure admin authentication.
- [ ] Add cloud-based article publishing.
- [ ] Add image upload functionality.
- [ ] Add article search and filtering for readers.
- [ ] Add article categories and archives.
- [ ] Improve SEO and social sharing metadata.
- [ ] Add reading progress indicators.
- [ ] Add newsletter subscription.
- [ ] Improve accessibility and performance.
- [ ] Add analytics for published articles.

---

## Contributing

This project is primarily a personal journal, but suggestions and improvements are welcome.

If you would like to contribute:

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Test the application locally.
5. Commit your changes.
6. Open a Pull Request.

```bash
git checkout -b feature/your-feature

git add .

git commit -m "feat: describe your changes"

git push origin feature/your-feature
```

---

## License

This project is licensed under the **MIT License**.

See the [LICENSE](LICENSE) file for more information.

---

## Connect

<div align="center">

### Ragunath S

Aspiring Software Developer | Full Stack Developer | AI/ML Enthusiast

[GitHub](https://github.com/Ragunathapoorva) · [LinkedIn](https://www.linkedin.com/in/ragunath-suresh-8b586b268/) · [Email](mailto:ragunathsuresh2004@gmail.com)

</div>

---

<div align="center">

### Every journey has a story. This is mine.

**Thanks for stopping by and reading.**

[Visit the Journal](https://ragu-journeydoc.netlify.app/) · [Explore the Repository](https://github.com/Ragunathapoorva/personal-blog)

</div>
