/**
 * LLM Service — OpenAI integration for advanced suggestions.
 * Gracefully falls back to local analysis when no API key is set.
 */

const OPENAI_ENABLED = !!process.env.OPENAI_API_KEY;

/**
 * Get AI-powered resume improvement suggestions via OpenAI.
 * Falls back gracefully if no key is configured.
 */
export const getAISuggestions = async (resumeText, jobDescription) => {
  if (!OPENAI_ENABLED) {
    return null; // Signal to caller: use local suggestions only
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are an expert resume reviewer and career coach. Provide specific, actionable feedback.'
          },
          {
            role: 'user',
            content: `Analyze this resume against the job description and provide 5 specific improvement suggestions.\n\nResume:\n${resumeText.slice(0, 2000)}\n\nJob Description:\n${jobDescription.slice(0, 1000)}`
          }
        ],
        max_tokens: 500,
        temperature: 0.7
      })
    });

    const data = await response.json();
    return data.choices?.[0]?.message?.content || null;
  } catch (error) {
    console.warn('⚠️ OpenAI call failed, using local analysis:', error.message);
    return null;
  }
};

/**
 * Generate a cover letter using OpenAI or local template.
 */
export const generateCoverLetter = async (resumeText, jobDescription, jobTitle) => {
  if (!OPENAI_ENABLED) {
    return generateLocalCoverLetter(jobTitle);
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'Write a professional, personalized cover letter based on the resume and job description. Keep it under 250 words.'
          },
          {
            role: 'user',
            content: `Resume:\n${resumeText.slice(0, 1500)}\n\nJob: ${jobTitle}\nDescription:\n${jobDescription.slice(0, 800)}`
          }
        ],
        max_tokens: 400,
        temperature: 0.7
      })
    });

    const data = await response.json();
    return data.choices?.[0]?.message?.content || generateLocalCoverLetter(jobTitle);
  } catch {
    return generateLocalCoverLetter(jobTitle);
  }
};

function generateLocalCoverLetter(jobTitle) {
  return `Dear Hiring Manager,

I am writing to express my strong interest in the ${jobTitle || 'open'} position at your organization. My professional background aligns closely with the requirements outlined, and I am confident in my ability to make meaningful contributions to your team.

Throughout my career, I have consistently delivered results by combining technical expertise with strong collaboration skills. I thrive in fast-paced environments and am passionate about building solutions that drive real business impact.

I would welcome the opportunity to discuss how my experience and skills align with your team's goals. I am eager to bring my dedication, expertise, and enthusiasm to this exciting role.

Thank you for considering my application. I look forward to the opportunity to connect.

Sincerely,
[Your Name]`;
}
