# backend/main.py
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
import httpx
import json
import asyncio
import os
from dotenv import load_dotenv

# Load prompts and search helpers
from prompts import PULSE_SYSTEM_PROMPT
from search_helper import get_signal_context

load_dotenv()

app = FastAPI(title='PULSE API')
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Read keys
ANTHROPIC_API_KEY = os.getenv("ANTHROPIC_API_KEY")
OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY")

@app.post("/api/chat/stream")
async def chat_stream(request: Request):
    body = await request.json()
    messages = body.get("messages", [])
    
    # Simple check on the latest query
    latest_query = ""
    if messages:
        # User message is latest
        latest_query = messages[-1].get("content", "")
    
    # 1. Determine which API we are using
    # If the key contains "openrouter" or is our OpenRouter key, we use OpenRouter
    use_openrouter = True
    api_key = OPENROUTER_API_KEY or ANTHROPIC_API_KEY
    
    # If ANTHROPIC_API_KEY looks like a direct key (sk-ant-...) and no OPENROUTER_API_KEY is preferred
    if ANTHROPIC_API_KEY and ANTHROPIC_API_KEY.startswith("sk-ant-") and not OPENROUTER_API_KEY:
        use_openrouter = False

    async def event_generator():
        if use_openrouter:
            # --- OPENROUTER WORKFLOW: Pre-fetch media signals and stream ---
            # Fetch actual live media signals for the latest query
            real_time_signals = get_signal_context(latest_query)
            
            # Incorporate live media signals into the query or system prompt
            system_prompt = f"{PULSE_SYSTEM_PROMPT}\n\nHERE ARE THE LIVE SIGNAL SOURCES FROM INDIAN FINANCIAL MEDIA:\n{real_time_signals}\n\nUse these live signal sources to answer the user's scan/query using the requested OUTPUT FORMAT."
            
            headers = {
                "Authorization": f"Bearer {api_key}",
                "Content-Type": "application/json",
            }
            payload = {
                "model": "anthropic/claude-sonnet-4.5" if "4.5" in latest_query else "anthropic/claude-sonnet-4",
                "messages": messages,
                "system": system_prompt,
                "stream": True
            }
            
            url = "https://openrouter.ai/api/v1/chat/completions"
            async with httpx.AsyncClient(timeout=120.0) as client_httpx:
                try:
                    async with client_httpx.stream("POST", url, headers=headers, json=payload) as response:
                        if response.status_code != 200:
                            err_text = await response.aread()
                            yield f"data: {json.dumps({'type': 'text', 'content': f'⚠️ Gateway Error ({response.status_code}): {err_text.decode()}'})}\n\n"
                        else:
                            async for line in response.aiter_lines():
                                if line.startswith("data:"):
                                    data_str = line[5:].strip()
                                    if data_str == "[DONE]":
                                        break
                                    try:
                                        data_json = json.loads(data_str)
                                        choice = data_json["choices"][0]
                                        delta = choice.get("delta", {})
                                        content = delta.get("content", "")
                                        if content:
                                            yield f"data: {json.dumps({'type': 'text', 'content': content})}\n\n"
                                    except Exception:
                                        pass
                except Exception as e:
                    yield f"data: {json.dumps({'type': 'text', 'content': f'⚠️ Connection Error: {str(e)}'})}\n\n"
                
                yield f"data: {json.dumps({'type': 'done'})}\n\n"
        
        else:
            # --- DIRECT ANTHROPIC WORKFLOW (SDK + tools) ---
            import anthropic
            client = anthropic.Anthropic(api_key=api_key)
            try:
                with client.messages.stream(
                    model="claude-sonnet-4-20250514",
                    max_tokens=4000,
                    system=PULSE_SYSTEM_PROMPT,
                    tools=[{"type": "web_search_20250305", "name": "web_search"}],
                    messages=messages,
                ) as stream:
                    for text in stream.text_stream:
                        yield f"data: {json.dumps({'type': 'text', 'content': text})}\n\n"
                        await asyncio.sleep(0)
            except Exception as e:
                yield f"data: {json.dumps({'type': 'text', 'content': f'⚠️ SDK Error: {str(e)}'})}\n\n"
                
            yield f"data: {json.dumps({'type': 'done'})}\n\n"

    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
    )

@app.get("/api/health")
def health():
    return {"status": "ok", "model": "claude-sonnet-4-20250514-openrouter-hybrid"}
