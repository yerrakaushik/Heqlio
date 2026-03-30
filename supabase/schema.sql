-- Users / Auth (extends Supabase auth.users)
CREATE TABLE profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  full_name TEXT,
  phone TEXT,
  role TEXT CHECK (role IN ('patient', 'family', 'doctor')),
  expo_push_token TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Patients (elderly wearing the band)
CREATE TABLE patients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES profiles(id),
  age INTEGER,
  blood_group TEXT,
  medical_history TEXT[],
  emergency_contacts TEXT[],
  device_id TEXT UNIQUE,          -- wristband device ID
  device_battery INTEGER,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Family Members linked to patients
CREATE TABLE family_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id UUID REFERENCES patients(id),
  profile_id UUID REFERENCES profiles(id),
  relation TEXT,
  is_primary_contact BOOLEAN DEFAULT false,
  notify_sms BOOLEAN DEFAULT true,
  notify_push BOOLEAN DEFAULT true
);

-- Heart Rate Readings (from wristband)
CREATE TABLE heart_rate_readings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id UUID REFERENCES patients(id),
  bpm INTEGER NOT NULL,
  spo2 FLOAT,                     -- Blood oxygen %
  is_irregular BOOLEAN DEFAULT false,
  reading_time TIMESTAMPTZ DEFAULT NOW()
);

-- Daily Activity Logs
CREATE TABLE activity_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id UUID REFERENCES patients(id),
  activity_type TEXT CHECK (activity_type IN ('walking', 'resting', 'sleeping', 'standing', 'unknown')),
  steps INTEGER DEFAULT 0,
  duration_minutes INTEGER,
  calories_burned FLOAT,
  logged_at TIMESTAMPTZ DEFAULT NOW()
);

-- Fall Detection Events
CREATE TABLE fall_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id UUID REFERENCES patients(id),
  detected_at TIMESTAMPTZ DEFAULT NOW(),
  location_lat FLOAT,
  location_lng FLOAT,
  severity TEXT CHECK (severity IN ('mild', 'moderate', 'severe')),
  alert_triggered BOOLEAN DEFAULT false,
  resolved BOOLEAN DEFAULT false
);

-- Alerts (Emergency + Health)
CREATE TABLE alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id UUID REFERENCES patients(id),
  alert_type TEXT CHECK (alert_type IN ('fall', 'low_heart_rate', 'high_heart_rate', 'low_spo2', 'irregular_pulse', 'inactivity')),
  severity TEXT CHECK (severity IN ('low', 'medium', 'high', 'critical')),
  message TEXT,
  is_acknowledged BOOLEAN DEFAULT false,
  triggered_at TIMESTAMPTZ DEFAULT NOW(),
  acknowledged_at TIMESTAMPTZ
);

-- AI Agent Conversations
CREATE TABLE ai_conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id),
  patient_id UUID REFERENCES patients(id),
  message TEXT,
  response TEXT,
  is_health_related BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- AI Recommendations
CREATE TABLE ai_recommendations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id UUID REFERENCES patients(id),
  recommendation_type TEXT CHECK (recommendation_type IN ('diet', 'activity', 'medication_reminder', 'doctor_visit', 'lifestyle')),
  title TEXT,
  description TEXT,
  priority TEXT CHECK (priority IN ('low', 'medium', 'high')),
  is_read BOOLEAN DEFAULT false,
  generated_at TIMESTAMPTZ DEFAULT NOW()
);
