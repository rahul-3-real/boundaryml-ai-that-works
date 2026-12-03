import { OpenRouter } from "@openrouter/sdk";

const openrouter = new OpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
});

const result = await openrouter.chat.send({
  chatRequest: {
    model: "deepseek/deepseek-v4.1-flash-1017",
    messages: [
      {
        role: "user",
        content: "Hello!",
      },
    ],
  },
});

console.log(result.choices[0].message.content);
console.log(result.usage);
console.log(JSON.stringify(result, null, 2));
