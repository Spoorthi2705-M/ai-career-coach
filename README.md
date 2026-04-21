# 🚀 AI Career Coach – Resume Analyzer

## 📌 Overview

AI Career Coach is a smart resume analysis web application that evaluates resumes and provides actionable feedback.
It supports both **text-based PDFs and scanned/image resumes**, making it more robust than typical resume analyzers.

---

## 🎯 Features

* 📄 Upload resume (PDF)
* 🧠 Extract text from:

  * Normal PDFs
  * Canva resumes
  * Scanned/image resumes (OCR)
* 📊 Resume scoring system
* ✅ Skills detection
* ❗ Missing skills identification
* 💡 Improvement suggestions
* ⚡ Fast and offline processing (no external API required)

---

## 🏗️ Tech Stack

### Frontend

* React.js
* CSS
* Axios

### Backend

* Node.js
* Express.js
* Multer (file upload)
* pdf-parse (PDF text extraction)
* Tesseract.js (OCR)
* Poppler (PDF → Image conversion)

---

## ⚙️ How It Works

1. User uploads a resume (PDF)
2. Backend processes the file:

   * Extracts text using **pdf-parse**
   * If text fails → uses **OCR (Tesseract)**
3. Extracted text is cleaned and analyzed
4. System detects:

   * Skills
   * Missing skills
   * Resume score
5. Results are sent back to frontend and displayed

---

## 🔥 Unique Features

* ✅ Works with **all types of resumes**
* 🧠 OCR-based fallback system
* ⚡ No dependency on paid APIs
* 💻 Runs completely locally
* 🔄 Hybrid processing (PDF + OCR)

---

## 📂 Project Structure

```
ai-career-coach/
│
├── backend/
│   ├── server.js
│   ├── uploads/
│   ├── converted/
│
├── frontend/
│   ├── src/
│   ├── public/
│
├── .gitignore
├── README.md
```

---

## 🚀 Installation & Setup

### 1️⃣ Clone the repository

```
git clone https://github.com/Spoorthi2705-M/ai-career-coach.git
cd ai-career-coach
```

---

### 2️⃣ Backend setup

```
cd backend
npm install
node server.js
```

---

### 3️⃣ Frontend setup

```
cd frontend
npm install
npm start
```

---

## 🧪 Usage

1. Open browser:

```
http://localhost:3000
```

2. Upload your resume
3. Get instant analysis 📊

---

## 🔐 Environment Variables

Create `.env` file in backend:

```
HF_API_KEY=your_api_key_here
```

> Note: `.env` is ignored for security reasons.

---

## 💡 Future Improvements

* 🤖 Integrate real AI (OpenAI / LLM)
* 📊 ATS compatibility scoring
* 💼 Job-role based analysis
* 📄 Resume rewriting suggestions
* 🌐 Deploy to cloud

---

## 👩‍💻 Author

**Spoorthi M**
B.Tech – Artificial Intelligence & Data Science

---

