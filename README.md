# 🧠 Code Review Assistant

An **AI-powered automated code review platform** that analyzes uploaded source files for **readability**, **modularity**, and **potential bugs**, providing structured, actionable feedback.

This project demonstrates API design, mock LLM integration, and frontend-backend communication with a complete working demo.

---

## 🚀 Features

✅ Upload one or more source files through a clean React UI
✅ Real-time code analysis via Express.js backend
✅ Mock LLM engine (regex-based analysis) that mimics AI review
✅ Structured JSON review report with severity levels and suggestions
✅ Easily replaceable LLM integration (e.g., OpenAI API)
✅ Optional CI/CD workflow using GitHub Actions

---

## 🧱 Tech Stack

| Layer                | Technology                                                    |
| -------------------- | ------------------------------------------------------------- |
| **Frontend**         | React (Vite), Axios                                           |
| **Backend**          | Node.js, Express.js, Multer                                   |
| **LLM (Mock)**       | Custom regex-based analyzer (replaceable with OpenAI GPT API) |
| **Styling**          | Inline + minimal custom CSS                                   |
| **Version Control**  | Git + GitHub                                                  |
| **Build Tools**      | Vite, npm                                                     |
| **CI/CD (optional)** | GitHub Actions                                                |

---

## 🗂️ Project Structure

```
code-review-assistant/
│
├── backend/ # Express backend
│ ├── server.js # Main API server
│ ├── llm.js # Mock LLM logic
│ ├── package.json
│ └── .env
│
├── frontend/ # React frontend
│ ├── src/App.jsx # Upload UI + results display
│ ├── package.json
│ └── public/
│
├── .github/workflows/ci.yml # Simple CI workflow
├── .gitignore
├── LICENSE
└── README.md
```

---

## ⚙️ How It Works

1. **User uploads** one or more source files via the frontend.
2. **Backend (Express)** receives them using Multer (memory storage).
3. **LLM Mock Module (`llm.js`)** inspects code for:

   * Usage of `eval()` or `exec()` (security)
   * Missing error handling around file I/O (robustness)
   * Long files or poor modularity (readability)
4. **Response** is sent back as structured JSON.
5. **Frontend** parses and displays the report in a user-friendly format.

---

## 💻 How to Run Locally

### 🔹 Prerequisites

* Node.js v18+
* npm (included with Node)
* Git

---

### 🔹 Backend Setup

```bash
cd backend
npm install
node server.js
```

Server will start at:
👉 [http://127.0.0.1:4000](http://127.0.0.1:4000)

---

### 🔹 Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

App will start at:
👉 [http://localhost:5173](http://localhost:5173)

---

### 🔹 Test Example

You can upload the provided `sample-code.js` file (created automatically or copy below):

```js
function processData(input) {
  console.log("Processing:", input);
  eval("console.log('Running dynamic code: ' + input)"); // Bad: uses eval
  const data = input.split(",");
  const fs = require("fs");
  fs.writeFileSync("output.txt", data.join("\n")); // Missing try/catch
  console.log("Data written successfully!");
}

processData("apple,banana,carrot");
```

#### Expected Output (frontend or JSON)

```
Report — Score: 80
Found 2 issues in sample-code.js

Use of eval/exec detected (high)
→ Using eval or exec can be dangerous when handling untrusted input.

File IO without error handling (medium)
→ Detected file IO that may not be wrapped in try/catch.
```

---

## 🧠 LLM Integration (Future Scope)

To connect a real LLM (like OpenAI GPT):

1. Install the SDK:

   ```bash
   npm install openai
   ```
2. Set up your `.env`:

   ```ini
   OPENAI_API_KEY=your_api_key_here
   ```
3. Replace `analyzeFileMock()` in `backend/llm.js` with:

   ```js
   import OpenAI from "openai";
   const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

   export async function analyzeFile(filename, text) {
     const prompt = `
     Review this code for readability, modularity, and potential bugs.
     Return JSON with issue categories, severity, and improvement suggestions.
     `;
     const response = await client.responses.create({
       model: "gpt-4.1-mini",
       input: [{ role: "user", content: prompt + "\n\n" + text }],
     });
     return JSON.parse(response.output_text);
   }
   ```

---

## 🧩 API Design Overview

| Method | Endpoint      | Description                         |
| ------ | ------------- | ----------------------------------- |
| `POST` | `/api/review` | Upload one or more files for review |
| `GET`  | `/`           | Health check (“Backend running”)    |

**Response Example:**

```json
{
  "reports": [
    {
      "reportId": "b09f...fcd",
      "summary": {
        "score": 80,
        "short": "Found 2 issues in sample-code.js"
      },
      "findings": [
        {
          "id": "uuid1",
          "severity": "high",
          "category": "security",
          "title": "Use of eval/exec detected",
          "description": "Avoid eval for safety.",
          "suggestions": ["Remove or sanitize eval"]
        }
      ]
    }
  ]
}
```

---

## 🧾 Evaluation Focus

| Evaluation Area            | Description                                       |
| -------------------------- | ------------------------------------------------- |
| 🧠 **LLM Insight Quality** | Analysis logic and structured response design     |
| ⚙️ **Code Handling**       | Secure upload, JSON processing, modular backend   |
| 🌐 **API Design**          | RESTful, clean routes, and proper response format |
| ✅ **Completeness**         | Working demo, README, and documentation included  |

---

## 🟉 Demo Video

🎥 **Demo Link:** *(Add your uploaded video link here)*
*(Show setup, upload, result, and code overview in 1–2 minutes)*

---

## 🧑‍💻 Author

**Pratham Mongia**
📂 GitHub: [@prathammongia](https://github.com/prathammongia)
🏛️ Repo: [Code Review Assistant](https://github.com/prathammongia/code-review-assistant)

---

## 📜 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.
