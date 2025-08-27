import "dotenv/config";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { generateText } from "ai";
import { chromium } from "playwright";

const google = createGoogleGenerativeAI({
  apiKey: process.env.GEMINI_API_KEY,
});

async function runBrowserAgent() {
  // Step 1: Launch browser
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  // Step 2: Navigate directly to login route
  await page.goto("https://ui.chaicode.com/auth/login", { waitUntil: "domcontentloaded" });

  // Step 3: Ask Gemini for selectors
  const { text: instructions } = await generateText({
    model: google("gemini-2.0-flash"),
    prompt: `
    You are a web automation AI.
    The page is https://ui.chaicode.com/auth/login.
    Locate the login/authentication form (username/email + password).
    Tell me the best CSS selectors or input names to use.
    Output format: JSON with "usernameSelector", "passwordSelector", "buttonSelector".
    `,
  });

  console.log("AI Instructions:", instructions);

  // Step 4: Parse AI response (with fallback defaults)
  let selectors;
  try {
    selectors = JSON.parse(instructions);
  } catch {
    selectors = {};
  }

  // Fallback defaults
  selectors.usernameSelector =
    selectors.usernameSelector ||
    "#email, input[name='email'], input[type='text']";
  selectors.passwordSelector =
    selectors.passwordSelector ||
    "#password, input[name='password'], input[type='password']";
  selectors.buttonSelector =
    selectors.buttonSelector ||
    "button[type='submit'], button:has-text('Login'), button:has-text('Sign In')";

  // Step 5: Wait for form
  await page.waitForSelector("form");

  // Step 6: Fill login form
  try {
    await page.fill(selectors.usernameSelector, "rishi@example.com");
    console.log("✅ Username filled");
  } catch (err) {
    console.error("❌ Could not fill username:", err.message);
  }

  try {
    await page.fill(selectors.passwordSelector, "password123");
    console.log("✅ Password filled");
  } catch (err) {
    console.error("❌ Could not fill password:", err.message);
  }

  // Step 7: Take screenshot BEFORE clicking submit
  try {
    await page.screenshot({ path: "login-filled.png", fullPage: true });
    console.log("📸 Screenshot saved as login-filled.png (before submit)");
  } catch (err) {
    console.error("❌ Could not take screenshot:", err.message);
  }

  // Step 8: Click submit
  try {
    await page.click(selectors.buttonSelector);
    console.log("✅ Submit button clicked");
  } catch (err) {
    console.error("❌ Could not click button:", err.message);
  }

  // Keep browser open for 5 sec
  await page.waitForTimeout(4000);
  await browser.close();
}

runBrowserAgent();
