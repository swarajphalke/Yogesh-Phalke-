export const workerSchemes = [
  {
    id: "epfo",
    category: "central",
    badge: { en: "Central Govt", mr: "केंद्र सरकार" },
    title: {
      en: "EPFO / Provident Fund (PF)",
      mr: "ईपीएफओ / भविष्य निर्वाह निधी (पीएफ)",
    },
    summary: {
      en: "Long-term retirement savings, pension (EPS), and life insurance (EDLI) for salaried and industrial workers.",
      mr: "नोकरदार व औद्योगिक कामगारांसाठी निवृत्ती बचत, पेन्शन (ईपीएस) आणि जीवन विमा (ईडीएलआय) सुविधा.",
    },
    eligibility: {
      en: "Employees working in establishments with 20 or more workers.",
      mr: "२० किंवा अधिक कामगार असलेल्या कंपनी / संस्थेत काम करणारे कर्मचारी.",
    },
    benefits: {
      en: "Employer matches your PF contribution; interest-bearing savings, monthly pension after retirement, and partial withdrawal for medical/home/education needs.",
      mr: "कर्मचाऱ्याइतकेच योगदान कंपनी जमा करते; व्याजासह बचत, निवृत्तीनंतर पेन्शन आणि आजारपण, घर किंवा शिक्षणासाठी अंशतः रक्कम काढता येते.",
    },
    documents: {
      en: ["Aadhaar Card", "PAN Card", "Bank Account Passbook", "UAN Number"],
      mr: ["आधार कार्ड", "पॅन कार्ड", "बँक पासबुक", "यूएएन क्रमांक"],
    },
    url: "https://www.epfindia.gov.in/",
    portalLabel: { en: "Visit EPFO Portal", mr: "ईपीएफओ पोर्टल पहा" },
  },
  {
    id: "esic",
    category: "central",
    badge: { en: "Central Govt", mr: "केंद्र सरकार" },
    title: {
      en: "ESIC (Health & Medical Insurance)",
      mr: "ईएसआयसी (आरोग्य व वैद्यकीय विमा)",
    },
    summary: {
      en: "Comprehensive medical care, sickness pay, maternity benefit, and disability/dependent pension for insured workers and their families.",
      mr: "विमाधारक कामगार व त्यांच्या कुटुंबीयांसाठी मोफत उपचार, आजारपण भत्ता, प्रसूती लाभ आणि अपंगत्व/आश्रित पेन्शन.",
    },
    eligibility: {
      en: "Workers earning up to ₹21,000/month (₹25,000 for PwD) in covered factories/establishments (10+ workers in Maharashtra).",
      mr: "महिना ₹२१,००० पर्यंत वेतन (दिव्यांगांसाठी ₹२५,०००) असलेले कामगार (महाराष्ट्रात १०+ कामगार असलेल्या आस्थापना).",
    },
    benefits: {
      en: "Free treatment at ESI hospitals/dispensaries, cash compensation during sickness or injury, and maternity leave benefit for women workers.",
      mr: "ईएसआय रुग्णालयात मोफत उपचार, आजारपण किंवा अपघातादरम्यान आर्थिक भरपाई आणि महिला कामगारांसाठी प्रसूती रजेचा लाभ.",
    },
    documents: {
      en: ["Aadhaar Card", "Family Details", "Bank Account", "ESI IP Number / Pay Slip"],
      mr: ["आधार कार्ड", "कुटुंबाची माहिती", "बँक खाते", "ईएसआय क्रमांक / वेतन स्लिप"],
    },
    url: "https://www.esic.gov.in/",
    portalLabel: { en: "Visit ESIC Portal", mr: "ईएसआयसी पोर्टल पहा" },
  },
  {
    id: "eshram",
    category: "central",
    badge: { en: "Central Govt", mr: "केंद्र सरकार" },
    title: {
      en: "e-Shram Card (Unorganized Workers)",
      mr: "ई-श्रम कार्ड (असंघटित कामगार)",
    },
    summary: {
      en: "National database registration giving unorganized workers a unique identity card and easier access to social security schemes.",
      mr: "असंघटित क्षेत्रातील कामगारांसाठी राष्ट्रीय ओळखपत्र आणि विविध शासकीय कल्याणकारी योजनांचा लाभ मिळवून देणारे पोर्टल.",
    },
    eligibility: {
      en: "Unorganized workers aged 16–59 years (not an income tax payer, and not covered under EPFO/ESIC).",
      mr: "१६ ते ५९ वयोगटातील असंघटित कामगार (आयकरदाते व ईपीएफओ/ईएसआयसी सदस्य नसावेत).",
    },
    benefits: {
      en: "Unique 12-digit e-Shram card, ₹2 lakh accidental insurance cover (PMSBY linkage), and direct linkage to future government welfare schemes.",
      mr: "१२ अंकी ई-श्रम कार्ड, ₹२ लाखांपर्यंत अपघाती विमा संरक्षण (पीएमएसबीवाय अंतर्गत) आणि विविध शासकीय योजनांशी थेट जोडणी.",
    },
    documents: {
      en: ["Aadhaar Card", "Aadhaar-linked Mobile Number", "Bank Account Details"],
      mr: ["आधार कार्ड", "आधारशी जोडलेला मोबाईल नंबर", "बँक खात्याचा तपशील"],
    },
    url: "https://eshram.gov.in/",
    portalLabel: { en: "Register on e-Shram", mr: "ई-श्रम पोर्टल पहा" },
  },
  {
    id: "bocw",
    category: "state",
    badge: { en: "Maharashtra", mr: "महाराष्ट्र राज्य" },
    title: {
      en: "Construction Workers Welfare Board (BOCW)",
      mr: "बांधकाम कामगार कल्याण मंडळ (BOCW)",
    },
    summary: {
      en: "Dedicated welfare board for registered building and construction workers in Maharashtra offering financial, educational, and health assistance.",
      mr: "महाराष्ट्रातील नोंदणीकृत इमारत व इतर बांधकाम कामगारांसाठी आर्थिक, शैक्षणिक, आरोग्य व सुरक्षा साधने सहाय्य योजना.",
    },
    eligibility: {
      en: "Construction workers aged 18–60 years who have worked at least 90 days in the last 12 months.",
      mr: "१८ ते ६० वयोगटातील बांधकाम कामगार, ज्यांनी मागील १२ महिन्यांत किमान ९० दिवस बांधकाम केले आहे.",
    },
    benefits: {
      en: "Safety kits & toolkits, education scholarships for children, marriage & maternity assistance, medical aid, and housing/death benefit grants.",
      mr: "सुरक्षा किट व अवजारे, मुलांसाठी शिष्यवृत्ती, विवाह व प्रसूती सहाय्य, वैद्यकीय मदत आणि घरकुल/मृत्यू सहाय्य अनुदान.",
    },
    documents: {
      en: ["Aadhaar Card", "90-Day Work Certificate", "Bank Passbook", "Passport Photo", "Ration Card"],
      mr: ["आधार कार्ड", "९० दिवस कामाचे प्रमाणपत्र", "बँक पासबुक", "पासपोर्ट फोटो", "रेशन कार्ड"],
    },
    url: "https://mahabocw.in/",
    portalLabel: { en: "Visit MahaBOCW", mr: "महाबीओसीडब्ल्यू पोर्टल पहा" },
  },
  {
    id: "mgnrega",
    category: "state",
    badge: { en: "Central & State", mr: "केंद्र व राज्य" },
    title: {
      en: "MGNREGA (Employment Guarantee)",
      mr: "महात्मा गांधी रोजगार हमी योजना (मनरेगा)",
    },
    summary: {
      en: "Legal guarantee of at least 100 days of wage employment per financial year to rural households doing unskilled manual work.",
      mr: "ग्रामीण भागातील कुटुंबांना एका आर्थिक वर्षात किमान १०० दिवस अकुशल मजुरी कामाची कायदेशीर हमी देणारी योजना.",
    },
    eligibility: {
      en: "Adult members of rural households willing to do unskilled manual work (apply at local Gram Panchayat).",
      mr: "अकुशल काम करण्यास इच्छुक ग्रामीण कुटुंबातील प्रौढ सदस्य (स्थानिक ग्रामपंचायतीकडे अर्ज करा).",
    },
    benefits: {
      en: "Job card, assured wages paid directly to bank account, work within 5 km of village (or travel allowance), and unemployment allowance if work isn't provided.",
      mr: "जॉब कार्ड, थेट बँक खात्यात मजुरी, गावापासून ५ किमी अंतरात काम आणि काम न मिळाल्यास बेरोजगार भत्ता.",
    },
    documents: {
      en: ["Aadhaar Card", "Bank Passbook", "Passport Photos", "Household Address Proof"],
      mr: ["आधार कार्ड", "बँक पासबुक", "पासपोर्ट फोटो", "रहिवासी पुरावा"],
    },
    url: "https://nrega.dord.gov.in/",
    portalLabel: { en: "Visit NREGA Portal", mr: "मनरेगा पोर्टल पहा" },
  },
  {
    id: "pmsym",
    category: "central",
    badge: { en: "Central Govt", mr: "केंद्र सरकार" },
    title: {
      en: "PM-SYM Pension Scheme",
      mr: "पीएम श्रमयोगी मानधन पेन्शन योजना",
    },
    summary: {
      en: "Voluntary and contributory old-age pension scheme providing assured monthly pension after age 60 for unorganized workers.",
      mr: "असंघटित कामगारांसाठी वयाच्या ६० वर्षांनंतर खात्रीशीर मासिक पेन्शन देणारी ऐच्छिक व योगदान आधारित योजना.",
    },
    eligibility: {
      en: "Unorganized workers aged 18–40 years earning up to ₹15,000/month (not covered under EPFO/ESIC/NPS).",
      mr: "१८ ते ४० वयोगटातील असंघटित कामगार, मासिक उत्पन्न ₹१५,००० पर्यंत (ईपीएफओ/ईएसआयसी/एनपीएस सदस्य नसलेले).",
    },
    benefits: {
      en: "Guaranteed ₹3,000 monthly pension after turning 60; Government contributes an equal matching amount to your monthly contribution.",
      mr: "वय ६० पूर्ण झाल्यानंतर दरमहा ₹३,००० खात्रीशीर पेन्शन; तुमच्या मासिक योगदानाइतकीच रक्कम सरकार जमा करते.",
    },
    documents: {
      en: ["Aadhaar Card", "Savings Bank / Jan Dhan Account (IFSC)", "Mobile Number"],
      mr: ["आधार कार्ड", "बचत बँक / जनधन खाते (IFSC)", "मोबाईल नंबर"],
    },
    url: "https://maandhan.in/",
    portalLabel: { en: "Visit Maandhan Portal", mr: "मानधन पोर्टल पहा" },
  },
  {
    id: "mlwb",
    category: "state",
    badge: { en: "Maharashtra", mr: "महाराष्ट्र राज्य" },
    title: {
      en: "Maharashtra Labour Welfare Board",
      mr: "महाराष्ट्र कामगार कल्याण मंडळ",
    },
    summary: {
      en: "State welfare schemes covering education scholarships, sports/cultural programs, and health & family support for industrial workers.",
      mr: "औद्योगिक कामगार आणि त्यांच्या कुटुंबीयांसाठी शिष्यवृत्ती, क्रीडा-सांस्कृतिक उपक्रम आणि आरोग्य व कौटुंबिक सहाय्य योजना.",
    },
    eligibility: {
      en: "Workers employed in factories, shops, and establishments covered under the Maharashtra Labour Welfare Fund Act.",
      mr: "महाराष्ट्र कामगार कल्याण निधी कायद्याखालील कारखाने, दुकाने व आस्थापनांमध्ये काम करणारे कामगार.",
    },
    benefits: {
      en: "Educational scholarships for workers' children, textbook/coaching aid, medical assistance, and community welfare centres.",
      mr: "कामगारांच्या मुलांसाठी शैक्षणिक शिष्यवृत्ती, पाठ्यपुस्तक मदत, वैद्यकीय सहाय्य आणि कामगार कल्याण केंद्रे.",
    },
    documents: {
      en: ["Aadhaar Card", "Employer / Service Certificate", "Bank Passbook", "Fee Receipt (for scholarship)"],
      mr: ["आधार कार्ड", "नोकरीचे / कंपनीचे प्रमाणपत्र", "बँक पासबुक", "फी पावती (शिष्यवृत्तीसाठी)"],
    },
    url: "https://public.mlwb.in/",
    portalLabel: { en: "Visit MLWB Portal", mr: "कामगार कल्याण पोर्टल पहा" },
  },
];

export const workerRights = [
  {
    id: "min-wage",
    category: "salary",
    icon: "wallet",
    title: { en: "Minimum Wages", mr: "किमान वेतन" },
    summary: {
      en: "No employer can legally pay less than the government-notified minimum wage for your skill level and industry zone.",
      mr: "कोणतीही कंपनी किंवा मालक तुमच्या कौशल्याच्या व क्षेत्राच्या शासकीय किमान वेतनापेक्षा कमी पगार देऊ शकत नाही.",
    },
    points: {
      en: [
        "Rates vary by skill category (unskilled, semi-skilled, skilled) and zone.",
        "Always ask for a written pay slip or bank transfer record.",
      ],
      mr: [
        "दर अकुशल, अर्धकुशल, कुशल आणि झोननुसार सरकारकडून निश्चित केले जातात.",
        "पगाराची लिखित स्लिप किंवा बँक खात्यातील नोंद नेहमी जपून ठेवा.",
      ],
    },
    action: {
      en: "If paid less, keep attendance proof and contact the Labour Office or our Help Desk.",
      mr: "कमी वेतन मिळत असल्यास हजेरीचा पुरावा ठेवून कामगार कार्यालय किंवा मदत कक्षाशी संपर्क साधा.",
    },
  },
  {
    id: "overtime",
    category: "salary",
    icon: "clock",
    title: { en: "Overtime Pay", mr: "ओव्हरटाईम मोबदला" },
    summary: {
      en: "Extra hours worked beyond standard daily or weekly limits must be paid at double (2×) the normal hourly wage rate.",
      mr: "नियमित कामाच्या तासांपेक्षा जास्त वेळ काम केल्यास त्याचे दामदुप्पट (२×) दराने वेतन मिळणे हा तुमचा हक्क आहे.",
    },
    points: {
      en: [
        "Applies to work beyond 8–9 hours/day or 48 hours/week in covered workplaces.",
        "Overtime hours should be recorded on your attendance register and pay slip.",
      ],
      mr: [
        "दररोज ८–९ तास किंवा आठवड्याला ४८ तासांपेक्षा जास्त कामावर ओव्हरटाईम लागू होतो.",
        "ओव्हरटाईम तासांची नोंद हजेरीपत्रक व पगार स्लिपवर असणे आवश्यक आहे.",
      ],
    },
    action: {
      en: "Maintain your own daily photo/note record of entry and exit times.",
      mr: "कामावर येण्या-जाण्याच्या वेळेची स्वतःची दैनंदिन नोंद किंवा फोटो जतन करा.",
    },
  },
  {
    id: "working-hours",
    category: "safety",
    icon: "calendar",
    title: { en: "Working Hours & Weekly Off", mr: "कामाचे तास व साप्ताहिक सुट्टी" },
    summary: {
      en: "Standard workweek is capped at 48 hours with a mandatory rest break and at least one paid weekly off.",
      mr: "आठवड्याचे नियमित कामाचे तास कमाल ४८ असून विश्रांतीची सुट्टी व आठवड्यातून एक साप्ताहिक सुट्टी बंधनकारक आहे.",
    },
    points: {
      en: [
        "Mandatory rest interval (at least 30 minutes) after 5 hours of continuous work.",
        "One weekly holiday; if called to work on off-day, compensatory leave/extra pay applies.",
      ],
      mr: [
        "सतत ५ तास कामानंतर किमान ३० मिनिटांची विश्रांती देणे आवश्यक आहे.",
        "साप्ताहिक सुट्टीच्या दिवशी काम केल्यास बदली सुट्टी किंवा अतिरिक्त वेतन लागू होते.",
      ],
    },
    action: {
      en: "No one can force continuous shifts without rest or weekly offs.",
      mr: "विश्रांती किंवा साप्ताहिक सुट्टीशिवाय सलग काम करण्याची सक्ती करता येत नाही.",
    },
  },
  {
    id: "pf-esi",
    category: "socialSecurity",
    icon: "shield",
    title: { en: "PF & ESI Rights", mr: "पीएफ आणि ईएसआय हक्क" },
    summary: {
      en: "If PF or ESI is deducted from your salary, the employer must deposit it along with their share on time every month.",
      mr: "तुमच्या पगारातून पीएफ किंवा ईएसआय कापला जात असल्यास, मालकाने स्वतःच्या हिस्स्यासह दरमहा वेळेवर जमा करणे बंधनकारक आहे.",
    },
    points: {
      en: [
        "Check your EPFO passbook monthly using your UAN to verify deposits.",
        "Contract workers are also eligible for PF & ESI through the principal employer/contractor.",
      ],
      mr: [
        "दरमहा यूएएन नंबरद्वारे ईपीएफओ पासबुक तपासून रक्कम जमा झाल्याची खात्री करा.",
        "कंत्राटी कामगारांनाही कंत्राटदार किंवा मुख्य कंपनीमार्फत पीएफ व ईएसआयचा हक्क असतो.",
      ],
    },
    action: {
      en: "Deducting PF from salary and not depositing it is a serious punishable offence.",
      mr: "पगारातून पीएफ कापून जमा न करणे हा गंभीर दंडनीय गुन्हा आहे.",
    },
  },
  {
    id: "bonus",
    category: "salary",
    icon: "gift",
    title: { en: "Annual Bonus", mr: "वार्षिक बोनस" },
    summary: {
      en: "Eligible employees in covered establishments (20+ workers) are entitled to an annual statutory bonus (generally 8.33% to 20%).",
      mr: "२० किंवा अधिक कामगार असलेल्या पात्र आस्थापनांमधील कर्मचाऱ्यांना वार्षिक कायदेशीर बोनस (सर्वसाधारणपणे ८.३३% ते २०%) मिळतो.",
    },
    points: {
      en: [
        "Must have worked at least 30 days in the financial year to qualify.",
        "Bonus must be paid within 8 months of the close of the accounting year.",
      ],
      mr: [
        "आर्थिक वर्षात किमान ३० दिवस काम केलेले कामगार पात्र ठरतात.",
        "आर्थिक वर्ष संपल्यानंतर ८ महिन्यांच्या आत बोनस देणे बंधनकारक आहे.",
      ],
    },
    action: {
      en: "Check bonus eligibility based on your basic wage and DA.",
      mr: "तुमच्या मूळ वेतन व महागाई भत्त्यानुसार बोनसची पात्रता तपासा.",
    },
  },
  {
    id: "gratuity",
    category: "socialSecurity",
    icon: "award",
    title: { en: "Gratuity Benefit", mr: "ग्रॅच्युइटी लाभ" },
    summary: {
      en: "A lump-sum loyalty benefit paid when leaving a job after completing 5 years of continuous service (or earlier in case of death/disablement).",
      mr: "सलग ५ वर्षांची सेवा पूर्ण केल्यानंतर नोकरी सोडताना किंवा निवृत्तीवेळी एकरकमी ग्रॅच्युइटी मिळण्याचा हक्क (मृत्यू/अपंगत्वात ५ वर्षांची अट नाही).",
    },
    points: {
      en: [
        "Applies to establishments with 10 or more employees.",
        "Formula: (Last drawn Basic + DA) × 15 × Years of service ÷ 26.",
      ],
      mr: [
        "१० किंवा अधिक कर्मचारी असलेल्या आस्थापनांना लागू.",
        "हिशोब: (शेवटचे मूळ वेतन + डीए) × १५ × सेवा वर्षे ÷ २६.",
      ],
    },
    action: {
      en: "Always keep appointment letters, experience certificates, and salary slips safe.",
      mr: "नेमणूक पत्र, अनुभव प्रमाणपत्र आणि वेतन स्लिप सुरक्षित जपून ठेवा.",
    },
  },
  {
    id: "safety",
    category: "safety",
    icon: "hardHat",
    title: { en: "Workplace Safety & PPE", mr: "कामाच्या ठिकाणची सुरक्षा" },
    summary: {
      en: "Employers must provide a safe working environment, clean drinking water, toilets, first aid, and free safety gear (PPE).",
      mr: "सुरक्षित कार्यस्थळ, पिण्याचे स्वच्छ पाणी, स्वच्छतागृहे, प्रथमोपचार पेटी आणि मोफत सुरक्षा साधने (पीपीई) देणे ही कंपनीची जबाबदारी आहे.",
    },
    points: {
      en: [
        "Helmet, gloves, safety shoes, and masks must be given free where required.",
        "Any serious workplace injury entitles you to medical care and compensation.",
      ],
      mr: [
        "गरजेनुसार हेल्मेट, हातमोजे, सेफ्टी शूज आणि मास्क मोफत मिळणे आवश्यक आहे.",
        "कामादरम्यान अपघात झाल्यास उपचार व योग्य नुकसानभरपाई मिळण्याचा हक्क आहे.",
      ],
    },
    action: {
      en: "Report unsafe machines or missing safety gear immediately before an accident occurs.",
      mr: "असुरक्षित यंत्रसामग्री किंवा सुरक्षा साधनांचा अभाव असल्यास तात्काळ तक्रार करा.",
    },
  },
  {
    id: "equal-pay",
    category: "protection",
    icon: "scale",
    title: { en: "Equal Pay for Equal Work", mr: "समान कामासाठी समान वेतन" },
    summary: {
      en: "Men and women performing the same or similar work must receive equal wages and equal opportunities without discrimination.",
      mr: "समान किंवा सारखेच काम करणाऱ्या महिला व पुरुष कामगारांना कोणत्याही भेदभावाशिवाय समान वेतन व संधी मिळालीच पाहिजे.",
    },
    points: {
      en: [
        "No wage discrimination based on gender during hiring or promotion.",
        "Women workers are also entitled to safe facilities and maternity benefits.",
      ],
      mr: [
        "भरती किंवा पदोन्नतीमध्ये लिंगभेदावर आधारित वेतन फरक बेकायदेशीर आहे.",
        "महिला कामगारांना सुरक्षित वातावरण आणि प्रसूती लाभ मिळण्याचा हक्क आहे.",
      ],
    },
    action: {
      en: "Speak up if unfair pay gaps exist for identical duties.",
      mr: "सारख्याच कामासाठी वेतनात अन्यायकारक तफावत असल्यास आवाज उठवा.",
    },
  },
  {
    id: "termination",
    category: "protection",
    icon: "alertTriangle",
    title: { en: "Protection Against Unfair Termination", mr: "बेकायदेशीर नोकरीवरून काढण्यापासून संरक्षण" },
    summary: {
      en: "Workers cannot be dismissed arbitrarily without proper notice, valid reason, inquiry (for misconduct), and legal dues settlement.",
      mr: "योग्य कारण, पूर्वसूचना, चौकशी (गैरवर्तनाच्या प्रकरणात) आणि सर्व थकीत देण्याशिवाय कामगाराला मनमानी पद्धतीने कामावरून काढता येत नाही.",
    },
    points: {
      en: [
        "Full & final settlement (pending salary, leave encashment) must be paid on exit.",
        "Never sign blank papers or forced resignation letters under pressure.",
      ],
      mr: [
        "नोकरी संपताना थकीत पगार व रजा रोखीकरण यांसह पूर्ण हिशोब मिळणे बंधनकारक आहे.",
        "दबावाखाली कोऱ्या कागदावर किंवा जबरदस्तीच्या राजीनाम्यावर सही करू नका.",
      ],
    },
    action: {
      en: "Keep written messages/notices and seek help immediately if terminated unfairly.",
      mr: "लेखी संदेश व नोटिसा जपून ठेवा आणि अन्याय झाल्यास तात्काळ मदत कक्षाशी संपर्क साधा.",
    },
  },
];

export const grievanceIssues = [
  {
    value: "salary",
    en: "Salary Delay / Less Wages",
    mr: "पगार थकीत / कमी वेतन",
  },
  {
    value: "pf-esi",
    en: "PF / ESI Not Deposited",
    mr: "पीएफ / ईएसआय जमा होत नाही",
  },
  {
    value: "overtime",
    en: "Overtime / Working Hours Issue",
    mr: "ओव्हरटाईम / कामाच्या तासांची समस्या",
  },
  {
    value: "safety",
    en: "Workplace Safety / Accident",
    mr: "कामाच्या ठिकाणची सुरक्षा / अपघात",
  },
  {
    value: "termination",
    en: "Harassment / Unfair Termination",
    mr: "छळ / बेकायदेशीर कामावरून काढणे",
  },
  {
    value: "scheme",
    en: "Government Scheme Registration Help",
    mr: "शासकीय योजना नोंदणी मदत",
  },
  {
    value: "other",
    en: "Other Worker Issue",
    mr: "इतर कामगार समस्या",
  },
];

export const OFFICE_HOURS = {
  en: "Mon – Sat · 10:00 AM – 6:00 PM",
  mr: "सोम – शनि · सकाळी १०:०० ते सायं. ६:००",
};
