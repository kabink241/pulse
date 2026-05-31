# backend/tasks.py
from celery import Celery
from celery.schedules import crontab
import anthropic, os
from prompts import PULSE_SYSTEM_PROMPT

celery_app = Celery('pulse', broker=os.getenv('REDIS_URL'))

celery_app.conf.beat_schedule = {
    'morning-scan': {
        'task': 'tasks.run_morning_scan',
        'schedule': crontab(hour=2, minute=45),  # 8:15 AM IST = 2:45 UTC
    },
}

@celery_app.task
def run_morning_scan():
    client = anthropic.Anthropic()
    response = client.messages.create(
        model="claude-sonnet-4-20250514",
        max_tokens=4000,
        system=PULSE_SYSTEM_PROMPT,
        tools=[{"type": "web_search_20250305", "name": "web_search"}],
        messages=[{"role": "user", "content": "SCAN — top 5 India market media signals today"}],
    )
    # Save to DB — implement with SignalHistory model
    print('Morning scan complete:', response.content[0].text[:200])