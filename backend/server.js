require("dotenv").config();

const express = require("express");
const multer = require("multer");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const pdfParse = require("pdf-parse");
const Tesseract = require("tesseract.js");
const poppler = require("pdf-poppler");

const app = express();
app.use(cors());
app.use(express.json());

// 📂 Folders
const uploadDir = path.join(__dirname, "uploads");
const convertedDir = path.join(__dirname, "converted");

if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);
if (!fs.existsSync(convertedDir)) fs.mkdirSync(convertedDir);

// 📂 Multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname.replace(/\s+/g, "_"))
});

const upload = multer({ storage });

// 🧠 Simple AI logic (REAL dynamic)
function analyzeResume(text) {
  text = text.toLowerCase();

  const skillsList = [
    "javascript", "react", "node", "python", "java",
    "html", "css", "sql", "mongodb", "express",
    "docker", "aws", "azure", "git", "c++"
  ];

  let foundSkills = skillsList.filter(skill => text.includes(skill));

  let score = Math.min(100, 40 + foundSkills.length * 8);

  let missingSkills = skillsList.filter(s => !foundSkills.includes(s)).slice(0, 3);

  return {
    score,
    summary: score > 80
      ? "Strong resume with good technical skills."
      : "Resume needs improvement in technical skills and clarity.",
    skills: foundSkills,
    missingSkills,
    suggestions: [
      "Add measurable achievements",
      "Include more real-world projects",
      "Improve formatting",
      "Add GitHub/portfolio links"
    ]
  };
}

// 🚀 Upload API
app.post("/upload", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) {
      return res.json({ message: "❌ No file uploaded", result: null });
    }

    const filePath = req.file.path;
    let text = "";

    // 📄 STEP 1: PDF PARSE
    try {
      const buffer = fs.readFileSync(filePath);
      const pdfData = await pdfParse(buffer);
      text = pdfData.text;
    } catch {
      console.log("⚠️ PDF parse failed");
    }

    // 🔍 STEP 2: OCR fallback
    if (!text || text.trim().length < 100) {
      console.log("⚡ OCR running...");

      await poppler.convert(filePath, {
        format: "png",
        out_dir: convertedDir,
        out_prefix: "page",
        page: 1
      });

      const imgPath = path.join(convertedDir, "page-1.png");
      const result = await Tesseract.recognize(imgPath, "eng");
      text = result.data.text;
    }

    if (!text || text.trim().length < 30) {
      return res.json({ message: "⚠️ Resume empty", result: null });
    }

    // 🧹 Clean text
    text = text.replace(/\s+/g, " ").trim();

    if (text.length > 1500) {
      text = text.substring(0, 1500);
    }

    console.log("📝 TEXT LENGTH:", text.length);

    // 🤖 REAL ANALYSIS (NO API)
    const result = analyzeResume(text);

    return res.json({
      message: "AI Analysis complete ✅",
      result
    });

  } catch (err) {
    console.log("🔥 ERROR:", err);

    return res.status(500).json({
      message: "❌ Upload failed",
      result: null
    });
  }
});

// 🚀 Start server
app.listen(5000, () => {
  console.log("🚀 Backend running on http://localhost:5000");
});