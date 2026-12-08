
const express = require("express");
const OpenAI = require("openai");
const path = require("path");

const app = express();
app.use(express.json({ limit: "30kb" }));

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "Index.html"));
});

app.get("/health", (req, res) => {
  res.json({ status: "Brayan AI online!" });
});

app.post("/api/chat", async (req, res) => {
  try {
    const messages = req.body.messages;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "Envie uma mensagem." });
    }

    const history = messages.slice(-20).filter(m =>
      m &&
      ["user", "assistant"].includes(m.role) &&
      typeof m.content === "string"
    );

    if (!history.length || history[history.length - 1].role !== "user") {
      return res.status(400).json({ error: "Mensagem inválida." });
    }

    const response = await openai.responses.create({
      model: "gpt-6.1-sol",
      instructions: "Você é a Brayan AI. Responda em português brasileiro, de forma inteligente, educada e natural.",
      input: history
    });

    res.json({ reply: response.output_text });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Erro ao conversar com a Brayan AI."
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log("Brayan AI online!");
});
