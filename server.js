const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const fetch = require("node-fetch"); // install with: npm install node-fetch

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

// Chat endpoint with AI
app.post("/chat", async (req, res) => {
  const userMessage = req.body.message;

  try {
    // Call OpenAI API (replace YOUR_API_KEY with real key from https://platform.openai.com)
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer sk-abc123456YOURKEY`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",  // free/cheap option
        messages: [{ role: "user", content: userMessage }],
      }),
    });

    const data = await response.json();
    const botReply = data.choices[0].message.content;

    res.json({ reply: botReply });
  } catch (err) {
    console.error(err);
    res.json({ reply: "⚠️ Sorry, I couldn’t connect to AI service." });
  }
});

// Start server
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
