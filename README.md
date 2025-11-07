# 🏥 Find Nearby Ambulances and Doctors  
### JOIN Coding Challenge — Full Stack App (Frontend: React + Backend: Node.js + SQLite)

<img src="illustration.jpeg" width="100%" alt="Find Near By Ambulances or Doctors">

---

## 🧩 Overview

This is a full-stack web application that helps users find nearby **ambulances** and **doctors**.  
It provides CRUD operations, pagination, and statistics about available services.

The project is divided into two main parts:

- **Frontend:** React + TypeScript + TailwindCSS  
- **Backend:** Node.js + Express + SQLite

---

## 🚀 Features

✅ Add, edit, update, and delete ambulances or doctors  
✅ View a list of all ambulances and doctors  
✅ Pagination (10 records per page)  
✅ Display total count of ambulances and doctors  
✅ Display title, description, location, and optional image for each record  
✅ Loading, error, and empty states  

---

## 🧠 Tech Stack

### Frontend
- React (with Vite)
- TypeScript
- Tailwind CSS
- Axios for API calls

### Backend
- Node.js
- Express.js
- SQLite (with better-sqlite3 or sqlite3)
- CORS enabled
- RESTful API design

---

## 🗂 Project Structure

project-root/
│
├── frontend/ # React + Vite + Tailwind frontend
│ ├── src/
│ ├── package.json
│ └── vite.config.ts
│
├── backend/ # Express + SQLite backend
│ ├── src/
│ ├── database.db
│ ├── package.json
│ └── server.ts
│
├── package.json # (optional) root-level file to run both frontend & backend
├── .gitignore
└── README.md


---
##

## ⚙️ Setup Instructions

### 1. Clone the Repository

-```bash
-git clone https://github.com/SHOOTSTA/fullstack-coding-challenge
-cd fullstack-coding-challenge

### 2. Run the project
-```bash
- npm run install:all
- npm run seed (run seed)
- npm run dev

- frontend url - http://localhost:5173/
- backend url - http://localhost:5000