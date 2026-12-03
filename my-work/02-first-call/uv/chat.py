
import os
from dotenv import load_dotenv
from openrouter import OpenRouter

load_dotenv()

openrouter = OpenRouter(
    api_key=os.getenv("OPENROUTER_API_KEY")
)

MODEL = "deepseek/deepseek-v4.1-flash-1017"


def call_model(messages):
    result = openrouter.chat.send(
        model=MODEL,
        max_tokens=4000,
        messages=messages,
    )

    print(f"(promptTokens: {result.usage.prompt_tokens if result.usage else None})")

    return result.choices[0].message.content


def chat_turn(history, user_text, call_model):
    messages = history + [
        {"role": "user", "content": user_text}
    ]

    reply = call_model(messages)

    return messages + [
        {"role": "assistant", "content": reply}
    ]


history = []

for text in [
    "Hi! My name is Rahul.",
    "What's my name?"
]:
    print("You:", text)

    history = chat_turn(history, text, call_model)

    print("Model:", history[-1]["content"])
