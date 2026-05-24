// ======================================
// NEBULA HEALTH — DATA FILE
// All static data and configurations
// ======================================

const NEBULA_DATA = {

  doctors: [
    { id: 1, name: "Dr. Amara Osei", specialty: "Cardiology", emoji: "👩‍⚕️", rating: 4.9, reviews: 312, patients: 1240, exp: "14 yrs", status: "online", email: "amara.osei@nebula-health.com", phone: "+1 (555) 0101", bio: "Renowned cardiologist specializing in heart failure, arrhythmias, and preventive cardiology. Fellow of the American College of Cardiology.", availability: "Mon–Fri, 9AM–5PM", category: "cardiology", languages: "English, French, Twi" },
    { id: 2, name: "Dr. Marcus Webb", specialty: "Neurology", emoji: "👨‍⚕️", rating: 4.8, reviews: 198, patients: 890, exp: "11 yrs", status: "online", email: "marcus.webb@nebula-health.com", phone: "+1 (555) 0102", bio: "Expert neurologist with deep focus on epilepsy, migraines, and neurodegenerative diseases. Published researcher at Stanford.", availability: "Tue–Sat, 10AM–6PM", category: "neurology", languages: "English, Spanish" },
    { id: 3, name: "Dr. Rina Patel", specialty: "Pediatrics", emoji: "👩‍⚕️", rating: 5.0, reviews: 407, patients: 2100, exp: "16 yrs", status: "online", email: "rina.patel@nebula-health.com", phone: "+1 (555) 0103", bio: "Board-certified pediatrician dedicated to comprehensive child healthcare from newborns through adolescents. Expert in developmental disorders.", availability: "Mon–Fri, 8AM–4PM", category: "pediatrics", languages: "English, Hindi, Gujarati" },
    { id: 4, name: "Dr. James Holden", specialty: "Oncology", emoji: "👨‍⚕️", rating: 4.7, reviews: 163, patients: 680, exp: "20 yrs", status: "offline", email: "james.holden@nebula-health.com", phone: "+1 (555) 0104", bio: "Senior oncologist specializing in hematologic malignancies and precision medicine. Former director at Johns Hopkins Cancer Center.", availability: "Mon, Wed, Fri, 9AM–3PM", category: "oncology", languages: "English" },
    { id: 5, name: "Dr. Sofia Mendes", specialty: "General Practice", emoji: "👩‍⚕️", rating: 4.9, reviews: 521, patients: 3200, exp: "9 yrs", status: "online", email: "sofia.mendes@nebula-health.com", phone: "+1 (555) 0105", bio: "Compassionate GP focused on holistic primary care, chronic disease management, and preventive health. Fluent in 4 languages.", availability: "Mon–Sat, 8AM–6PM", category: "general", languages: "English, Portuguese, Spanish, French" },
    { id: 6, name: "Dr. Kwame Asante", specialty: "Neurology", emoji: "👨‍⚕️", rating: 4.8, reviews: 142, patients: 770, exp: "13 yrs", status: "online", email: "kwame.asante@nebula-health.com", phone: "+1 (555) 0106", bio: "Specialist in stroke prevention, cognitive disorders, and neuro-rehabilitation. Pioneer of teleneurology in West Africa.", availability: "Mon–Thu, 9AM–5PM", category: "neurology", languages: "English, Twi, Ga" },
    { id: 7, name: "Dr. Yuki Tanaka", specialty: "Cardiology", emoji: "👩‍⚕️", rating: 4.9, reviews: 278, patients: 1100, exp: "18 yrs", status: "offline", email: "yuki.tanaka@nebula-health.com", phone: "+1 (555) 0107", bio: "Interventional cardiologist with expertise in complex angioplasty and structural heart disease. Harvard Medical School graduate.", availability: "Tue–Fri, 8AM–4PM", category: "cardiology", languages: "English, Japanese" },
    { id: 8, name: "Dr. Emeka Nwosu", specialty: "Oncology", emoji: "👨‍⚕️", rating: 4.6, reviews: 134, patients: 520, exp: "8 yrs", status: "online", email: "emeka.nwosu@nebula-health.com", phone: "+1 (555) 0108", bio: "Focused on lung and colorectal cancers with a passion for immunotherapy and targeted therapies. Active clinical trial investigator.", availability: "Mon, Tue, Thu, 10AM–5PM", category: "oncology", languages: "English, Igbo" },
    { id: 9, name: "Dr. Priya Sharma", specialty: "General Practice", emoji: "👩‍⚕️", rating: 4.8, reviews: 389, patients: 2800, exp: "12 yrs", status: "online", email: "priya.sharma@nebula-health.com", phone: "+1 (555) 0109", bio: "Dedicated general practitioner with special interest in women's health, nutrition counseling, and mental wellness integration.", availability: "Mon–Fri, 9AM–5PM", category: "general", languages: "English, Hindi" },
  ],

  symptoms: {
    head: ["Headache", "Migraine", "Dizziness", "Blurred vision", "Ringing in ears", "Memory loss", "Confusion", "Fainting", "Jaw pain", "Eye redness"],
    chest: ["Chest pain", "Shortness of breath", "Palpitations", "Chest tightness", "Wheezing", "Coughing", "Coughing blood", "Rapid heartbeat", "Irregular heartbeat"],
    abdomen: ["Abdominal pain", "Nausea", "Vomiting", "Diarrhea", "Constipation", "Bloating", "Heartburn", "Loss of appetite", "Blood in stool", "Jaundice"],
    limbs: ["Joint pain", "Muscle weakness", "Swelling", "Numbness", "Tingling", "Cramps", "Limited mobility", "Back pain", "Knee pain", "Shoulder pain"],
    skin: ["Rash", "Itching", "Hives", "Skin discoloration", "Dry skin", "Peeling", "Blisters", "Bruising", "Swollen lymph nodes"],
    general: ["Fever", "Fatigue", "Night sweats", "Weight loss", "Weight gain", "Chills", "Loss of smell", "Loss of taste", "Sleep problems", "Anxiety"]
  },

  diagnoses: {
    head: {
      mild: { condition: "Tension Headache / Eye Strain", description: "Your symptoms suggest mild tension headache, possibly from stress or screen fatigue.", recommendations: ["Rest in a quiet, dim room", "Apply a cool compress to forehead", "Stay hydrated — drink 2 glasses of water", "Try a gentle neck stretch", "Over-the-counter pain relief (Paracetamol)"], urgency: "low", specialist: "General Practice" },
      moderate: { condition: "Migraine or Sinusitis", description: "Moderate head symptoms may indicate migraine or sinus inflammation.", recommendations: ["Avoid bright lights and loud noises", "Try a hot or cold compress", "Anti-nausea medication if needed", "Rest in a dark room for 1–2 hours", "Consult a doctor if lasting over 72 hours"], urgency: "medium", specialist: "Neurology" },
      severe: { condition: "Possible Neurological Event", description: "⚠️ Severe head symptoms need urgent evaluation — could indicate increased intracranial pressure.", recommendations: ["Seek immediate medical attention", "Do NOT drive yourself", "Avoid pain medication until evaluated", "Note time symptoms began"], urgency: "high", specialist: "Neurology" }
    },
    chest: {
      mild: { condition: "Mild Musculoskeletal Discomfort", description: "Symptoms appear consistent with minor musculoskeletal strain or mild acid reflux.", recommendations: ["Avoid heavy lifting", "Antacids if related to eating", "Rest and gentle stretching", "Monitor for worsening"], urgency: "low", specialist: "General Practice" },
      moderate: { condition: "Possible Respiratory Infection or GERD", description: "Your chest symptoms may indicate a respiratory issue or gastroesophageal reflux disease.", recommendations: ["Avoid trigger foods (spicy, acidic)", "Sleep with head elevated", "Consult a doctor for a chest X-ray", "Avoid strenuous activity"], urgency: "medium", specialist: "General Practice" },
      severe: { condition: "⚠️ Possible Cardiac or Pulmonary Emergency", description: "URGENT: Severe chest symptoms could indicate a cardiac event, pulmonary embolism, or pneumothorax.", recommendations: ["CALL 911 OR EMERGENCY SERVICES NOW", "Chew aspirin (if not allergic) while waiting", "Sit upright — do not lie down", "Do not drive yourself to hospital"], urgency: "critical", specialist: "Cardiology" }
    },
    abdomen: {
      mild: { condition: "Indigestion / IBS", description: "Mild abdominal symptoms likely indicate indigestion or irritable bowel syndrome.", recommendations: ["Eat smaller, more frequent meals", "Avoid fatty and spicy foods", "Probiotics may help", "Track food triggers"], urgency: "low", specialist: "General Practice" },
      moderate: { condition: "Gastritis or Food Intolerance", description: "Moderate symptoms suggest gastritis, food intolerance, or early gastrointestinal infection.", recommendations: ["Clear fluids for 24 hours", "BRAT diet (bananas, rice, applesauce, toast)", "Avoid dairy and alcohol", "Consult doctor if no improvement in 48 hours"], urgency: "medium", specialist: "General Practice" },
      severe: { condition: "Possible Appendicitis or GI Emergency", description: "URGENT: Severe abdominal pain may indicate appendicitis, intestinal obstruction, or peritonitis.", recommendations: ["Go to emergency room immediately", "Do NOT eat or drink anything", "Note exact pain location", "Inform doctors of all medications"], urgency: "critical", specialist: "General Practice" }
    },
    limbs: {
      mild: { condition: "Muscle Fatigue or Minor Injury", description: "Mild limb symptoms consistent with overuse, minor strain, or dehydration.", recommendations: ["Rest the affected area", "Ice for 20 mins every 2 hours", "Gentle stretching after 48 hours", "Ensure adequate potassium intake"], urgency: "low", specialist: "General Practice" },
      moderate: { condition: "Possible Arthritis or Nerve Compression", description: "Your symptoms may indicate early arthritis, repetitive strain, or a pinched nerve.", recommendations: ["Anti-inflammatory medication (Ibuprofen)", "Avoid repetitive movements", "Physical therapy evaluation recommended", "Hot/cold therapy alternating"], urgency: "medium", specialist: "General Practice" },
      severe: { condition: "Possible Deep Vein Thrombosis or Fracture", description: "Severe limb symptoms could indicate DVT, compartment syndrome, or fracture.", recommendations: ["Seek urgent medical care", "Do NOT massage a swollen, painful leg", "Keep limb elevated if possible", "Immediate X-ray or ultrasound needed"], urgency: "high", specialist: "General Practice" }
    },
    skin: {
      mild: { condition: "Contact Dermatitis or Dry Skin", description: "Mild skin symptoms suggest contact irritation or environmental dryness.", recommendations: ["Moisturize with fragrance-free lotion", "Identify and avoid irritants", "Cool compress for itching", "Hypoallergenic soap recommended"], urgency: "low", specialist: "General Practice" },
      moderate: { condition: "Eczema or Allergic Reaction", description: "Moderate skin symptoms may indicate eczema flare-up or allergic contact dermatitis.", recommendations: ["Topical corticosteroid cream (mild)", "Antihistamine for itch relief", "Avoid known allergens", "See dermatologist if worsening"], urgency: "medium", specialist: "General Practice" },
      severe: { condition: "Possible Severe Allergic Reaction or Infection", description: "Severe skin symptoms need urgent evaluation — potential systemic infection or anaphylaxis.", recommendations: ["Seek emergency care if having trouble breathing", "Use prescribed EpiPen if available", "Avoid triggers completely", "Do NOT scratch — risk of infection"], urgency: "high", specialist: "General Practice" }
    },
    general: {
      mild: { condition: "Common Cold or Mild Viral Infection", description: "General symptoms consistent with a mild viral upper respiratory tract infection.", recommendations: ["Rest and increase fluid intake", "Vitamin C and Zinc supplements", "Paracetamol for fever relief", "Monitor for worsening over 3 days"], urgency: "low", specialist: "General Practice" },
      moderate: { condition: "Influenza or Bacterial Infection", description: "Moderate general symptoms suggest influenza or possible bacterial infection requiring attention.", recommendations: ["Rest completely for 48–72 hours", "Fever management with paracetamol", "Electrolyte replacement fluids", "Consult doctor if fever exceeds 39.5°C / 103°F"], urgency: "medium", specialist: "General Practice" },
      severe: { condition: "Possible Systemic Infection or Sepsis Risk", description: "URGENT: Severe general symptoms may indicate a serious infection, immune crisis, or sepsis.", recommendations: ["Seek immediate emergency care", "Blood tests and cultures needed urgently", "IV fluids and monitoring required", "Do not delay — sepsis is time-critical"], urgency: "critical", specialist: "General Practice" }
    }
  },

  patientHistory: {
    overview: {
      bloodType: "O+",
      weight: "74 kg",
      height: "178 cm",
      bmi: "23.4",
      allergies: ["Penicillin", "Sulfonamides"],
      conditions: ["Hypertension (managed)", "Seasonal Allergies"],
      lastVisit: "March 15, 2025",
      nextVisit: "June 22, 2025"
    },
    vitals: [
      { label: "Blood Pressure", value: "118", unit: "/ 76 mmHg", status: "normal", percent: 75, color: "#00e676" },
      { label: "Heart Rate", value: "72", unit: "BPM", status: "normal", percent: 72, color: "#00f5d4" },
      { label: "Blood Glucose", value: "95", unit: "mg/dL", status: "normal", percent: 60, color: "#0066ff" },
      { label: "Oxygen Saturation", value: "98", unit: "%", status: "normal", percent: 98, color: "#7b2ff7" },
      { label: "BMI", value: "23.4", unit: "kg/m²", status: "normal", percent: 65, color: "#f0c040" },
      { label: "Temperature", value: "36.8", unit: "°C", status: "normal", percent: 68, color: "#ff7043" }
    ],
    conditions: [
      { name: "Essential Hypertension", icd: "I10", diagnosed: "Jan 2022", status: "Managed", medication: "Lisinopril 10mg" },
      { name: "Seasonal Allergic Rhinitis", icd: "J30.1", diagnosed: "Mar 2018", status: "Recurring", medication: "Cetirizine 10mg" },
      { name: "Vitamin D Deficiency", icd: "E55.9", diagnosed: "Aug 2023", status: "Resolved", medication: "Vit D3 (completed)" }
    ],
    labResults: [
      { test: "Complete Blood Count", date: "Mar 2025", result: "Normal", status: "normal" },
      { test: "Lipid Panel (Total Cholesterol)", date: "Mar 2025", result: "185 mg/dL", status: "normal" },
      { test: "HbA1c", date: "Mar 2025", result: "5.4%", status: "normal" },
      { test: "TSH (Thyroid)", date: "Jan 2025", result: "2.1 mIU/L", status: "normal" },
      { test: "Vitamin D (25-OH)", date: "Jan 2025", result: "42 ng/mL", status: "normal" },
      { test: "LDL Cholesterol", date: "Mar 2025", result: "112 mg/dL", status: "low" }
    ]
  },

  recommendations: [
    { type: "nutrition", icon: "🥗", title: "Increase Omega-3 Intake", desc: "Based on your lipid profile, adding fatty fish (salmon, sardines) or flaxseed oil 3x per week can help optimize your LDL levels." },
    { type: "exercise", icon: "🚶", title: "Daily 30-Min Walks", desc: "Moderate aerobic exercise for 30 minutes daily is proven to lower blood pressure by 5–8 mmHg and improve cardiovascular health." },
    { type: "mental", icon: "🧘", title: "Mindfulness Practice", desc: "Daily 10-minute meditation can reduce cortisol levels significantly. Apps like Calm or Headspace offer guided sessions for beginners." },
    { type: "sleep", icon: "😴", title: "Consistent Sleep Schedule", desc: "Aim for 7–9 hours nightly at consistent times. Sleep irregularity is linked to increased hypertension and metabolic disorders." },
    { type: "hydration", icon: "💧", title: "Optimal Hydration", desc: "Your activity level suggests 2.5–3L daily water intake. Proper hydration supports kidney function and blood pressure regulation." },
    { type: "nutrition", icon: "🩺", title: "Reduce Sodium Intake", desc: "Limit sodium to under 1,500mg/day to better manage your hypertension. Avoid processed foods and use herbs instead of salt." }
  ]
};