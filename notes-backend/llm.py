import os
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

provider = os.environ["LLM_PROVIDER"]

if provider == "deepseek":
    client = OpenAI(
    api_key=os.environ.get('DEEPSEEK_API_KEY'),
    base_url="https://api.deepseek.com",
)
elif provider == "ollama":
    client = OpenAI(
    base_url="http://localhost:11434/v1",
    api_key="ollama",
)
else:
    raise ValueError("Unrecognized model")

def send_messages(msg: list, tools=None):
    params = {
        "messages": msg
    }
    if (tools):
        params["tools"] = tools;

    if provider == "deepseek":
        params["model"] = "deepseek-flash"
        params["extra_body"]={"thinking": {"type": "disabled"}}
    elif provider == "ollama":
        params["model"] = "qwen3:4b"

    response = client.chat.completions.create(**params)

    return response
