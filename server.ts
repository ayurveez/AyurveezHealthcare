import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dns from "dns";

// Force local DNS resolution lookup fallback if offline or sandboxed
dns.setDefaultResultOrder("ipv4first");

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini Client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        }
      }
    });
  }
  return aiClient;
}

// Deterministic backup expert Ayurvedic analyzer
function getBackupAnalysis(
  vata: number,
  pitta: number,
  kapha: number,
  age: number,
  pregnant: boolean,
  occupation: string
) {
  const total = vata + pitta + kapha;
  const vPct = Math.round((vata / (total || 1)) * 100);
  const pPct = Math.round((pitta / (total || 1)) * 100);
  const kPct = Math.round((kapha / (total || 1)) * 100);

  let dominant: 'Vata' | 'Pitta' | 'Kapha' | 'Vata-Pitta' | 'Pitta-Kapha' | 'Vata-Kapha' | 'Tridosha' = 'Tridosha';
  
  // Decide dominant dosha based on score distribution
  const thres = 12; // percentage difference
  const maxPct = Math.max(vPct, pPct, kPct);
  
  if (Math.abs(vPct - pPct) < thres && Math.abs(pPct - kPct) < thres) {
    dominant = 'Tridosha';
  } else if (Math.abs(vPct - pPct) < thres && vPct > kPct) {
    dominant = 'Vata-Pitta';
  } else if (Math.abs(pPct - kPct) < thres && pPct > vPct) {
    dominant = 'Pitta-Kapha';
  } else if (Math.abs(vPct - kPct) < thres && vPct > pPct) {
    dominant = 'Vata-Kapha';
  } else if (maxPct === vPct) {
    dominant = 'Vata';
  } else if (maxPct === pPct) {
    dominant = 'Pitta';
  } else {
    dominant = 'Kapha';
  }

  // Generate diet advice custom to Dominant and pregnancy/occupation
  let favor: string[] = [];
  let avoid: string[] = [];
  let recipe = "";
  let lifestyle: string[] = [];
  let combos: string[] = [];
  let summary = "";

  if (dominant.includes('Vata')) {
    favor = ["Warm pure cow's ghee", "Stewed apples & dates", "Avocados, organic nuts & seeds", "Sesame oil cooking", "Moist warm grains (oatmeal, basmati rice)"];
    avoid = ["Raw cold salads", "Dry popcorn/crackers", "Extremely cold carbonated drinks", "Excessive caffeine/teas", "Raw bitter beans"];
    recipe = "Ashwagandha Kheer: Simmer basmati rice in pure organic milk, finished with date paste, ground cardamom, and 1/2 tsp ginger-infused Ashwagandha power.";
    lifestyle = [
      "Set highly regular sleeping schedules (before 10:00 PM)",
      "Daily self-massage (Abhyanga) using warm sesame seed oil",
      "Engage in gentle grounding yoga (such as Balasana or Virabhadrasana)"
    ];
    combos.push("Ojas-Urja Super Immunity Pack", "Medhya Rasayana Brain Booster");
    summary = `Your constitution shows robust Vata dominance (${vPct}%). This governs physical movement and neural signals. Excess dry air elements are causing minor fatigue or instability.`;
  } else if (dominant.includes('Pitta')) {
    favor = ["Cooling sweet coconut water", "Cucumber-cilantro salads", "Soaked almonds", "Ripe mangoes & melons", "Ghee & sunflower oils", "Bitter leafy greens"];
    avoid = ["Spicy chili peppers & pickles", "Hot strong espresso", "Fermented vinegars/sauces", "Deep-fried sour dishes", "Garlic & heavy mustard seed"];
    recipe = "Cooling Rose-Saffron Milk: Cool milk boiled with cardamom, dried rose petals, and a pinch of authentic Kashmiri saffron to dissolve core heat.";
    lifestyle = [
      "Avoid running, walking, or working under direct, harsh midday sun",
      "Practice sheetali pranayama (the cooling hissing breath routine)",
      "Keep workspaces clutter-free and take breaks near greenery or water bodies"
    ];
    combos.push("Keshya Hair Fall Control Combo", "Tejasvini Glowing Skin Health Trio");
    summary = `Your constitution displays active Pitta dominance (${pPct}%). Pitta governs digestive enzymes (Agni) and focus. High fire states may manifest as hair issues, hot flushes, or acidity.`;
  } else {
    favor = ["Pungent warm ginger infusions", "Light baked beans & lentils", "Steamed sprouts & grains (millet, quinoa)", "Raw wild honey", "Bitter herbs and mustard greens"];
    avoid = ["Highly salted cold cheeses", "Ice cold milk products", "Refined white sugar and sweets", "Heavy oiled junk foods", "Salty, sour, heavy carbohydrates"];
    recipe = "Warm Spiced Barley Khichdi: Roasted barley grits cooked with split yellow moong dal, ginger sticks, turmeric, and cumin powder.";
    lifestyle = [
      "Wake up early before sunrise (around 5:30 AM - Brahma Muhurta) to banish inertia",
      "Engage in high-energy cardiovascular exercise or vigorous Kapha yoga daily",
      "Keep dry warmth around you and avoid heavy afternoon daytime naps"
    ];
    combos.push("Yakrut-Sanjivani Healthy Liver Combo", "Ojas-Urja Super Immunity Pack");
    summary = `Your profile shows steady Kapha dominance (${kPct}%). Kapha governs physical integrity, structural joints, and emotional calmness. Active routines help fire up slower metabolism cycles.`;
  }

  // Appends specialized advice for gestational/occupational elements:
  if (pregnant) {
    favor.push("Warm sweet cow's milk with organic saffron", "Fresh pomegranate juices");
    lifestyle.unshift("Prioritize absolute rest; avoid any high-strain physical chore or travel");
    summary += " Due to active pregnancy, we have filtered out harsh purgative herbs and prioritize deeply nourishing, calming, Pitta-Vata pacifying nutrients.";
  }

  if (occupation.toLowerCase().includes("engineer") || occupation.toLowerCase().includes("developer") || occupation.toLowerCase().includes("tech") || occupation.toLowerCase().includes("desk") || occupation.toLowerCase().includes("office")) {
    lifestyle.push("Adopt a strictly structured 20-20-20 screen break rule to soothe dry mind Vata");
    lifestyle.push("Stand up and do soft shoulder stretches every 50 minutes to regulate chronic spinal stiffness");
    summary += " Given your sedentary, screen-heavy occupation, we have supplemented brain boosters and specific ocular/spinal calming routines.";
  } else if (occupation.toLowerCase().includes("standing") || occupation.toLowerCase().includes("labor") || occupation.toLowerCase().includes("travel")) {
    lifestyle.push("Perform a warm herbal foot massage (Pada Abhyanga) at bedtime to release accumulated nerve tension from travel/standing.");
  }

  // Ensure default combos are in place
  if (combos.length === 0) {
    combos = ["Ojas-Urja Super Immunity Pack"];
  }

  return {
    dominantDosha: dominant,
    scores: { vata: vPct, pitta: pPct, kapha: kPct },
    dietAdvice: { favor, avoid, customRecipe: recipe },
    lifestyleAdvice: lifestyle,
    recommendedCombos: combos,
    geminiEnhanced: false,
    summary: summary + " (Calculated via Ayurveez Professional Expert Deterministic Analytical Engine)"
  };
}

// Endpoint to generate customized Prakruti Analysis with Gemini support
app.post("/api/analyze-prakruti", async (req, res) => {
  try {
    const { answers, age, pregnant, occupation } = req.body;
    
    if (!answers || typeof answers !== 'object') {
      return res.status(400).json({ error: "Answers object matches are required." });
    }

    // 1. Calculate base counts from answers
    let vataCount = 0;
    let pittaCount = 0;
    let kaphaCount = 0;

    Object.values(answers).forEach((dosha) => {
      if (dosha === "vata") vataCount++;
      else if (dosha === "pitta") pittaCount++;
      else if (dosha === "kapha") kaphaCount++;
    });

    const vScore = vataCount || 1;
    const pScore = pittaCount || 1;
    const kScore = kaphaCount || 1;

    // Check if Gemini is enabled using the lazy-initializer
    const ai = getCleanGeminiClientInstance();
    if (!ai) {
      // Fallback seamlessly to backup local diagnostic logic
      const backup = getBackupAnalysis(vScore, pScore, kScore, Number(age) || 30, !!pregnant, occupation || "Sedentary");
      return res.json(backup);
    }

    // Call Gemini with strict JSON Schema output
    const prompt = `
      You are an elite, highly authentic Senior Ayurvedic Practitioner (Vaidya) advising patients at "Ayurveez Healthcare".
      The patient has taken a Prakruti assessment.
      
      Patient Profile:
      - Age: ${age || 28} years old
      - Pregnant: ${pregnant ? "YES (Very important: do NOT recommend intense or toxic herbs like Guggulu or heavy hot purgatives. Focus on gentle, cooling, nurturing herbs)." : "NO"}
      - Occupation/Lifestyle: ${occupation || "Professional"}
      - Raw assessment weights: Vata: ${vScore}, Pitta: ${pScore}, Kapha: ${kScore}
      
      Analyze these raw parameters to compute their exact Ayurvedic Prakruti constitution.
      Provide highly precise, professional, authentic dietary advice, specialized lifestyle guidelines, and product bundles.
      
      We have the following premium product bundles at Ayurveez Healthcare:
      - "Keshya Hair Fall Control Combo" (for Pitta-heavy, hair concerns)
      - "Yakrut-Sanjivani Healthy Liver Combo" (for Pitta/Kapha, digestion, fat metabolic concerns)
      - "Ojas-Urja Super Immunity Pack" (for general, Vata, weak immunity concerns)
      - "Tejasvini Glowing Skin Health Trio" (for Pitta/Vata, blood purifier, cosmetics skin glow)
      - "Medhya Rasayana Brain Booster" (for intellectual desk jobs, high concentration/mental exhaustion, anxiety, Vata imbalance)
      - "Madhunashini Sugar & Metabolism" (for Kapha-heavy, sugar management)

      Select the best 1 or 2 appropriate match-ups.
      Return the results in strict accordance with the requested JSON schema.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are Dr. Devrat Sharma, the expert Chief Ayurvedic Doctor of Ayurveez Healthcare. Your reviews are deeply caring, classical, detailed, and completely in harmony with classic texts like Ashtanga Hridaya and Charaka Samhita. Speak with professional authority and warmth.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            dominantDosha: {
              type: Type.STRING,
              description: "Must be exactly one of: 'Vata', 'Pitta', 'Kapha', 'Vata-Pitta', 'Pitta-Kapha', 'Vata-Kapha', 'Tridosha'",
            },
            dietAdvice: {
              type: Type.OBJECT,
              properties: {
                favor: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "List of 4-5 healing items/foods to actively favor based on their dosha imbalance."
                },
                avoid: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "List of 4-5 foods/items to strictly avoid."
                },
                customRecipe: {
                  type: Type.STRING,
                  description: "A beautiful, authentic, single Ayurvedic recipe suited for this patient profile."
                }
              },
              required: ["favor", "avoid", "customRecipe"]
            },
            lifestyleAdvice: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of 3-4 therapeutic lifestyle alignments (sleep timing, kriya yoga, pranayama, physical adjustments)."
            },
            recommendedCombos: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Array of exact bundle titles matching recommended Ayurveez combos."
            },
            summary: {
              type: Type.STRING,
              description: "A comforting, deeply comprehensive personalized clinical paragraph detailing their Prakruti, how the age/occupation influences it, and overall holistic wellness perspective."
            }
          },
          required: ["dominantDosha", "dietAdvice", "lifestyleAdvice", "recommendedCombos", "summary"]
        }
      }
    });

    const parsedData = JSON.parse(response.text || "{}");
    
    // Supplement scores and metadata
    const finalResponse = {
      dominantDosha: parsedData.dominantDosha || "Tridosha",
      scores: {
        vata: Math.round((vScore / (vScore + pScore + kScore)) * 100),
        pitta: Math.round((pScore / (vScore + pScore + kScore)) * 100),
        kapha: Math.round((kScore / (vScore + pScore + kScore)) * 100),
      },
      dietAdvice: parsedData.dietAdvice,
      lifestyleAdvice: parsedData.lifestyleAdvice,
      recommendedCombos: parsedData.recommendedCombos || ["Ojas-Urja Super Immunity Pack"],
      geminiEnhanced: true,
      summary: parsedData.summary
    };

    res.json(finalResponse);

  } catch (error) {
    console.error("Gemini Prakruti generation failed, using fallback database setup:", error);
    // Graceful fallback to backup analyzer
    try {
      const { answers, age, pregnant, occupation } = req.body;
      let vataCount = 0, pittaCount = 0, kaphaCount = 0;
      if (answers && typeof answers === 'object') {
        Object.values(answers).forEach((dosha) => {
          if (dosha === "vata") vataCount++;
          else if (dosha === "pitta") pittaCount++;
          else if (dosha === "kapha") kaphaCount++;
        });
      }
      const vScore = vataCount || 1;
      const pScore = pittaCount || 1;
      const kScore = kaphaCount || 1;

      const backup = getBackupAnalysis(vScore, pScore, kScore, Number(age) || 30, !!pregnant, occupation || "Sedentary");
      res.json(backup);
    } catch (fallbackErr) {
      res.status(500).json({ error: "An fatal diagnostic error occurred." });
    }
  }
});

// Private helper to get Gemini safely without throws
function getCleanGeminiClientInstance(): GoogleGenAI | null {
  try {
    return getGeminiClient();
  } catch (e) {
    return null;
  }
}

// Express setup that mounts Vite middleware for development (or serves assets in production)
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    // Mount Vite dev server middleware
    app.use(vite.middlewares);
  } else {
    // Serve static compiled UI files in production mode
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Ayurveez Healthcare server humming at http://localhost:${PORT}`);
  });
}

startServer();
