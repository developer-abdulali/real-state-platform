import { fetchArticles } from "@/lib/news";
import { inngest } from "../client";
import { cron } from "inngest";

export default inngest.createFunction(
  {
    id: "newsletter/schedule",
    triggers: [{ event: "newsletter.schedule" }, cron("0 8 * * 1")],
  },
  async ({ step }) => {
    // Fetch articles per category

    const categories = ["technology", "business", "politics"];
    const allArticles = await step.run("fetch-news", async () => {
      return fetchArticles(categories);
    });

    // Generate AI Summary
    const summary = await step.ai.infer("summarize-news", {
      model: step.ai.models.openai({ model: "gpt-4o" }),
      body: {
        messages: [
          {
            role: "system",
            content: `You are an expert newletter editor creating a personalized newletter.
            write a concise, engaging summary that:
            - Highlights: the most important stories
            - Provides context and insights
            - Uses a friendly, conversational tone
            - Is well-structured with clear sections
            - Keeps the reader informed and engaged
            Format the response as a proper newletter with a title and organized content.
            Make it email-fiendly with clear sections and engaging subject lines.`,
          },
          {
            role: "user",
            content: `Create a newsletter summary for these articles from the past week.
            Categories requested: ${categories.join(", ")}

            Articles:
            ${allArticles
              .map(
                (article: any, idx: number) =>
                  `${idx + 1}. ${article.title}\n     ${
                    article.description
                  }\n Source: ${article.url}`,
              )
              .join("\n")}
            `,
          },
        ],
      },
    });

    console.log("Summary:", summary.choices[0].message.content);
    return {};
  },
);
