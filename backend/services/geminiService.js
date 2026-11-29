import { GoogleGenAI } from "@google/genai";

const MODEL_NAMES = [
  "gemini-3.6-flash",
  "gemini-3.5-flash-lite",
];

let genAI;

const getClient = () => {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured in the backend environment.");
  }

  if (!genAI) {
    genAI = new GoogleGenAI({
      apiKey,
      httpOptions: {
        retryOptions: {
          attempts: 4,
          initialDelay: 1,
          maxDelay: 4,
          expBase: 2,
          jitter: 1,
        },
      },
    });
  }

  return genAI;
};

const generateText = async (prompt, config) => {
  const client = getClient();
  let lastUnavailableError;

  for (const [index, model] of MODEL_NAMES.entries()) {
    try {
      const result = await client.models.generateContent({
        model,
        contents: prompt,
        config,
      });
      const text = result.text?.trim();

      if (!text) {
        throw new Error(`Gemini returned an empty response from ${model}.`);
      }

      return text;
    } catch (error) {
      if (error.status !== 503 || index === MODEL_NAMES.length - 1) {
        if (error.status === 503) {
          lastUnavailableError = error;
          break;
        }
        throw error;
      }

      lastUnavailableError = error;
      console.warn(
        `Gemini model ${model} is unavailable (503); trying ${MODEL_NAMES[index + 1]}.`
      );
    }
  }

  const unavailableError = new Error(
    "Gemini is temporarily unavailable across the configured models. Please try again shortly."
  );
  unavailableError.status = 503;
  unavailableError.cause = lastUnavailableError;
  throw unavailableError;
};

const generateJSON = async (prompt) => {
  const text = await generateText(prompt, { responseMimeType: "application/json" });
  return JSON.parse(text);
};

// 1. Generate Industry Insights
export const generateAIInsights = async (industry) => {
  const prompt = `
    Analyze the current state of the ${industry} industry and provide insights in ONLY the following JSON format without any additional notes or explanations:
    {
      "salaryRanges": [
        { "role": "string", "min": number, "max": number, "median": number, "location": "string" }
      ],
      "growthRate": number,
      "demandLevel": "High" | "Medium" | "Low",
      "topSkills": ["skill1", "skill2"],
      "marketOutlook": "Positive" | "Neutral" | "Negative",
      "keyTrends": ["trend1", "trend2"],
      "recommendedSkills": ["skill1", "skill2"]
    }
    
    IMPORTANT: Return ONLY the JSON. No additional text, notes, or markdown formatting.
    Include at least 5 common roles for salary ranges.
    Growth rate should be a percentage.
    Include at least 5 skills and trends.
  `;

  return generateJSON(prompt);
};

// 2. Generate Interview Quiz (10 Questions)
export const generateQuizQuestions = async (industry, skills = []) => {
  const prompt = `
    Generate 10 technical interview questions for a ${industry} professional${
    skills?.length ? ` with expertise in ${skills.join(", ")}` : ""
  }.
    
    Each question should be multiple choice with 4 options.
    
    Return the response in this JSON format only, no additional text:
    {
      "questions": [
        {
          "question": "string",
          "options": ["string", "string", "string", "string"],
          "correctAnswer": "string",
          "explanation": "string"
        }
      ]
    }
  `;

  const quiz = await generateJSON(prompt);

  if (!Array.isArray(quiz.questions) || quiz.questions.length === 0) {
    throw new Error("Gemini returned an invalid quiz response.");
  }

  return quiz.questions;
};

// 3. Generate Improvement Tip
export const generateImprovementTip = async (wrongQuestionsText, industry) => {
  const improvementPrompt = `
    The user got the following ${industry} technical interview questions wrong:

    ${wrongQuestionsText}

    Based on these mistakes, provide a concise, specific improvement tip.
    Focus on the knowledge gaps revealed by these wrong answers.
    Keep the response under 2 sentences and make it encouraging.
    Don't explicitly mention the mistakes, instead focus on what to learn/practice.
  `;

  return generateText(improvementPrompt);
};

// 4. Improve Resume Content with AI
export const improveResumeContent = async ({ current, type, industry }) => {
  const prompt = `
    As an expert resume writer, improve the following ${type} description for a ${industry || "Technology"} professional.
    Make it more impactful, quantifiable, and aligned with industry standards.
    Current content: "${current}"

    Requirements:
    1. Use action verbs
    2. Include metrics and results where possible
    3. Highlight relevant technical skills
    4. Keep it concise but detailed
    5. Focus on achievements over responsibilities
    6. Use industry-specific keywords
    
    Format the response as a single paragraph without any additional text or explanations.
  `;

  return generateText(prompt);
};

// 5. Generate AI Cover Letter
export const generateAICoverLetter = async ({ jobTitle, companyName, jobDescription, user }) => {
  const prompt = `
    Write a professional cover letter for a ${jobTitle} position at ${companyName}.
    
    About the candidate:
    - Industry: ${user.industry || "Technology"}
    - Years of Experience: ${user.experience || 0}
    - Skills: ${user.skills?.join(", ") || "General skills"}
    - Professional Background: ${user.bio || "Motivated professional"}
    
    Job Description:
    ${jobDescription}
    
    Requirements:
    1. Use a professional, enthusiastic tone
    2. Highlight relevant skills and experience
    3. Show understanding of the company's needs
    4. Keep it concise (max 400 words)
    5. Use proper business letter formatting in markdown
    6. Include specific examples of achievements
    7. Relate candidate's background to job requirements
    
    Format the letter in markdown.
  `;

  return generateText(prompt);
};
