import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY as string);

export async function POST() {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    // MOCK DATA: Simulasi tarikan 30 hari terakhir dari HubSpot CRM
    const hubspotMockData = `
      [Date: 1 June] Email from Client (Acme Corp): "Hi team, the new dashboard is great, but we noticed a bug in the reporting export."
      [Date: 5 June] Support Ticket: Closed. Bug fixed.
      [Date: 12 June] Email from Client: "Hey, the export is broken again. This is holding up our board meeting."
      [Date: 14 June] Note from AM: Called client, apologized, offered a temporary workaround. They sounded frustrated.
      [Date: 22 June] Email from Client: "We've been dealing with these glitches for a month now. Can someone escalate this? We are reviewing our vendor list next quarter."
      [Date: 26 June] Support Ticket: Open, escalated to Tier 2.
    `;

    const prompt = `
    You are an elite Customer Success AI. Analyze the following CRM communication logs for 'Acme Corp'.
    Do not just tag it 'positive' or 'negative'. I need a deep account-level analysis.

    CRM Logs:
    ${hubspotMockData}

    RETURN ONLY A VALID JSON OBJECT EXACTLY MATCHING THIS SCHEMA:
    {
      "healthScore": 45, // Number 0-100 (calculate based on sentiment)
      "churnRisk": "High", // "Low", "Medium", or "High"
      "sentimentTrend": "Declining", // "Improving", "Stable", or "Declining"
      "frictionPoints": ["Summary of issue 1", "Summary of issue 2"],
      "executiveSummary": "A 2-sentence summary of the account's current emotional state.",
      "recommendedAction": "One highly specific, immediate action for the Account Manager to save the client."
    }
    `;

    const result = await model.generateContent(prompt);
    let rawText = result.response.text().trim();
    if (rawText.startsWith('```json')) {
        rawText = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
    }
    
    const analysis = JSON.parse(rawText);
    return NextResponse.json(analysis);

  } catch (error) {
    console.error("Gemini Error:", error);
    return NextResponse.json({ error: 'Failed to process AI' }, { status: 500 });
  }
}