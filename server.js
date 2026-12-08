
const express = require("express");
const OpenAI = require("openai");

const app = express();
app.use(express.json({limit:"30kb"}));

const ai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.get("/", (req,res) => {
  res.sendFile(__dirname + "/Index.html");
});

app.post("/api/chat", async (req,res) => {
  try {
    if (!Array.isArray(req.body.messages)) {
      return res.status(400).json({error:"Mensagem inválida"});
    }

    const messages = req.body.messages.slice(-20);

    const response = await ai.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-6.1-sol",
      instructions: "Você é a Brayan AI. Responda em português brasileiro de forma inteligente, natural e educada.",
      input: messages
    });

    res.json({reply:response.output_text});
  } catch(error) {
    console.error(error);
    res.status(500).json({
      error:"Erro ao conversar com a inteligência artificial."
    });
  }
});

app.listen(process.env.PORT || 3000, "0.0.0.0");
