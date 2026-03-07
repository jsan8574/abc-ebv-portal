window.ABC_EBV_DATA = {
  "payer": {
    "name": "ABC Insurance",
    "planType": "POS (Point of Service)",
    "planYear": "01/01/2026 – 12/31/2026"
  },
  "patients": [
    {
      "id": "p1",
      "memberId": "POS783920114",
      "group": "EMP4421",
      "name": "Michael Turner",
      "dob": "08/15/1982",
      "relationship": "Self",
      "eligibility": {
        "effective": "01/01/2026",
        "termination": "None on file",
        "status": "Active",
        "planYear": "01/01/2026 – 12/31/2026",
        "pcp": "Dr. Angela Morris",
        "referralRequired": "No (POS open access)"
      },
      "accumulators": {
        "Individual Deductible": "$1,000",
        "Deductible Met": "$400",
        "Remaining Deductible": "$600",
        "Out-of-Pocket Maximum": "$10,000",
        "OOP Met": "$1,200",
        "Remaining OOP": "$8,800"
      },
      "benefits": [
        {
          "service": "Office Visits",
          "inn": { "Copay": "$25 PCP / $30 Specialist", "Deductible": "Not Applicable", "Coinsurance": "100% of Contracted Rate" },
          "oon": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "60% Plan / 40% Member (UCR)" },
          "auth": "Not Required"
        },
        {
          "service": "Outpatient Surgery",
          "inn": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "90% Plan / 10% Member" },
          "oon": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "60% Plan / 40% Member (UCR)" },
          "auth": "Required"
        },
        {
          "service": "Inpatient Hospital",
          "inn": { "Copay": "$200 per admission", "Deductible": "Applied", "Coinsurance": "90% Plan / 10% Member" },
          "oon": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "60% Plan / 40% Member (UCR)" },
          "auth": "Required"
        },
        {
          "service": "Radiology / Imaging",
          "inn": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "100% of Contracted Rate" },
          "oon": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "60% Plan / 40% Member (UCR)" },
          "auth": "Required for High-Tech Imaging (MRI, CT)"
        },
        {
          "service": "Laboratory Services",
          "inn": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "100% of Contracted Rate" },
          "oon": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "60% Plan / 40% Member (UCR)" },
          "auth": "Not Required"
        },
        {
          "service": "Diagnostic Procedures",
          "inn": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "90% Plan / 10% Member" },
          "oon": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "60% Plan / 40% Member (UCR)" },
          "auth": "Not Required"
        },
        {
          "service": "DME",
          "inn": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "90% Plan / 10% Member" },
          "oon": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "50% Plan / 50% Member" },
          "auth": "Required"
        }
      ]
    },
    {
      "id": "p2",
      "memberId": "POS992871443",
      "group": "EMP4421",
      "name": "Rachel Simmons",
      "dob": "11/27/1979",
      "relationship": "Spouse",
      "eligibility": {
        "effective": "01/01/2026",
        "termination": "None on file",
        "status": "Active",
        "planYear": "01/01/2026 – 12/31/2026",
        "pcp": "Dr. Steven Cole",
        "referralRequired": "No (Open Access POS)"
      },
      "accumulators": {
        "Individual Deductible": "$1,000",
        "Deductible Met": "$850",
        "Remaining Deductible": "$150",
        "Out-of-Pocket Maximum": "$10,000",
        "OOP Met": "$3,200",
        "Remaining OOP": "$6,800"
      },
      "benefits": [
        {
          "service": "Office Visits",
          "inn": { "Copay": "$25 PCP / $30 Specialist", "Deductible": "Not Applicable", "Coinsurance": "100% Contracted Rate" },
          "oon": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "60% / 40%" },
          "auth": "Not Required"
        },
        {
          "service": "Outpatient Surgery",
          "inn": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "90% / 10%" },
          "oon": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "60% / 40%" },
          "auth": "Required"
        },
        {
          "service": "Inpatient Hospital",
          "inn": { "Copay": "$200 Admission", "Deductible": "Applied", "Coinsurance": "90% / 10%" },
          "oon": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "60% / 40%" },
          "auth": "Required"
        },
        {
          "service": "Radiology / Imaging",
          "inn": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "100% Contracted Rate" },
          "oon": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "60% / 40%" },
          "auth": "Required for MRI/CT"
        },
        {
          "service": "Laboratory Services",
          "inn": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "100% Contracted Rate" },
          "oon": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "60% / 40%" },
          "auth": "Not Required"
        },
        {
          "service": "Maternity Services",
          "inn": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "90% / 10%" },
          "oon": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "60% / 40%" },
          "auth": "Required for Delivery"
        },
        {
          "service": "DME",
          "inn": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "90% / 10%" },
          "oon": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "50% / 50%" },
          "auth": "Required"
        }
      ]
    },
    {
      "id": "p3",
      "memberId": "POS441287659",
      "group": "EMP4421",
      "name": "Daniel Cruz",
      "dob": "05/03/1990",
      "relationship": "Employee",
      "eligibility": {
        "effective": "03/01/2026",
        "termination": "None on file",
        "status": "Active",
        "planYear": "01/01/2026 – 12/31/2026",
        "pcp": "Dr. Maria Santos",
        "referralRequired": "No (Open Access POS)",
        "cob": "No other insurance on file"
      },
      "accumulators": {
        "Individual Deductible": "$1,000",
        "Deductible Met": "$0",
        "Remaining Deductible": "$1,000",
        "Out-of-Pocket Maximum": "$10,000",
        "OOP Met": "$0",
        "Remaining OOP": "$10,000"
      },
      "benefits": [
        {
          "service": "Office Visits",
          "inn": { "Copay": "$25 PCP / $30 Specialist", "Deductible": "Not Applicable", "Coinsurance": "100% Contracted Rate" },
          "oon": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "60% Plan / 40% Member (UCR)" },
          "auth": "Not Required"
        },
        {
          "service": "Outpatient Surgery",
          "inn": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "90% Plan / 10% Member" },
          "oon": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "60% / 40%" },
          "auth": "Required"
        },
        {
          "service": "Inpatient Hospital",
          "inn": { "Copay": "$200 per admission", "Deductible": "Applied", "Coinsurance": "90% / 10%" },
          "oon": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "60% / 40%" },
          "auth": "Required"
        },
        {
          "service": "Emergency Room",
          "inn": { "Copay": "$150 (waived if admitted)", "Deductible": "Applied", "Coinsurance": "90% / 10%" },
          "oon": { "Copay": "Same as In-Network", "Deductible": "Applied", "Coinsurance": "Same as In-Network" },
          "auth": "No Authorization Required (Emergency)"
        },
        {
          "service": "Radiology / Imaging",
          "inn": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "100% Contracted Rate" },
          "oon": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "60% / 40%" },
          "auth": "Required for MRI / CT / PET"
        },
        {
          "service": "Laboratory Services",
          "inn": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "100% Contracted Rate" },
          "oon": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "60% / 40%" },
          "auth": "Not Required"
        },
        {
          "service": "Preventive Services",
          "inn": { "Copay": "$0", "Deductible": "Not Applicable", "Coinsurance": "100% Covered" },
          "oon": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "60% / 40%" },
          "auth": "Not Required"
        },
        {
          "service": "Durable Medical Equipment (DME)",
          "inn": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "90% / 10%" },
          "oon": { "Copay": "Not Applicable", "Deductible": "Applied", "Coinsurance": "50% / 50%" },
          "auth": "Required"
        }
      ]
    }
  ],
  "authCodes": [
    { "code": "99213", "desc": "Established Patient Visit", "auth": false },
    { "code": "99214", "desc": "Established Patient Visit (Moderate)", "auth": false },
    { "code": "99204", "desc": "New Patient Visit", "auth": false },
    { "code": "99215", "desc": "Established Patient Visit (High)", "auth": false },
    { "code": "99406", "desc": "Smoking Cessation Counseling", "auth": false },
    { "code": "80053", "desc": "Comprehensive Metabolic Panel", "auth": false },
    { "code": "85025", "desc": "Complete Blood Count", "auth": false },
    { "code": "83036", "desc": "Hemoglobin A1c", "auth": false },
    { "code": "84443", "desc": "TSH", "auth": false },
    { "code": "80061", "desc": "Lipid Panel", "auth": false },
    { "code": "81001", "desc": "Urinalysis", "auth": false },
    { "code": "73562", "desc": "X-Ray Knee", "auth": false },
    { "code": "76700", "desc": "Abdominal Ultrasound", "auth": true },
    { "code": "73721", "desc": "MRI Knee (No Contrast)", "auth": true },
    { "code": "70450", "desc": "CT Head (No Contrast)", "auth": true },
    { "code": "29881", "desc": "Knee Arthroscopy", "auth": true },
    { "code": "45378", "desc": "Colonoscopy (Diagnostic)", "auth": true },
    { "code": "93000", "desc": "EKG", "auth": false },
    { "code": "20610", "desc": "Joint Injection", "auth": false },
    { "code": "J3301", "desc": "Kenalog Injection", "auth": false },
    { "code": "J1885", "desc": "Toradol Injection", "auth": false },
    { "code": "L1833", "desc": "Knee Brace", "auth": true },
    { "code": "E0607", "desc": "Glucose Monitor", "auth": true },
    { "code": "A4253", "desc": "Glucose Test Strips", "auth": false }
  ],
  "providers": [
    { "provider": "Dr. Michael Anderson", "npi": "1285634172", "specialization": "Family Medicine", "department": "Primary Care Department", "networkStatus": "In-Network" },
    { "provider": "Dr. Hannah Lee", "npi": "1719204857", "specialization": "Pediatrics", "department": "Primary Care Department", "networkStatus": "In-Network" },
    { "provider": "Dr. David Carter", "npi": "1527834691", "specialization": "Internal Medicine", "department": "Primary Care Department", "networkStatus": "In-Network" },

    { "provider": "Dr. Sarah Patel", "npi": "1847295631", "specialization": "Cardiology", "department": "Cardiology", "networkStatus": "In-Network" },
    { "provider": "Dr. Victor Gonzalez", "npi": "1917485263", "specialization": "Interventional Cardiology", "department": "Cardiology", "networkStatus": "Out-of-Network" },

    { "provider": "Dr. Daniel Kim", "npi": "1736458920", "specialization": "Gastroenterology", "department": "Gastroenterology", "networkStatus": "In-Network" },
    { "provider": "Dr. Amanda Foster", "npi": "1463725891", "specialization": "Hepatology", "department": "Gastroenterology", "networkStatus": "Out-of-Network" },

    { "provider": "Dr. James Walker", "npi": "1467385291", "specialization": "Orthopedic Surgery", "department": "Orthopedics", "networkStatus": "In-Network" },
    { "provider": "Dr. Nathan Brooks", "npi": "1674389250", "specialization": "Sports Medicine", "department": "Orthopedics", "networkStatus": "Out-of-Network" },

    { "provider": "Dr. Emily Rodriguez", "npi": "1928456734", "specialization": "Dermatology", "department": "Dermatology", "networkStatus": "In-Network" },

    { "provider": "Dr. Kevin Thompson", "npi": "1695742836", "specialization": "Pulmonology", "department": "Pulmonology", "networkStatus": "In-Network" },

    { "provider": "Dr. Aisha Rahman", "npi": "1578293640", "specialization": "Endocrinology", "department": "Endocrinology", "networkStatus": "In-Network" },

    { "provider": "Dr. Olivia Martinez", "npi": "1547296381", "specialization": "Obstetrics & Gynecology", "department": "OB-GYN", "networkStatus": "In-Network" },

    { "provider": "Dr. Laura Chen", "npi": "1356982471", "specialization": "Neurology", "department": "Neurology", "networkStatus": "Out-of-Network" },

    { "provider": "Dr. Ethan Brooks", "npi": "1674839205", "specialization": "Rheumatology", "department": "Rheumatology", "networkStatus": "In-Network" },

    { "provider": "Dr. Sophia Lin", "npi": "1827364590", "specialization": "Radiology", "department": "Imaging & Diagnostic Services", "networkStatus": "In-Network" }
  ]
};
