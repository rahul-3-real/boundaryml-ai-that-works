
import os
import json
from dotenv import load_dotenv
from openrouter import OpenRouter

load_dotenv()

client = OpenRouter(
    api_key=os.getenv("OPENROUTER_API_KEY")
)

result = client.chat.send(
    model="deepseek/deepseek-v4.1-flash-1017",
    messages=[
        {
            "role": "user",
            "content": "Hello!"
        }
    ]
)

print(result.choices[0].message.content)

print(result.usage)

print(json.dumps(
    result.model_dump(),
    indent=2
))
