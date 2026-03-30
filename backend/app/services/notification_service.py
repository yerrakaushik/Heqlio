from app.database import get_db
from app.config import settings
from twilio.rest import Client
from exponent_server_sdk import (
    DeviceNotRegisteredError,
    PushClient,
    PushMessage,
    PushServerError,
    PushTicketError,
)
from requests.exceptions import ConnectionError, HTTPError
import logging

db = get_db()
logger = logging.getLogger(__name__)

def send_alert(patient_id: str, message: str, severity: str):
    # Fetch family members
    family_res = db.table("family_members").select("*, profiles(phone, expo_push_token)").eq("patient_id", patient_id).execute()
    
    for member in family_res.data:
        if member.get("notify_sms") and member.get("profiles", {}).get("phone"):
            phone = member["profiles"]["phone"]
            send_sms(phone, message)
            
        if member.get("notify_push") and member.get("profiles", {}).get("expo_push_token"):
            token = member["profiles"]["expo_push_token"]
            send_push_message(token, message, extra={"severity": severity})

def send_push_message(token, message, extra=None):
    try:
        response = PushClient().publish(
            PushMessage(to=token,
                        body=message,
                        data=extra))
    except PushServerError as exc:
        logger.error(f"Push Server Error: {exc.errors}")
        raise
    except (ConnectionError, HTTPError) as exc:
        logger.error(f"Connection Error: {exc}")
        raise

    try:
        response.validate_response()
    except DeviceNotRegisteredError:
        logger.warning(f"Device not registered: {token}")
    except PushTicketError as exc:
        logger.error(f"Push Ticket Error: {exc.push_response._asdict()}")
        raise

def send_sms(to_number: str, body: str):
    if not settings.TWILIO_ACCOUNT_SID or not settings.TWILIO_AUTH_TOKEN:
        logger.warning("Twilio credentials missing. SMS not sent.")
        return
        
    try:
        client = Client(settings.TWILIO_ACCOUNT_SID, settings.TWILIO_AUTH_TOKEN)
        message = client.messages.create(
            body=body,
            from_=settings.TWILIO_FROM_NUMBER,
            to=to_number
        )
        logger.info(f"SMS sent to {to_number}: {message.sid}")
    except Exception as e:
        logger.error(f"Failed to send SMS: {e}")
