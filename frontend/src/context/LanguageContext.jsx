import React, { createContext, useState, useContext } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within LanguageProvider');
    }
    return context;
};

export const translations = {
    // Common
    welcome: { en: 'Welcome', ta: 'வணக்கம்' },
    submit: { en: 'Submit', ta: 'சமர்ப்பிக்கவும்' },
    next: { en: 'Next', ta: 'அடுத்து' },
    previous: { en: 'Previous', ta: 'முந்தைய' },
    save: { en: 'Save', ta: 'சேமி' },
    cancel: { en: 'Cancel', ta: 'ரத்து' },
    download: { en: 'Download', ta: 'பதிவிறக்கம்' },
    yes: { en: 'Yes', ta: 'ஆம்' },
    no: { en: 'No', ta: 'இல்லை' },

    // Auth
    login: { en: 'Login', ta: 'உள்நுழைய' },
    register: { en: 'Register', ta: 'பதிவு செய்ய' },
    logout: { en: 'Logout', ta: 'வெளியேறு' },
    name: { en: 'Name', ta: 'பெயர்' },
    email: { en: 'Email', ta: 'மின்னஞ்சல்' },
    phone: { en: 'Phone', ta: 'தொலைபேசி' },
    password: { en: 'Password', ta: 'கடவுச்சொல்' },
    district: { en: 'District', ta: 'மாவட்டம்' },

    // Dashboard
    dashboard: { en: 'Dashboard', ta: 'முகப்பு' },
    adoptionScore: { en: 'Adoption Score', ta: 'ஏற்பு மதிப்பெண்' },
    recommendations: { en: 'Recommendations', ta: 'பரிந்துரைகள்' },
    schemes: { en: 'Government Schemes', ta: 'அரசு திட்டங்கள்' },
    report: { en: 'Download Report', ta: 'அறிக்கை பதிவிறக்கம்' },

    // Form Steps
    step1: { en: 'Basic Profile', ta: 'அடிப்படை விவரம்' },
    step2: { en: 'Land & Crop', ta: 'நிலம் & பயிர்' },
    step3: { en: 'Technology Usage', ta: 'தொழில்நுட்ப பயன்பாடு' },
    step4: { en: 'Scheme Awareness', ta: 'திட்ட விழிப்புணர்வு' },
    step5: { en: 'Financial Behaviour', ta: 'நிதி நடத்தை' },
    step6: { en: 'Attitude & Risk', ta: 'மனப்பான்மை மற்றும் இடர்' },
    step7: { en: 'Region & Social', ta: 'பிராந்தியம் & சமூகம்' },
    step8: { en: 'Water & Energy', ta: 'நீர் & எரிசக்தி' },
    step9: { en: 'Market & Training', ta: 'சந்தை & பயிற்சி' },

    // Profile Fields
    age: { en: 'Age', ta: 'வயது' },
    gender: { en: 'Gender', ta: 'பாலினம்' },
    education: { en: 'Education Level', ta: 'கல்வி நிலை' },
    eduNoFormal: { en: 'No formal education', ta: 'படிப்பு இல்லை' },
    eduPrimary: { en: 'Primary school', ta: 'தொடக்கப் பள்ளி' },
    eduMiddle: { en: 'Middle school', ta: 'நடுநிலைப் பள்ளி' },
    eduHigh: { en: 'High school', ta: 'மேல்நிலைப் பள்ளி' },
    eduHigherSecondary: { en: 'Higher secondary', ta: 'பிளஸ் இரண்டு' },
    eduDiploma: { en: 'Diploma', ta: 'டிப்ளமோ' },
    eduDegree: { en: 'Degree', ta: 'பட்டம்' },
    eduPostgraduate: { en: 'Postgraduate', ta: 'முதுநிலை பட்டம்' },
    experience: { en: 'Farming Experience (years)', ta: 'விவசாய அனுபவம் (ஆண்டுகள்)' },
    income: { en: 'Annual Income', ta: 'ஆண்டு வருமானம்' },
    householdSize: { en: 'Household Size', ta: 'குடும்ப அளவு' },
    physicallyChallenged: { en: 'Physically Challenged?', ta: 'மாற்றுத்திறனாளியா?' },
    landOwnership: { en: 'Type of land you are cultivating', ta: 'நீங்கள் சாகுபடி செய்யும் நிலத்தின் வகை' },
    landOwned: { en: 'Owned land (Patta land)', ta: 'சொந்த நிலம் (பட்டா நிலம்)' },
    landLeased: { en: 'Leased land (Kuthagai)', ta: 'குத்தகை நிலம் (குத்தகை)' },
    landRented: { en: 'Rented land (Annual rent / share basis)', ta: 'வாடகை நிலம் (ஆண்டு வாடகை / பங்கு உரிமை)' },
    landSharecropping: { en: 'Sharecropping (Varam system)', ta: 'பங்கு விவசாயம் (வாரம் முறை)' },
    landFamily: { en: 'Family inherited land (Joint patta / ancestral)', ta: 'குடும்ப வாரிசு நிலம் (கூட்டு பட்டா / முன்னோர்கள் வழி)' },
    landGovt: { en: 'Government assigned land (Assigned land / Panchami land)', ta: 'அரசு ஒதுக்கீடு நிலம் (பஞ்சமி நிலம்)' },
    landTemple: { en: 'Temple land lease', ta: 'கோயில் நில குத்தகை' },
    landInformal: { en: 'Cultivating others land without formal agreement', ta: 'ஒப்பந்தம் இல்லாமல் மற்றவர் நிலத்தில் சாகுபடி' },

    // Region Details
    block: { en: 'Block / Taluk', ta: 'ஒன்றியம் / தாலுகா' },
    village: { en: 'Village Panchayat', ta: 'கிராம ஊராட்சி' },
    agroZone: { en: 'Agro-climatic Zone', ta: 'மண் மற்றும் தட்பவெப்ப மண்டலம்' },
    zoneDelta: { en: 'Delta', ta: 'டெல்டா' },
    zoneDry: { en: 'Dry', ta: 'வறண்ட நிலம்' },
    zoneHilly: { en: 'Hilly', ta: 'மலைப் பகுதி' },
    zoneCoastal: { en: 'Coastal', ta: 'கடலோரப் பகுதி' },
    soilType: { en: 'Soil type in your land', ta: 'உங்கள் நிலத்தின் மண் வகை' },
    soilRed: { en: 'Red Soil (Semmann)', ta: 'செம்மண்' },
    soilBlack: { en: 'Black Cotton Soil (Karisal)', ta: 'கரிசல் மண்' },
    soilAlluvial: { en: 'Alluvial Soil (Vandal mann / River soil)', ta: 'வண்டல் மண் (ஆற்று மண்)' },
    soilClay: { en: 'Clay Soil (Kaliman)', ta: 'களிமண்' },
    soilSandy: { en: 'Sandy Soil (Manal mann)', ta: 'மணல் மண்' },
    soilLoamy: { en: 'Loamy Soil (Kalappu mann / Mixed soil)', ta: 'வண்டல் மண் (கலப்பு மண்)' },
    soilLaterite: { en: 'Laterite Soil (Semman karisal mix)', ta: 'சரளை மண் (செம்மண் கரிசல் கலவை)' },
    soilSaline: { en: 'Saline Soil (Uppu mann)', ta: 'உப்பு மண்' },
    soilAlkaline: { en: 'Alkaline Soil (Kaar mann)', ta: 'கார் மண்' },
    soilGravelly: { en: 'Gravelly Soil (Kall mann)', ta: 'கல் மண்' },
    soilMarshy: { en: 'Marshy / Wetland Soil', ta: 'சதுப்பு நில மண்' },
    soilPeaty: { en: 'Peaty / Organic rich soil', ta: 'கரிம மண் / தென்னை வாழை நிலங்கள்' },
    soilMixed: { en: 'Mixed Soil (Dont know exact type)', ta: 'கலப்பு மண் (சரியான வகை தெரியவில்லை)' },

    // Water & Energy
    borewellDepth: { en: 'Borewell Depth (feet)', ta: 'ஆழ்துளை கிணறு ஆழம் (அடி)' },
    scarcityMonths: { en: 'Water Scarcity Months/Year', ta: 'தண்ணீர் பற்றாக்குறை மாதங்கள்/ஆண்டு' },
    threePhase: { en: '3-Phase Power Available?', ta: '3-பேஸ் மின்சாரம் உள்ளதா?' },
    powerHours: { en: 'Hours of Power per Day', ta: 'ஒரு நாளைக்கு மின்சாரம் கிடைக்கும் நேரம்' },
    irrigationSource: { en: 'Irrigation Source', ta: 'பாசன ஆதாரம்' },
    irriOpenWell: { en: 'Open Well (Kinaru)', ta: 'கிணறு' },
    irriBorewell: { en: 'Borewell', ta: 'ஆழ்துளை கிணறு' },
    irriTubeWell: { en: 'Tube well', ta: 'குழாய் கிணறு' },
    irriCanal: { en: 'Canal Irrigation (Vaikkal)', ta: 'வாய்க்கால் பாசனம்' },
    irriRiverLift: { en: 'River Lift Irrigation', ta: 'ஆற்று நீர் பாசனம்' },
    irriRainfed: { en: 'Rain-fed only (Mazhai nambikkai)', ta: 'மழை ஆதார விவசாயம்' },
    irriFarmPond: { en: 'Farm Pond (Kulam / Eri water storage)', ta: 'பண்ணைக்குட்டை / ஏரி நீர் சேமிப்பு' },
    irriLake: { en: 'Lake / Tank Irrigation (Eri pasanam)', ta: 'ஏரி பாசனம்' },
    irriCheckDam: { en: 'Check Dam Water', ta: 'செக் டேம் நீர்' },
    irriSpring: { en: 'Spring water (hill areas)', ta: 'நீரூற்று நீர்' },
    irriDrip: { en: 'Drip Irrigation system', ta: 'சொட்டு நீர் பாசனம்' },
    irriSprinkler: { en: 'Sprinkler Irrigation system', ta: 'தெளிப்பு நீர் பாசனம்' },
    irriFlood: { en: 'Flood Irrigation (traditional method)', ta: 'வாய்மடை பாசனம்' },
    irriPipeline: { en: 'Pipeline irrigation from common source', ta: 'குழாய் பாசனம்' },
    irriPanchayat: { en: 'Water supplied by Panchayat / Community borewell', ta: 'ஊராட்சி / சமூக ஆழ்துளை கிணற்று நீர்' },
    irriTanker: { en: 'Water purchased from tanker lorry', ta: 'தண்ணீர் லாரி மூலம் வாங்கிய நீர்' },
    irriSolar: { en: 'Solar pump irrigation', ta: 'சூரிய சக்தியில் இயங்கும் பம்ப் பாசனம்' },
    irriDiesel: { en: 'Diesel pump set', ta: 'டீசல் பம்ப் செட்' },
    irriElectric: { en: 'Electric motor pump', ta: 'மின்சார மோட்டார் பம்ப்' },
    irriSubmersible: { en: 'Submersible pump', ta: 'மூழ்கும் பம்ப்' },
    irriHandPump: { en: 'Hand pump / manual lifting', ta: 'கை பம்ப் / கைமுறை நீர் இறைத்தல்' },
    irriMicro: { en: 'Micro irrigation (drip + sprinkler combined)', ta: 'நுண்ணீர் பாசனம்' },
    irriRecycled: { en: 'Recycled wastewater / greywater', ta: 'மறுசுழற்சி செய்யப்பட்ட கழிவுநீர்' },
    irriMixed: { en: 'Not sure / mixed sources', ta: 'தெரியவில்லை / கலப்பு ஆதாரங்கள்' },
    waterAvailability: { en: 'Water Availability', ta: 'தண்ணீர் வசதி' },
    waterYearRound: { en: 'Water available throughout the year', ta: 'ஆண்டு முழுவதும் தண்ணீர் கிடைக்கும்' },
    water8_10: { en: 'Water available for 8–10 months', ta: '8–10 மாதங்களுக்கு தண்ணீர் கிடைக்கும்' },
    water5_7: { en: 'Water available for 5–7 months', ta: '5–7 மாதங்களுக்கு தண்ணீர் கிடைக்கும்' },
    waterRainy: { en: 'Water available only during rainy season', ta: 'மழைக்காலத்தில் மட்டுமே தண்ணீர் கிடைக்கும்' },
    waterOneCrop: { en: 'Very limited water – only for one crop', ta: 'மிகக் குறைந்த தண்ணீர் - ஒரு பயிருக்கு மட்டுமே' },
    waterRainfall: { en: 'Depends fully on rainfall', ta: 'முழுமையாக மழையை சார்ந்தது' },
    waterBorewellDecrease: { en: 'Borewell water decreasing every year', ta: 'ஆழ்துளை கிணற்று நீர் ஆண்டுதோறும் குறைகிறது' },
    waterCanalRelease: { en: 'Water available only on canal release days', ta: 'வாய்க்கால் தண்ணீர் திறக்கும் நாட்களில் மட்டுமே கிடைக்கும்' },
    waterTanker: { en: 'Need to buy water from tanker', ta: 'லாரியில் தண்ணீர் வாங்க வேண்டும்' },
    waterShortageSummer: { en: 'Water shortage during summer months', ta: 'கோடை மாதங்களில் தண்ணீர் பற்றாக்குறை' },
    waterLogging: { en: 'Water logging / excess water problem', ta: 'தண்ணீர் தேக்கம் / அதிகப்படியான நீர் பிரச்சனை' },
    waterNotSure: { en: 'Not sure / varies every year', ta: 'தெரியவில்லை / ஆண்டுதோறும் மாறுபடும்' },

    // Crop Pattern
    cropPaddy: { en: 'Paddy', ta: 'நெல்' },
    cropSugarcane: { en: 'Sugarcane', ta: 'கரும்பு' },
    cropBanana: { en: 'Banana', ta: 'வாழை' },
    cropCoconut: { en: 'Coconut', ta: 'தென்னை' },
    cropCotton: { en: 'Cotton', ta: 'பருத்தி' },
    cropGroundnut: { en: 'Groundnut', ta: 'நிலக்கடலை' },
    cropMillets: { en: 'Millets', ta: 'சிறுதானியங்கள்' },
    cropVegetables: { en: 'Vegetables', ta: 'காய்கறிகள்' },
    cropFlowers: { en: 'Flowers', ta: 'பூக்கள்' },
    yieldHistory: { en: 'Yield History', ta: 'மகசூல் வரலாறு' },
    yieldIncreasing: { en: 'Increasing every year', ta: 'ஆண்டுதோறும் அதிகரித்து வருகிறது' },
    yieldStable: { en: 'Stable / same as previous years', ta: 'நிலையானது / முந்தைய ஆண்டுகளைப் போன்றது' },
    yieldSlightDecrease: { en: 'Slightly decreasing', ta: 'சிறிது குறைகிறது' },
    yieldDecreasing: { en: 'Decreasing every year', ta: 'ஆண்டுதோறும் குறைகிறது' },
    yieldVeryLow: { en: 'Very low yield', ta: 'மிகக் குறைந்த மகசூல்' },
    yieldRainfall: { en: 'Yield depends on rainfall', ta: 'மகசூல் மழையைச் சார்ந்தது' },
    yieldPests: { en: 'Yield affected by pests/diseases', ta: 'பூச்சிகள்/நோய்களால் மகசூல் பாதிக்கப்பட்டது' },
    yieldWaterShortage: { en: 'Yield affected by water shortage', ta: 'தண்ணீர் பற்றாக்குறையால் மகசூல் பாதிக்கப்பட்டது' },
    yieldSoilProblems: { en: 'Yield affected by soil problems', ta: 'மண் பிரச்சனைகளால் மகசூல் பாதிக்கப்பட்டது' },
    yieldFirstYear: { en: 'First year farming / no past data', ta: 'முதல் ஆண்டு விவசாயம் / கடந்த கால தரவு இல்லை' },
    yieldVaries: { en: 'Varies a lot every year', ta: 'ஆண்டுதோறும் நிறைய மாறுபடும்' },
    yieldNotSure: { en: 'Not sure', ta: 'தெரியவில்லை' },

    // TN Schemes
    uzhavanApp: { en: 'Uzhavan App', ta: 'உழவன் செயலி' },
    ammaTwoWheeler: { en: 'Amma Two Wheeler Scheme', ta: 'அம்மா இருசக்கர வாகனத் திட்டம்' },
    microIrrigation: { en: 'TN Micro Irrigation Subsidy', ta: 'நுண்ணீர் பாசன மானியம்' },
    freeElectricity: { en: 'TN Free Electricity', ta: 'விவசாய இலவச மின்சாரம்' },
    kalaignarScheme: { en: 'Kalaignar Integrated Agri Scheme', ta: 'கலைஞரின் ஒருங்கிணைந்த வேளாண் வளர்ச்சித் திட்டம்' },
    soilHealth: { en: 'TN Soil Health Management', ta: 'மண் வள மேலாண்மை' },
    farmMech: { en: 'TN Farm Mechanization', ta: 'வேளாண் இயந்திரமயமாக்கல்' },
    techDrip: { en: 'Drip irrigation', ta: 'சொட்டு நீர் பாசனம்' },
    techSprinkler: { en: 'Sprinkler irrigation', ta: 'தெளிப்பு நீர் பாசனம்' },
    techMulching: { en: 'Mulching sheets', ta: 'மூடாக்கு தாள்கள்' },
    techGreenhouse: { en: 'Greenhouse / Polyhouse', ta: 'பசுமை வீடு / பாலிஹவுஸ்' },
    techShadenet: { en: 'Shade net cultivation', ta: 'நிழல் வலை சாகுபடி' },
    techTractor: { en: 'Tractor / Power tiller', ta: 'டிராக்டர் / பவர் டில்லர்' },
    techHarvester: { en: 'Harvesting machine', ta: 'அறுவடை இயந்திரம்' },
    techDrone: { en: 'Drone spraying', ta: 'ட்ரோன் மூலம் தெளித்தல்' },
    techSoilKit: { en: 'Soil testing kit / Soil Health Card', ta: 'மண் பரிசோதனை கிட் / மண் சுகாதார அட்டை' },
    techMoistureSensor: { en: 'Soil moisture sensor', ta: 'மண் ஈரப்பதம் சென்சார்' },
    techWeatherApp: { en: 'Weather forecast mobile app', ta: 'வானிலை முன்னறிவிப்பு மொபைல் செயலி' },
    techDigitalPayment: { en: 'Digital payment (UPI / QR) for selling crops', ta: 'பயிர்களை விற்க டிஜிட்டல் கட்டணம் (UPI / QR)' },
    techCropInsurance: { en: 'Crop insurance (PMFBY)', ta: 'பயிர் காப்பீடு (PMFBY)' },
    techSolarPump: { en: 'Solar pump set', ta: 'சூரிய சக்தியில் இயங்கும் பம்ப் செட்' },
    techMechanizationTools: { en: 'Farm mechanization tools (seed drill, weeder, transplanter)', ta: 'பண்ணை இயந்திரமயமாக்கல் கருவிகள் (விதை துளையிடும் இயந்திரம், களை எடுக்கும் இயந்திரம்)' },
    techNone: { en: 'None of the above', ta: 'மேலே உள்ள எதுவும் இல்லை' },

    // Market & Training
    uzhavarSandhai: { en: 'Selling at Uzhavar Sandhai?', ta: 'உழவர் சந்தையில் விற்பனை செய்கிறீர்களா?' },
    usingEnam: { en: 'Using eNAM?', ta: 'eNAM பயன்படுத்துகிறீர்களா?' },
    marketDirect: { en: 'Direct Market', ta: 'நேரடி சந்தை' },
    marketMiddleman: { en: 'Middleman', ta: 'இடைத்தரகர்' },
    deptTraining: { en: 'Attended Agri Dept Training?', ta: 'வேளாண்மை துறை பயிற்சி பெற்றுள்ளீர்களா?' },
    metVAO: { en: 'Met VAO / AEO?', ta: 'VAO / AEO சந்தித்தீர்களா?' },
    visitedTNAU: { en: 'Visited TNAU Demo Farm?', ta: 'TNAU மாதிரி பண்ணை பார்வையிட்டுள்ளீர்களா?' },

    // Literacy & Smartphone
    readTamil: { en: 'Can read Tamil?', ta: 'தமிழ் படிக்க தெரியுமா?' },
    readEnglish: { en: 'Can read English?', ta: 'ஆங்கிலம் படிக்க தெரியுமா?' },
    voiceGuidance: { en: 'Prefer Voice Guidance?', ta: 'ஒலி வழிகாட்டுதல் தேவையா?' },
    smartphoneUsage: { en: 'Smartphone Usage', ta: 'ஸ்மார்ட்போன் பயன்பாடு' },
    agriYoutube: { en: 'Watch Agri YouTube Channels?', ta: 'விவசாய யூடியூப் சேனல்களைப் பார்க்கிறீர்களா?' },
    whatsappGroups: { en: 'In WhatsApp Farmer Groups?', ta: 'விவசாய வாட்ஸ்அப் குழுக்களில் உள்ளீர்களா?' },

    // Farmer Category
    farmerCategory: { en: 'Farmer Category', ta: 'விவசாயி வகை' },
    smallMarginal: { en: 'Small / Marginal', ta: 'சிறு / குறு விவசாயி' },
    mediumLarge: { en: 'Medium / Large', ta: 'நடுத்தர / பெரிய விவசாயி' },
    smartCard: { en: 'Farmer Smart Card available?', ta: 'விவசாயி ஸ்மார்ட் கார்டு உள்ளதா?' },

    // Categories
    high: { en: 'High', ta: 'அதிகம்' },
    moderate: { en: 'Moderate', ta: 'மிதமான' },
    low: { en: 'Low', ta: 'குறைவு' },

    // Savings Habit
    saveRegularly: { en: 'Regularly', ta: 'தொடர்ந்து சேமிக்கிறேன்' },
    saveOccasionally: { en: 'Occasionally', ta: 'சில நேரங்களில் சேமிக்கிறேன்' },
    saveRarely: { en: 'Rarely', ta: 'அரிதாக சேமிக்கிறேன்' },
    saveNoSavings: { en: 'No savings', ta: 'சேமிப்பு இல்லை' },

    // Risk Level
    riskVeryHigh: { en: 'Very High', ta: 'மிக அதிகம்' },
    riskHigh: { en: 'High', ta: 'அதிகம்' },
    riskMedium: { en: 'Medium', ta: 'மிதமான' },
    riskLow: { en: 'Low', ta: 'குறைவு' },
    riskVeryLow: { en: 'Very Low', ta: 'மிக குறைவு' },

    // Financial Behaviour Questions
    loanTaken: { en: 'Have you taken any agricultural loan?', ta: 'விவசாய கடன் எடுத்துள்ளீர்களா?' },
    loanSource: { en: 'Loan source', ta: 'கடன் ஆதாரம்' },
    loanBank: { en: 'Bank', ta: 'வங்கி' },
    loanCooperative: { en: 'Cooperative', ta: 'கூட்டுறவு' },
    loanPrivate: { en: 'Private lender', ta: 'தனியார்' },
    loanNone: { en: 'None', ta: 'இல்லை' },
    repayOnTime: { en: 'Do you repay loans on time?', ta: 'கடனை நேரத்தில் செலுத்துகிறீர்களா?' },
    enrolledPMFBY: { en: 'Have you enrolled in crop insurance (PMFBY)?', ta: 'பயிர் காப்பீடு செய்துள்ளீர்களா?' },
    cropLossEarlier: { en: 'Have you faced crop loss earlier?', ta: 'முன்பு பயிர் இழப்பு ஏற்பட்டதா?' },
    farmingOnlyIncome: { en: 'Is farming your only income source?', ta: 'விவசாயம் மட்டுமே வருமானமா?' },
    hasOtherIncome: { en: 'Do you have other income (dairy, poultry, job, business)?', ta: 'வேறு வருமானம் உள்ளதா?' },
    saveAfterHarvest: { en: 'Do you save money after harvest?', ta: 'அறுவடை பிறகு சேமிப்பீர்களா?' },
    whereSave: { en: 'Where do you save?', ta: 'எங்கு சேமிக்கிறீர்கள்?' },
    saveBank: { en: 'Bank', ta: 'வங்கி' },
    saveHome: { en: 'Home', ta: 'வீடு' },
    saveChit: { en: 'Chit fund', ta: 'சீட்டு' },
    saveSHG: { en: 'SHG (Self Help Group)', ta: 'மகளிர் குழு' },
    investedEquipment: { en: 'Have you invested in any farm equipment in last 3 years?', ta: 'கடந்த 3 ஆண்டுகளில் வேளாண் உபகரணம் வாங்கியுள்ளீர்களா?' },
    digitalPaymentUsage: { en: 'Do you use digital payment (UPI/ATM)?', ta: 'டிஜிட்டல் பணப்பரிவர்த்தனை பயன்படுத்துகிறீர்களா?' },
    checkMarketPrice: { en: 'Do you check market price before selling crops?', ta: 'விற்கும் முன் சந்தை விலையை பார்க்கிறீர்களா?' },

    // Risk & Decision Behaviour
    riskTryNewMethods: { en: 'I am willing to try new farming methods.', ta: 'நான் புதிய விவசாய முறைகளை முயற்சிக்க விரும்புகிறேன்.' },
    riskAfraidLoss: { en: 'I am afraid of financial loss if I try new technology.', ta: 'புதிய தொழில்நுட்பத்தை முயற்சித்தால் நிதி இழப்பு ஏற்படும் என்று நான் பயப்படுகிறேன்.' },
    riskFollowNeighbors: { en: 'I follow what neighboring farmers do.', ta: 'பக்கத்து விவசாயிகள் செய்வதை நான் பின்பற்றுகிறேன்.' },
    scaleStronglyDisagree: { en: 'Strongly Disagree', ta: 'மிகவும் உடன்படவில்லை' },
    scaleStronglyAgree: { en: 'Strongly Agree', ta: 'மிகவும் உடன்படுகிறேன்' },

    // Messages
    others: { en: 'Others', ta: 'பிற' },
    specifyOther: { en: 'Specify other', ta: 'பிற விவரத்தை குறிப்பிடவும்' },
    loginSuccess: { en: 'Login successful!', ta: 'உள்நுழைவு வெற்றி!' },
    registerSuccess: { en: 'Registration successful!', ta: 'பதிவு வெற்றி!' },
    dataSubmitted: { en: 'Data submitted successfully!', ta: 'தரவு வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது!' },
};

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState('ta'); // Default to Tamil

    const t = (key) => {
        return translations[key]?.[language] || key;
    };

    const toggleLanguage = () => {
        setLanguage(prev => prev === 'en' ? 'ta' : 'en');
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t, toggleLanguage }}>
            {children}
        </LanguageContext.Provider>
    );
};
