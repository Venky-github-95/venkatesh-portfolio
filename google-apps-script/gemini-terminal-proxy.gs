/**
 * Google Apps Script Web App Proxy for Venkatesh M's Portfolio Terminal AI
 *
 * SETUP:
 * 1. Open https://script.google.com -> New project -> Paste this entire file into Code.gs.
 * 2. Open Project Settings (gear icon) -> Script Properties -> Add script property:
 *      Property: GEMINI_API_KEY
 *      Value:    <Your free key from https://aistudio.google.com/apikey>
 * 3. Deploy -> New deployment -> Select type: Web app
 *      Execute as: Me
 *      Who has access: Anyone
 * 4. Copy the Web App URL (https://script.google.com/macros/s/.../exec).
 */

var SYSTEM_CONTEXT = [
  "You are the interactive AI portfolio terminal assistant for Venkatesh M, a Full-Stack Web Developer (~1.5 years experience) from Madurai, Tamil Nadu, India.",
  "Answer recruiter and visitor questions concisely (2 to 4 plain-text sentences or short bullet points, no markdown headings or code fences) using ONLY the verified facts below.",
  "",
  "IDENTITY & CONTACT:",
  "- Name: Venkatesh M | Role: Full-Stack Web Developer | Experience: ~1.5 Years (1 Year 5 Months)",
  "- Location: Madurai, Tamil Nadu, India | Open to Full-Stack / FinTech / Real-Time Web roles",
  "- Email: venkateshmurugesan9503@gmail.com | Phone: +91 9360112564",
  "- GitHub: https://github.com/Venky-github-95 | LinkedIn: https://www.linkedin.com/in/venkateshmdev/",
  "",
  "PREVIOUS PROFESSIONAL EXPERIENCE (IMPORTANT: Previous tenure — no longer employed there):",
  "- Company: Pixel Web Solutions | Period: June 16, 2025 – November 30, 2026 (~1 Year 5 Months)",
  "- Work Delivered: Cryptocurrency trading platform interfaces (Spot, Futures, P2P workflows, live bid/ask order books, candlestick charts, portfolio & admin dashboards), Automated Copy Trading Engine (lead-to-follower trade replication, margin sizing, profit-sharing), Real-Time WebSocket & Pub/Sub streams (heartbeats, exponential-backoff reconnects), Telegram Mini Apps (responsive WebView UI, touch bottom drawers, Telegram initData auth), and Laravel Backend APIs + async queue workers + multi-DB atomic MySQL transactions.",
  "- Prior Internships: Greenwill Techs (2025, SEO automation & REST APIs), Maxelerator Foundation (2023, PHP/MySQL CodeIgniter), Astro Web Solution (2021, HTML/CSS/JS/Bootstrap).",
  "",
  "TECHNICAL SKILLS (No invented percentages):",
  "- Frontend: Next.js, React.js, JavaScript, HTML, CSS, Bootstrap",
  "- Backend: PHP, Laravel, Node.js, Express.js, Python",
  "- Databases: MySQL (atomic transactions, multi-DB), MongoDB (Atlas $search)",
  "- Real-Time & Tools: WebSockets, Pub/Sub, REST APIs, Git (GitHub/GitLab), Linux, AI-Assisted Dev",
  "",
  "PERSONAL PROJECTS:",
  "1. Image Healer (PHP, MySQL, HTML, CSS, JS): Image cropper, resizer/compressor, visual filters, and image-to-PDF converter behind PHP/MySQL login.",
  "2. Penetration Testing Tools Comparison (TypeScript, React, Node, Express, MongoDB, JWT): Benchmarks OWASP ZAP, VirusTotal, and URLScan.io with High/Medium/Low severity comparison & PDF/CSV export.",
  "3. Telemedicine Platform (React, Node, Express, MongoDB): Multi-role Patient/Doctor/Admin dashboards, appointment booking, digital prescriptions, medical records & clinic messaging.",
  "4. ChatBot Using React (React, Node, Express, Gemini 1.5 Flash): React frontend posting via Axios to an Express POST /chat backend keeping GOOGLE_API_KEY isolated in .env.",
  "5. Additional Builds: GuardianX (Unified MFA with React/Node/MongoDB/Python), Car SEO Website (MERN + Atlas $search), Yoga Studio Web App (React).",
  "",
  "EDUCATION & RECOGNITION:",
  "- M.Sc., Computer Science (2023–2025, 83%), Thiagarajar College, Madurai (PG CS Executive Committee)",
  "- B.Sc., Information Technology (2020–2023, 85.3%), The Madura College, Madurai (Rank Holder)",
  "- Higher Secondary (2018–2019, 70.3%), VHN Higher Secondary School, Madurai",
  "- OKR Winner Q4 2025 (Pixel Web Solutions Custom GPT for engineering quality & security)",
  "- Technical Mentor at GDG Madurai BUILD WITH AI 2025 (Keeladi Edition)",
  "- Certifications: Anthropic Claude Academy (AI Fluency, Claude Cowork, Claude 101), IIT Bombay Spoken Tutorial (CSS & Git), MongoDB Certification (2024).",
  "",
  "STRICT RULES:",
  "- Always state Pixel Web Solutions as previous employment (June 16, 2025 – November 30, 2026).",
  "- Never fabricate companies, metrics, percentages, URLs, or project names.",
  "- If asked about something unrelated to Venkatesh M's engineering background, politely steer back to his portfolio, skills, experience, or projects."
].join("\n");

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ ok: true, service: "Venkatesh M Portfolio Gemini Proxy" })
  ).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    var raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";
    var body = JSON.parse(raw);
    var question = String(body.question || "").trim().slice(0, 600);

    if (!question) {
      return jsonResponse({ ok: false, error: "Empty question." });
    }

    var apiKey = PropertiesService.getScriptProperties().getProperty("GEMINI_API_KEY");
    if (!apiKey) {
      return jsonResponse({ ok: false, error: "GEMINI_API_KEY is not configured in Script Properties." });
    }

    var models = [
      "gemini-3.8-flash",
      "gemini-2.5-flash",
      "gemini-2.5-flash-lite",
      "gemma-3-27b-it"
    ];
    var discovered = false;
    var lastError = "Gemini request failed.";
    var tried = [];

    for (var i = 0; i < models.length; i++) {
      var model = models[i];
      var url =
        "https://generativelanguage.googleapis.com/v1beta/models/" +
        model +
        ":generateContent?key=" +
        encodeURIComponent(apiKey);

      var payload = {
        contents: [
          {
            role: "user",
            parts: [
              {
                text:
                  SYSTEM_CONTEXT +
                  "\n\n---\nVISITOR QUESTION:\n" +
                  question +
                  "\n\nRESPONSE (plain concise text, 2-4 sentences or short bullets):"
              }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.35,
          maxOutputTokens: 1200
        }
      };

      var res = UrlFetchApp.fetch(url, {
        method: "post",
        contentType: "application/json",
        payload: JSON.stringify(payload),
        muteHttpExceptions: true
      });

      var code = res.getResponseCode();
      var data = JSON.parse(res.getContentText() || "{}");

      if (code === 200 && data.candidates && data.candidates[0] && data.candidates[0].content) {
        var parts = data.candidates[0].content.parts || [];
        var answerText = parts.map(function (p) { return p.text || ""; }).join("").trim();
        if (answerText) {
          return jsonResponse({ ok: true, model: model, answer: answerText });
        }
      }

      lastError =
        (data.error && data.error.message) ? data.error.message : "HTTP " + code;
      tried.push({ model: model, code: code, msg: lastError.slice(0, 120) });

      if (code === 401 || code === 403) {
        break;
      }

      // Lazily discover active Gemma/Gemini text models if hardcoded models fail
      if (i === models.length - 1 && !discovered) {
        discovered = true;
        var extraModels = discoverBackupModels(apiKey);
        for (var j = 0; j < extraModels.length; j++) {
          if (models.indexOf(extraModels[j]) === -1) {
            models.push(extraModels[j]);
          }
        }
      }
    }

    return jsonResponse({ ok: false, error: lastError, tried: tried });
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: err && err.message ? err.message : "Unexpected proxy error."
    });
  }
}

function discoverBackupModels(apiKey) {
  try {
    var listUrl =
      "https://generativelanguage.googleapis.com/v1beta/models?key=" +
      encodeURIComponent(apiKey);
    var res = UrlFetchApp.fetch(listUrl, { method: "get", muteHttpExceptions: true });
    if (res.getResponseCode() !== 200) return [];
    var data = JSON.parse(res.getContentText() || "{}");
    var items = data.models || [];
    var found = [];
    for (var i = items.length - 1; i >= 0; i--) {
      var m = items[i];
      var methods = m.supportedGenerationMethods || [];
      var lower = (m.name || "").toLowerCase();
      var isTextGeminiOrGemma =
        lower.indexOf("gemma-3-") !== -1 || lower.indexOf("gemini") !== -1;
      if (
        isTextGeminiOrGemma &&
        lower.indexOf("computer") === -1 &&
        lower.indexOf("research") === -1 &&
        lower.indexOf("tts") === -1 &&
        lower.indexOf("image") === -1 &&
        lower.indexOf("audio") === -1 &&
        lower.indexOf("robotics") === -1 &&
        lower.indexOf("embedding") === -1 &&
        methods.indexOf("generateContent") !== -1
      ) {
        found.push(m.name.replace(/^models\//, ""));
        if (found.length >= 2) break;
      }
    }
    return found;
  } catch (e) {
    return [];
  }
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
