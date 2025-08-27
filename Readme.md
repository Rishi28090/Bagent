# 🤖 Gemini-Powered Browser Agent

This project is an **AI-powered browser automation agent** built with:
- **Google Gemini API** (via `ai-sdk`)
- **Playwright** (for browser control)
- **Node.js**

The agent can:
- Open a webpage (`https://ui.chaicode.com/auth/login`)
- Locate the **login form**
- Fill in username & password automatically
- Take a **screenshot before submission**
- Click the **submit button**

---

## 🚀 Features
- Uses **Gemini reasoning** to suggest CSS selectors.
- Falls back to **safe default selectors** if Gemini is wrong.
- Captures a screenshot (`login-filled.png`) **before submitting** the form.
- Clean and modular Node.js code with async/await.

---

## 📂 Project Structure
browser-agent/
│── agent.js # Main AI Agent script
│── .env # Environment variables (API keys)
│── package.json # Dependencies & scripts
│── README.md # Documentation


---

## 🔧 Installation

1. Clone the repo:
   ```bash
   git clone https://github.com/your-username/browser-agent.git
   cd browser-agent


Install dependencies:

npm install


Install Playwright browsers:

npx playwright install chromium

🔑 Environment Variables

Create a .env file in the project root:

GEMINI_API_KEY=your_gemini_api_key_here

▶️ Usage

Run the agent:

node agent.js


What happens:

Opens Chromium browser.

Navigates to Chaicode Login
.

Fills in test credentials:

rishi@example.com

password123

Takes a screenshot → login-filled.png.

Clicks the submit button.

📸 Output

login-filled.png → Screenshot of the form with credentials filled in before submission.

Example:

📸 Screenshot saved as login-filled.png (before submit)
✅ Submit button clicked

🛠️ Tech Stack

Node.js

Playwright

Google Gemini (ai-sdk)

⚠️ Notes

This is a demo project for learning automation with AI.

Replace test credentials with valid ones if needed.

The agent currently targets https://ui.chaicode.com/.

📜 License

MIT License


---

👉 Do you also want me to make a **short "How it works" diagram** (in ASCII or Mermaid) to include in the README so it visually explains the flow?
