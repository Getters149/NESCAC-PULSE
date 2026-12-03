import { Anthropic } from "@anthropic-ai/sdk";

const client = new Anthropic();

export async function POST(request: Request) {
  try {
    const { question, schools } = await request.json();

    const prompt = `You are conducting a synthetic focus group with NESCAC college students. Generate diverse, realistic responses from students at different schools to this research question:

"${question}"

Generate 5-7 responses from students at: ${schools.join(", ")}

For each response, pick a school and provide an authentic student perspective. Include concerns, enthusiasm, budget considerations, and preferences.

Format as JSON array: [
  { "school": "School Name", "response": "Student quote/response..." },
  ...
]

Make responses realistic, varied in opinion, and focused on student priorities like affordability, school pride, event attendance, and merch quality.`;

    const message = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const responseText =
      message.content[0].type === "text" ? message.content[0].text : "";

    // Parse JSON array from response
    const jsonMatch = responseText.match(/\[[\s\S]*\]/);
    const responses = jsonMatch ? JSON.parse(jsonMatch[0]) : [
      {
        school: "Error",
        response:
          "Failed to generate focus group responses. " + responseText,
      },
    ];

    return Response.json({ responses });
  } catch (error) {
    console.error("Error running focus group:", error);
    return Response.json(
      {
        responses: [
          {
            school: "Error",
            response: "Failed to generate focus group responses",
          },
        ],
      },
      { status: 500 }
    );
  }
}
