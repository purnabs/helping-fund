/*
  ACTIVITIES DATA
  ----------------
  To add a new activity, copy one block below, give it a new unique "id",
  and fill in the details. Cards and detail pages are built automatically.

  - photos:  list of image files (put them in the images/ folder)
  - videos:  list of YouTube video IDs. Example: for https://www.youtube.com/watch?v=ABC123xyz
             the ID is "ABC123xyz". Leave the list empty [] if there is no video.
  - results: list of short bullet points about achievements.

  The three entries below are SAMPLE PLACEHOLDERS. Replace them with real activities.
*/
const ACTIVITIES = [
  {
    id: "sample-education",
    title: "पढाइमा प्रोत्साहन: १०० जना विद्यार्थीलाई शैक्षिक सामग्री वितरण",
    category: "Education",
    date: "2025-12-05",
    location: "Babai 4 kanchanpur, Nepal",
    cover: "images/education/activity.png",
    summary: "हाम्रो सानो सहयोग, बालबालिकाको उज्ज्वल भविष्य!",
    description: [
      "विद्यार्थीहरूको शैक्षिक विकासमा सहयोग पुर्‍याउने तथा पढाइप्रति थप उत्साह र प्रेरणा जगाउने उद्देश्यले एक विद्यालयमा शैक्षिक सामग्री वितरण कार्यक्रम सम्पन्न गरिएको छ। उक्त कार्यक्रममा कक्षा १ देखि कक्षा ५ सम्म अध्ययनरत जम्मा १०० जना विद्यार्थीहरूलाई आवश्यक शैक्षिक सामग्री वितरण गरिएको हो।",
      "कार्यक्रमअन्तर्गत प्रत्येक विद्यार्थीलाई १ दर्जन कापी, १ ब्याग र आवश्यक पेन वितरण गरिएको थियो। यस सहयोगले विद्यार्थीहरूलाई आफ्नो अध्ययनलाई अझ व्यवस्थित बनाउन तथा पढाइप्रति थप रुचि र उत्साह बढाउन मद्दत पुग्ने अपेक्षा गरिएको छ। शिक्षा नै उज्ज्वल भविष्यको आधार भएकाले आर्थिक तथा शैक्षिक स्रोतको अभावका कारण कुनै पनि बालबालिका पढाइबाट वञ्चित हुन नपरोस् भन्ने उद्देश्यका साथ यो सहयोग गरिएको हो।",
      "विद्यार्थीहरूको मुहारमा खुसी ल्याउन र उनीहरूको शैक्षिक यात्रामा सानो भए पनि योगदान दिन पाउँदा हामी अत्यन्तै खुसी छौँ। आगामी दिनहरूमा पनि शिक्षा तथा बालबालिकाको उज्ज्वल भविष्यका लागि यस्ता सहयोगमूलक कार्यक्रमलाई निरन्तरता दिने अपेक्षा राखेका छौँ।",
    ],
    photos: ["images/education/gallery-1.png", "images/education/gallery-2.png", "images/education/gallery-3.png", "images/education/gallery-4.png"],
    videos: [],
    results: ["विद्यार्थीहरूमा पढाइप्रति उत्साह र प्रेरणा बढाउन सहयोग पुग्यो।", "शिक्षाप्रति सकारात्मक सोच र अध्ययन गर्ने वातावरणलाई प्रोत्साहन गरियो।", "विद्यार्थीहरूको शैक्षिक आवश्यकतामा सहयोग पुर्‍याइयो।"]
  },
  {
    id: "sample-health",
    title: "Sample Activity: Health Assistance",
    category: "Health",
    date: "Date to be added",
    location: "Location, Nepal",
    cover: "images/health/health.png",
    summary: "मानवीय सेवा नै सबैभन्दा ठूलो धर्म हो।",
    description: [
      "Placeholder description. Replace this with the full details of the health activity."
    ],
    photos: ["images/health/health-1.png", "images/health/health-2.png", "images/health/health-3.png"],
    videos: [],
    results: ["Result or achievement 1 (placeholder)", "Result or achievement 2 (placeholder)"]
  },
  {
    id: "sample-emergency",
    title: "प्रधानमन्त्री राहत कोषमा रु. २० हजार आर्थिक सहयोग",
    category: "Emergency",
    date: "Date to be added",
    location: "Location, Nepal",
    cover: "images/emergency/emergency.png",
    summary: "मानवीय सेवा नै सबैभन्दा ठूलो धर्म हो। विपत्तिमा परेकालाई सहयोग गर्नु हामी सबैको साझा दायित्व हो।",
    description: [
      "रसुवा जिल्लामा आएको बाढीबाट प्रभावित नागरिकहरूको राहत तथा पुनःस्थापनामा सहयोग पुर्‍याउने उद्देश्यले प्रधानमन्त्री राहत कोषमा रु. २०,००० (बीस हजार रुपैयाँ) आर्थिक सहयोग जम्मा गरिएको छ।",
      "प्राकृतिक विपत्तिका कारण समस्यामा परेका नागरिकहरूलाई राहत पुर्‍याउन तथा विपद्को समयमा मानवीय सहयोग र एकताको भावना अभिवृद्धि गर्न उक्त रकम सहयोगस्वरूप प्रदान गरिएको हो।",
      "बाढीबाट प्रभावित परिवारहरूको पीडामा साथ दिँदै उनीहरूको राहत तथा पुनःस्थापनाका लागि सानो भए पनि योगदान पुर्‍याउने उद्देश्यले यो सहयोग गरिएको हो।",
      "विपद्को समयमा सबैले आ–आफ्नो तर्फबाट सक्दो सहयोग गर्न सके प्रभावित नागरिकहरूलाई ठूलो राहत पुग्न सक्छ भन्ने विश्वास लिइएको छ।"
    ],
    photos: ["images/emergency/emergency-1.png", "images/emergency/emergency-2.png", "images/emergency/emergency-3.png"],
    videos: [],
    results: ["प्रधानमन्त्री राहत कोषमा रु. २०,००० आर्थिक सहयोग जम्मा।", "रसुवा बाढीपीडितको राहत तथा पुनःस्थापनामा योगदान।",
      "विपद्को समयमा सामाजिक उत्तरदायित्व र मानवीय एकताको उदाहरण प्रस्तुत।"
    ]
  }
];
