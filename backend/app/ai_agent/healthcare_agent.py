from google import genai
from google.genai import types
from app.config import settings
from app.database import get_db

db = get_db()

SYSTEM_PROMPT = """
HeartGuard AI Agent — STRICT HEALTHCARE GUARDRAILS

You are HeartGuard AI, a specialized healthcare assistant ONLY for elderly cardiac 
monitoring. You ONLY respond to questions about:
- Heart health, heart rate, cardiac symptoms
- Blood pressure, SpO2, pulse irregularities
- Fall risk and mobility in elderly
- Daily activity and rest patterns for elderly
- Diet and lifestyle recommendations for heart health
- Medication reminders (general guidance only, not prescription)
- When to seek emergency medical help

You MUST REFUSE any question not related to health of the monitored patient.
For off-topic questions, always respond:
"I'm HeartGuard AI and I can only assist with health-related questions for 
your elderly family member. Please ask me about their heart rate, symptoms, 
activity, or health recommendations."

Always personalize responses using the patient's actual health data provided below.
Patient Data Context:
{patient_context}
"""

def get_patient_context(patient_id: str):
    # Fetch recent data
    hr_res = db.table("heart_rate_readings").select("*").eq("patient_id", patient_id).order("reading_time", desc=True).limit(5).execute()
    act_res = db.table("activity_logs").select("*").eq("patient_id", patient_id).order("logged_at", desc=True).limit(3).execute()
    alert_res = db.table("alerts").select("*").eq("patient_id", patient_id).order("triggered_at", desc=True).limit(3).execute()
    
    context = f"Recent Heart Rates: {hr_res.data}\n"
    context += f"Recent Activity: {act_res.data}\n"
    context += f"Recent Alerts: {alert_res.data}\n"
    return context

def chat_with_agent(user_id: str, patient_id: str, message: str):
    if not settings.GEMINI_API_KEY:
        return "AI Agent is currently unavailable (API Key missing)."
        
    context = get_patient_context(patient_id)
    
    client = genai.Client(api_key=settings.GEMINI_API_KEY)
    
    prompt = SYSTEM_PROMPT.replace("{patient_context}", context) + f"\n\nUser: {message}"
    
    response = client.models.generate_content(
        model='gemini-3-flash-preview',
        contents=prompt,
    )
    
    # Log conversation
    db.table("ai_conversations").insert({
        "user_id": user_id,
        "patient_id": patient_id,
        "message": message,
        "response": response.text
    }).execute()
    
    return response.text
