🚀 Dynamic Portfolio Generator
📌 Overview

This project is a React-based Dynamic Portfolio Generator that allows users to:

Select from two portfolio templates

Fill out a multi-section form

View their details in a profile card

Generate a complete portfolio page dynamically

It demonstrates skills in React, state management, API integration, UI components, and reusable templates.

🎯 Features

Template Selection – Choose from multiple portfolio designs

Multi-Section Form – Fill out personal and professional details

Profile Card Display – Shows a quick overview of the user

Dynamic Portfolio Page – Generates a full portfolio with sections:

Hero

About Me

Skills

Services

Portfolio

Testimonials

Blog (optional)

Contact

Edit Profile – Update user details anytime

Filter by Skills/Role

API Integration – Data is saved/retrieved via GET & POST APIs (MockAPI/json-server/Express backend)

🛠️ Tech Stack

Frontend: React, Tailwind CSS

State Management: React Hooks / Context

Backend (Mock): json-server / MockAPI / Express

Deployment: Netlify / Vercel (optional)

📂 Project Structure
/src  
  ├── components/      # Reusable UI components  
  ├── pages/           # Form, Profile Card, Portfolio Page  
  ├── templates/       # Portfolio templates  
  ├── api/             # API integration (GET/POST)  
  └── App.jsx          # Main entry point

⚡ API Endpoints

GET /api/portfolios → Fetch all portfolio data

POST /api/portfolios → Submit new portfolio data

(You can use MockAPI/json-server to simulate backend.)

📸 Screenshots

(Add screenshots inside a /screenshots folder and embed them here)

Template Selection Page

Profile Card Example

Generated Portfolio Page

▶️ Getting Started
1️⃣ cd portfolio-generator

2️⃣ Install dependencies
npm install

3️⃣ Start backend (if using json-server)
npx json-server --watch db.json --port 5000

4️⃣ Run frontend
npm run dev