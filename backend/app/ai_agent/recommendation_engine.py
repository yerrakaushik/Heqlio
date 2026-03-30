from app.database import get_db
from app.config import settings
from google import genai
from google.genai import types
import json

db = get_db()

def get_patient_summary(patient_id: str):
    hr_res = db.table("heart_rate_readings").select("*").eq("patient_id", patient_id).order("reading_time", desc=True).limit(10).execute()
    act_res = db.table("activity_logs").select("*").eq("patient_id", patient_id).order("logged_at", desc=True).limit(5).execute()
    alert_res = db.table("alerts").select("*").eq("patient_id", patient_id).order("triggered_at", desc=True).limit(5).execute()
    
    return f"Heart Rates: {hr_res.data}\nActivity: {act_res.data}\nAlerts: {alert_res.data}"

def generate_recommendations(patient_id: str):
    if not settings.GEMINI_API_KEY:
        # Fallback to mock
        return [
            {"type": "diet", "title": "Hydration Reminder", "desc": "Ensure the patient drinks at least 6 glasses of water today.", "priority": "low"},
            {"type": "activity", "title": "Evening Walk", "desc": "A gentle 15-minute walk after dinner helps digestion and heart health.", "priority": "medium"}
        ]
        
    context = get_patient_summary(patient_id)
    
    prompt = f"""
    Based on the following patient data, generate 3 personalized health recommendations for an elderly cardiac patient.
    Categories can be: diet, activity, doctor_visit, lifestyle.
    Priority can be: low, medium, high.
    
    Patient Data:
    {context}
    
    Return ONLY a JSON array of objects with keys: "type", "title", "desc", "priority".
    """
    
    client = genai.Client(api_key=settings.GEMINI_API_KEY)
    
    try:
        response = client.models.generate_content(
            model='gemini-3-flash-preview',
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
            ),
        )
        
        recs = json.loads(response.text)
        
        saved_recs = []
        for r in recs:
            res = db.table("ai_recommendations").insert({
                "patient_id": patient_id,
                "recommendation_type": r.get("type", "lifestyle"),
                "title": r.get("title", "Recommendation"),
                "description": r.get("desc", ""),
                "priority": r.get("priority", "low")
            }).execute()
            if res.data:
                saved_recs.append(res.data[0])
                
        return saved_recs
    except Exception as e:
        print(f"Error generating recommendations: {e}")
        return []
