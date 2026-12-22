# Assignment 2 — Student Information Management Portal

An institutional student directory portal for Techno India University built with React props and reusable card components.

## Live Demo
- **Deployment:** https://debanjan-ti.github.io/assignment-02-student-portal/
- **Repository:** https://github.com/debanjan-ti/assignment-02-student-portal

## Features
- All student and portal metadata passed cleanly through **Props** (`App` → `Header`, `StudentList`, `StudentCard`, `Footer`)
- Displays Name, Roll Number, Department, Section, Semester, CGPA, and generated offline SVG portrait avatar
- Summary statistics strip (total students, departments, average CGPA, highest CGPA)
- CGPA sorting controls (**Default**, **High → Low** with rank badges, **Low → High**)
- Academic standing badges and visual CGPA progress meters

## Tech Stack
- React 18 (JSX)
- Vite 6
- External CSS3

## Run Locally
```bash
npm install
npm run dev
```

Build for production:
```bash
npm run build
```

## Project Structure
```text
src/
├── components/
│   ├── Header.jsx
│   ├── StudentList.jsx
│   ├── StudentCard.jsx
│   └── Footer.jsx
├── data/students.js
├── styles/portal.css
├── App.jsx
└── main.jsx
```
