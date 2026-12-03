import { OpenRouter } from "@openrouter/sdk";

const openRouter = new OpenRouter({
  apiKey: process.env.OPENROUTER_API_KEY,
});

const MODEL = "deepseek/deepseek-v4.1-flash-1017";

const callModel = async (messages) => {
  const result = await openRouter.chat.send({
    chatRequest: {
      model: MODEL,
      maxTokens: 4000,
      messages,
    },
  });

  console.log(`(promptTokens: ${result.usage?.promptTokens})`);

  return result.choices[0].message.content;
};

const chatTurn = async (history, userText, callModel) => {
  const messages = [...history, { role: "user", content: userText }];
  const reply = await callModel(messages);
  return [...messages, { role: "assistant", content: reply }];
};

let history = [];

for (const text of ["Hi! My name is Rahul.", "What's my name?"]) {
  console.log("You: " + text);

  history = await chatTurn(history, text, callModel);

  console.log("Model: " + history.at(-1).content);
}
