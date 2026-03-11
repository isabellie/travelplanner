import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/api/trip", async (req, res) => {
  const { destination, interests, budget } = req.body;

  if (!destination || !interests || !budget) {
    return res
      .status(400)
      .json({ error: "Destination, interests, and budget are required." });
  }

  const prompt = `Du er en erfaren reiseguide. Lag en detaljert reiseplan for følgende tur:

Reisemål: ${destination}
Interesser: ${interests}
Budsjett: ${budget}

Inkluder forslag til:
1. Overnatting (tilpasset budsjettet)
2. Aktiviteter og severdigheter basert på interessene
3. Restauranter og matopplevelser
4. Transporttips
5. Praktiske råd og tips

Svar på norsk og gjør planen detaljert og engasjerende.`;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "Du er en hjelpsom og erfaren reiseguide som lager personlige og detaljerte reiseplaner.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      max_tokens: 1500,
      temperature: 0.7,
    });

    const tripPlan = completion.choices[0].message.content;
    res.json({ tripPlan });
  } catch (error) {
    console.error("OpenAI API error:", error);
    res.status(500).json({ error: "Failed to generate trip plan. Please try again." });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
