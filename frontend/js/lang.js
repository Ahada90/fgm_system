/* ============================================================
   FILE: frontend/js/lang.js
   BILINGUAL TRANSLATIONS: English (en) and Somali (so)
   
   HOW IT WORKS:
   1. Every HTML element that needs translating has data-i18n="key"
      Example: <h1 data-i18n="hero_title">Protect Girls</h1>
   2. When user clicks the language button, applyLanguage() runs
   3. It finds all [data-i18n] elements and replaces their text
   4. Language choice is saved so it stays on next page load
   ============================================================ */


/* ── TRANSLATIONS OBJECT ──────────────────────────────────
   Add both English and Somali for every piece of text.
   "en" = English (default)
   "so" = Somali (Af Soomaali)
   ────────────────────────────────────────────────────────── */
const TRANSLATIONS = {

  /* ── NAVIGATION ── */
  en: {
    nav_home:      "Home",
    nav_learn:     "Learn About FGM",
    nav_resources: "Resources",
    nav_report:    "Report Case",
    nav_dashboard: "Dashboard",
    nav_login:     "Login",
    nav_logout:    "Logout",
    nav_admin:     "Admin Panel",
    lang_btn:      "Somali",

    /* ── HOME PAGE ── */
    hero_badge:    "Safe · Confidential · Anonymous",
    hero_title:    "Protect Girls. Report Safely. End FGM.",
    hero_subtitle: "A secure digital platform for anonymous FGM reporting and verified educational resources in Mandera East Sub-County, Kenya.",
    hero_btn_report: "📣 Report a Case",
    hero_btn_learn:  "📖 Learn More",

    stat_prevalence: "FGM Prevalence in Mandera County",
    stat_reports:    "Total Reports Submitted",
    stat_pending:    "Reports Pending Review",
    stat_resolved:   "Cases Resolved",
    stat_helpline:   "National Helpline (Free 24/7)",

    gallery_tag: "Community Voices",
    gallery_title: "Protect girls. Defend rights. End FGM together.",
    gallery_subtitle: "A community-wide call to amplify awareness, defend human rights, and support healthier futures for every girl.",
    gallery_sayno: "Say No to FGM",
    gallery_rights: "Girls' Rights Matter",
    gallery_awareness: "Awareness & Action",
    gallery_future: "Protect the Future",
    gallery_support: "Community Support",
    gallery_action: "Community action · Photo: EPA",
    gallery_poster: "End FGM",
    gallery_sayno_alt: "Campaign poster saying no to female genital mutilation",
    gallery_rights_alt: "Campaign poster highlighting girls' rights",
    gallery_awareness_alt: "Awareness image promoting education and prevention",
    gallery_future_alt: "Community message about protecting girls from harm",
    gallery_support_alt: "Community support campaign for girls and families",
    gallery_action_alt: "Community members at an anti-FGM rally holding a Stop FGM banner. Photo credit: EPA.",
    gallery_poster_alt: "Anti-FGM campaign poster calling for an end to FGM.",
    help_learn_image_alt: "Educational illustration of crossed pencils with the words “Why learn about FGM?”",
    help_learn_image_caption: "Learning helps communities protect girls and make informed choices.",
    help_survivors_image_alt: "Community members offering support to a woman seated in the center.",
    help_survivors_image_caption: "Listening, care and support make a difference.",
    hero_photo_credit: "Community action against FGM · Photo: EPA",
    campaign_tag: "Community voices",
    campaign_title: "Change begins when communities speak up",
    campaign_intro: "Awareness, solidarity and support help create safer futures for women and girls.",
    campaign_rights_alt: "Community demonstration calling for an end to violence against women.",
    campaign_rights_title: "Stand together for safety and dignity",
    campaign_rights_caption: "Community voices can challenge violence and support change.",
    campaign_stop_alt: "Black-and-white campaign poster calling for an end to FGM.",
    campaign_stop_title: "A clear message: end FGM",
    campaign_stop_caption: "Every girl deserves protection, health and choice.",

    how_title:    "How This System Works",
    how_subtitle: "Simple, safe and effective for Mandera East communities.",

    card_report_title: "Report Anonymously",
    card_report_text:  "Submit a report without revealing your identity. No account needed. Your report is encrypted and confidential.",
    card_review_title: "Officers Review",
    card_review_text:  "Trained field officers receive and review each report. Cases are prioritised and tracked to resolution.",
    card_respond_title:"Coordinated Response",
    card_respond_text: "Health workers, NGOs, and law enforcement coordinate timely action to protect girls at risk.",
    card_educate_title:"Access Awareness",
    card_educate_text: "Browse verified educational content on health risks, Kenya's laws, community support, and FAQs.",
    card_data_title:   "Data-Driven Action",
    card_data_text:    "Stakeholders view dashboards showing FGM trends by ward and village to plan better interventions.",
    card_privacy_title:"Privacy Protected",
    card_privacy_text: "Role-based access ensures only authorised officers can view sensitive case details.",

    awareness_title: "Latest Awareness Resources",
    awareness_sub:   "Verified, culturally sensitive information for Mandera East communities",
    btn_all_resources: "📚 View All Resources",
    btn_learn_fgm:     "📖 Learn Everything About FGM",

    cta_title:    "Know a Girl at Risk? Report Now. It's Safe.",
    cta_subtitle: "No account required. Your identity is never recorded. Reporting takes less than 2 minutes.",
    cta_btn:      "📣 Submit Anonymous Report",

    /* ── REPORT PAGE ── */
    report_page_title:  "Submit Anonymous Report",
    report_page_sub:    "Your identity is protected. No personal details required. All reports are encrypted.",
    privacy_title:      "Your Privacy is Fully Protected",
    privacy_text:       "No login needed. Reports are encrypted and only accessible to authorised officers. Anonymous reporting is encouraged and safe.",
    report_form_title:  "FGM Incident Report Form",
    report_form_sub:    "Fill in as much detail as possible. Fields marked * are required.",
    lbl_type:     "Report Type *",
    lbl_date:     "Date of Incident *",
    lbl_location: "Specific Location *",
    lbl_ward:     "Ward / Sub-Location",
    lbl_age:      "Approximate Age of Victim",
    lbl_desc:     "Description *",
    lbl_anon:     "Submit anonymously (recommended; your identity will not be recorded)",
    desc_hint:    "Minimum 20 characters. Do not include your own name.",
    btn_submit_report: "📣 Submit Report Securely",
    footer_note:  "🔐 Encrypted & secure. For emergencies call 116 or 999.",
    opt_select:   "Select an option",
    opt_witnessed: "FGM Witnessed / Has Occurred",
    opt_risk:      "Girl at Risk of FGM",
    opt_help:      "Request Help / Support",
    opt_other:     "Other",
    ward_lafey:   "Lafey Ward",
    ward_rhamu:   "Rhamu Ward",
    ward_bulla:   "Bulla Hawa Ward",
    ward_arabia:  "Arabia Ward",
    ward_fino:    "Fino Ward",
    ward_other:   "Other / Not Sure",
    age_u12:      "Below 12 years",
    age_12:       "12 – 14 years",
    age_15:       "15 – 18 years",
    age_a18:      "Above 18 years",
    age_unk:      "Unknown",

    /* ── SUCCESS STATE ── */
    success_title: "Report Submitted Successfully!",
    success_text:  "Thank you for your courage. Your report has been received and will be reviewed by our field officers.",
    ref_label:     "Your Reference Code",
    btn_another:   "Submit Another Report",
    btn_read_aware:"📚 Read Awareness Resources",

    /* ── AWARENESS PAGE ── */
    aware_title: "FGM Awareness & Education",
    aware_sub:   "Verified, culturally sensitive resources on health, law, and community support regarding FGM.",
    filter_label: "Filter by:",
    filter_all:   "All",
    filter_health:"🏥 Health",
    filter_legal: "⚖️ Legal",
    filter_support:"🤝 Support",
    filter_stats: "📊 Statistics",
    filter_faqs:  "❓ FAQs",
    published_on: "Published",

    /* ── DASHBOARD PAGE ── */
    dash_title: "Stakeholder Dashboard",
    dash_sub:   "Real-time data visualisation of FGM reports and trends in Mandera East Sub-County",
    lbl_total:      "Total Reports",
    lbl_pending:    "Pending",
    lbl_review:     "Under Review",
    lbl_resolved:   "Resolved",
    lbl_anonymous:  "Anonymous Reports",
    panel_by_type:  "Reports by Type",
    panel_by_status:"Status Overview",
    panel_monthly:  "Monthly Trend (Last 6 Months)",
    panel_by_ward:  "Reports by Ward",
    panel_recent:   "Recent Reports",
    col_ref:        "Ref Code",
    col_ward:       "Ward",
    col_type:       "Report Type",
    col_status:     "Status",
    col_date:       "Date",
    sensitive_note: "Sensitive details hidden in public view",

    /* ── LOGIN PAGE ── */
    login_title:   "FGM Awareness System",
    login_sub:     "Mandera East Sub-County, Kenya",
    tab_admin:     "⚙️ Admin / Officer",
    tab_user:      "👤 Community User",
    lbl_email:     "Email Address",
    lbl_username:  "Username",
    lbl_password:  "Password",
    lbl_confirm:   "Confirm Password",
    lbl_phone:     "Phone Number (optional)",
    btn_admin_login:"🔐 Login as Admin / Officer",
    btn_user_login: "🔐 Login",
    btn_create:     "Create Account →",
    default_note:   "Default: admin@fgmsystem.ke / password",
    no_account:     "No account?",
    reg_link:       "Register here",
    have_account:   "Already registered?",
    login_link:     "Login here",
    back_home:      "← Back to Home",
    anon_link:      "📣 Report Anonymously (No Login Needed)",

    /* ── FOOTER ── */
    footer_brand_desc: "A safe, confidential platform for reporting FGM cases and accessing educational resources in Mandera East Sub-County, Kenya.",
    footer_emergency:  "Emergency Helpline:",
    footer_links:      "Quick Links",
    footer_resources:  "Key Resources",
    footer_contact:    "Emergency Contacts",
    footer_helpline:   "National Helpline",
    footer_gender:     "Gender Violence",
    footer_police:     "Police Emergency",
    footer_copy:       "FGM Awareness & Reporting System, Mandera East Sub-County",
    footer_kemu:       "KeMU TVET Institute",

    /* ── EMERGENCY ── */
    emerg_title: "Need Immediate Help?",
    emerg_text:  "If a girl is in immediate danger, contact emergency services now.",
    emerg_helpline: "National Helpline",
    emerg_gender:   "Gender Violence",
    emerg_police:   "Police Emergency",
    emerg_free:     "Free · 24/7",
    emerg_emergency:"Emergency",

    /* ── LEARN PAGE ── */
    learn_title: "Understanding Female Genital Mutilation",
    learn_sub:   "A complete, evidence-based guide covering what FGM is, its health consequences, Kenya's laws, and how to help.",
    toc_title:   "On This Page",
    on_this_page: "On This Page",

    s1_h:   "What is Female Genital Mutilation?",
    s2_h:   "The Four Types of FGM",
    s3_h:   "Immediate / Short-Term Effects",
    s4_h:   "Long-Term & Lifelong Effects",
    s5_h:   "What Kenya's Laws Say About FGM",
    s6_h:   "FGM in Kenya and the World",
    s7_h:   "Common Myths and the Truth",
    s8_h:   "Every Girl Deserves Safety, Health and Dignity",
    s9_h:   "How You Can Help End FGM",
    s10_h:  "Frequently Asked Questions",

    /* General */
    loading: "Loading…",
    no_data: "No data found.",
    view:    "View",
    back:    "← Back",
  },

  /* ════════════════════════════════════════════════
     SOMALI TRANSLATIONS (Af Soomaali)
     ════════════════════════════════════════════════ */
  so: {
    nav_home:      "Guriga",
    nav_learn:     "Baaro FGM",
    nav_resources: "Kheyraadka",
    nav_report:    "Warbixin",
    nav_dashboard: "Xog-Ururin",
    nav_login:     "Gal",
    nav_logout:    "Ka Bax",
    nav_admin:     "Xafiiska Maaraynta",
    lang_btn:      "English",

    /* ── BOGGA GURIGA ── */
    hero_badge:    "Ammaan · Qarsoodi · Magac La'aan",
    hero_title:    "Ilaal Gabdhaha. Warbixin Ammaan ah. Jooji FGM.",
    hero_subtitle: "Goobta ammaan ee dhijitaalka ah ee u oggolaanaya warbixinta FGM ee qarsoodi ah iyo macluumaadka waxbarashada ee xaqiijisan ee Degmada Mandera East, Kenya.",
    hero_btn_report: "📣 Warbixin Bilow",
    hero_btn_learn:  "📖 Wax Dheeraad ah Baaro",

    stat_prevalence: "Baaxadda FGM Degmada Mandera",
    stat_reports:    "Guud ahaan Warbixinnada La Gudbiyay",
    stat_pending:    "Warbixinnada Sugaya Dib-u-eegis",
    stat_resolved:   "Kiisaska La Xaliyay",
    stat_helpline:   "Khadka Degdegga Qaranka (Bilaash 24/7)",

    gallery_tag: "Codadka Bulshada",
    gallery_title: "Ilaali gabdhaha. Difaac xuquuqdooda. Wadajir u jooji FGM.",
    gallery_subtitle: "Bulshada oo dhan ha ka qayb qaadato wacyigelinta, difaaca xuquuqda aadanaha iyo dhisidda mustaqbal caafimaad qaba oo gabadh kasta leh.",
    gallery_sayno: "Maya ku dheh FGM",
    gallery_rights: "Xuquuqda Gabdhuhu Waa Muhiim",
    gallery_awareness: "Wacyigelin iyo Tallaabo",
    gallery_future: "Ilaali Mustaqbalka",
    gallery_support: "Taageerada Bulshada",
    gallery_action: "Bulshada oo tallaabo qaadaysa · Sawir: EPA",
    gallery_poster: "Jooji FGM",
    gallery_sayno_alt: "Boodh olole oo diiddan gudniinka fircooniga ah",
    gallery_rights_alt: "Boodh olole oo muujinaya muhiimadda xuquuqda gabdhaha",
    gallery_awareness_alt: "Sawir wacyigelin oo dhiirrigelinaya waxbarashada iyo ka hortagga",
    gallery_future_alt: "Farriin bulsho oo ku saabsan ilaalinta gabdhaha",
    gallery_support_alt: "Olole taageero bulsho oo loogu talagalay gabdhaha iyo qoysaska",
    gallery_action_alt: "Xubno bulshada ka tirsan oo isu-soo-bax ka dhan ah FGM kaga qayb qaadanaya boor ay ku qoran tahay Jooji FGM. Xuquuqda sawirka: EPA.",
    gallery_poster_alt: "Boodh olole oo ku baaqaya in la joojiyo FGM.",
    hero_photo_credit: "Bulshada oo ka hortagaysa FGM · Sawir: EPA",
    campaign_tag: "Codadka bulshada",
    campaign_title: "Isbeddelku wuxuu bilaama marki bulshadu hadasho",
    campaign_intro: "Wacyigelinta, isku-duubnida iyo taageeradu waxay dhisaan mustaqbal ammaan u ah haweenka iyo gabdhaha.",
    campaign_rights_alt: "Dibadbax bulsho oo ku baaqaya in la joojiyo tacaddiyada ka dhanka ah haweenka.",
    campaign_rights_title: "Wadajir ugu istaaga badbaado iyo karaamo",
    campaign_rights_caption: "Codka bulshadu wuxuu ka hortagi karaa tacaddiga wuxuuna taageeri karaa isbeddelka.",
    campaign_stop_alt: "Boodh olole oo madow iyo caddaan ah kuna baaqaya joojinta FGM.",
    campaign_stop_title: "Farriin cad: jooji FGM",
    campaign_stop_caption: "Gabar kastaa waxay mudan tahay ilaalin, caafimaad iyo doorasho.",

    how_title:    "Sida Nidaamka U Shaqeeya",
    how_subtitle: "Fudud, ammaan oo wax ku ool u ah bulshada Mandera East.",

    card_report_title: "Warbixin Magac La'aan ah",
    card_report_text:  "Gudbinta warbixinta iyada oo aan aqoonsigaaga la shaacin. Xisaab looma baahna. Warbixintaadu waa la ilaalinayaa.",
    card_review_title: "Saraakiisha Way Dib-u-eegaan",
    card_review_text:  "Saraakiisha garoonka ee tababaran ayaa heela oo dib-u-eegaya warbixin kasta. Kiisaska waxaa la kala soocaa.",
    card_respond_title:"Jawaab Celin Isku Xiddan",
    card_respond_text: "Shaqaalaha caafimaadka, hay'adaha, iyo shuruuraddu waxay iskugu tagaan si ay u ilaaliyaan gabdhaha halista ku jira.",
    card_educate_title:"Hel Macluumaad",
    card_educate_text: "Arag macluumaadka waxbarashada ee xaqiijisan ee ku saabsan khataraha caafimaadka, sharciga Kenya, iyo taageerada bulshada.",
    card_data_title:   "Go'aan Ku Salaysan Xogta",
    card_data_text:    "Xogta waxaa lagu muujiyaa shaashad si mas'uuliyiinta u qorsheeyaan tallaabooyin wax ku ool ah.",
    card_privacy_title:"Qarsoonnimada Waa La Ilaalinayaa",
    card_privacy_text: "Saraakiisha xilka leh oo keliya ayaa arki kara macluumaadka kiiska ee xasaasiga ah.",

    awareness_title: "Kheyraadka Waxbarashada Ugu Dambeeyay",
    awareness_sub:   "Macluumaadka xaqiijisan ee xasaasiga dhaqanka ah ee loogu talagalay bulshada Mandera East",
    btn_all_resources: "📚 Arag Dhammaan Kheyraadka",
    btn_learn_fgm:     "📖 Baaro Wax Kasta Oo Ku Saabsan FGM",

    cta_title:    "Ma Garatay Gabar Halis ku Jirta? Hadda Warbixi. Waa ammaan.",
    cta_subtitle: "Xisaab looma baahna. Magacaagu ma la duubayo. Warbixinta waxay qaadataa kooban 2 daqiiqo.",
    cta_btn:      "📣 Gudbinta Warbixinta Magac La'aanta ah",

    /* ── BOGGA WARBIXINTA ── */
    report_page_title:  "Gudbinta Warbixinta Magac La'aanta ah",
    report_page_sub:    "Aqoonsigaagu waa la ilaalinayaa. Xog shakhsi ah looma baahna. Dhammaan warbixinnada waxaa lagu kaydiyaa si ammaan ah.",
    privacy_title:      "Qarsoonnimadaada Waa La Ilaalinayaa",
    privacy_text:       "Ma u baahna inaad gasho nidaamka. Warbixinnada waxaa lagu kaydiyaa si ammaan ah oo ay geli karaan saraakiisha xilka leh oo keliya. Warbixinta magac la'aanta ah waa la dhiirigeliyaa.",
    report_form_title:  "Foomka Warbixinta Dhacdada FGM",
    report_form_sub:    "Buuxi sida ugu faahfaahsan ee aad karto. Goobaha * calaamadeysan waa waajib.",
    lbl_type:     "Nooca Warbixinta *",
    lbl_date:     "Taariikhda Dhacdada *",
    lbl_location: "Goobta Gaar ah *",
    lbl_ward:     "Xaafadda / Gobolka hoose",
    lbl_age:      "Da'da Ku Dhawaad ee Dhibbanaha",
    lbl_desc:     "Sharaxaad *",
    lbl_anon:     "Gudbi adigoo magac la'aan ah (waa lagu talinayaa; aqoonsigaaga lama duubayo)",
    desc_hint:    "Ugu yaraan 20 xaraf. Ha ku dari magacaaga.",
    btn_submit_report: "📣 Gudbinta Warbixinta Ammaan ah",
    footer_note:  "🔐 La kaydiyay si ammaan ah. Xaaladaha degdegga ah wac 116 ama 999.",
    opt_select:   "Dooro",
    opt_witnessed: "FGM La Arkay / Dhacday",
    opt_risk:      "Gabar Halis ku Jirta FGM",
    opt_help:      "Codsiga Caawimada",
    opt_other:     "Kale",
    ward_lafey:   "Xaafadda Lafey",
    ward_rhamu:   "Xaafadda Rhamu",
    ward_bulla:   "Xaafadda Bulla Hawa",
    ward_arabia:  "Xaafadda Arabia",
    ward_fino:    "Xaafadda Fino",
    ward_other:   "Kale / Ma garanayso",
    age_u12:      "Hoose 12 sano",
    age_12:       "12 – 14 sano",
    age_15:       "15 – 18 sano",
    age_a18:      "Waxaa ka weyn 18 sano",
    age_unk:      "Lama garanayso",

    /* ── XAALADDA GUUSHA ── */
    success_title: "Warbixinta Si Guul leh Ayaa Loo Gudbiyay!",
    success_text:  "Waad ku mahadsan tahay geesinimaadaada. Warbixintaadu waxaa la helay oo saraakiisha garoonku ay dib-u-eegayaan.",
    ref_label:     "Lambarka Tixraacaaga",
    btn_another:   "Gudbinta Warbixin Kale",
    btn_read_aware:"📚 Akhri Kheyraadka Waxbarashada",

    /* ── BOGGA WAXBARASHADA ── */
    aware_title: "Waxbarashada & Xog-Ogaanshaha FGM",
    aware_sub:   "Kheyraadka xaqiijisan ee ku saabsan caafimaadka, sharciga, iyo taageerada bulshada ee FGM.",
    filter_label: "Shaandhee:",
    filter_all:   "Dhammaan",
    filter_health:"🏥 Caafimaad",
    filter_legal: "⚖️ Sharci",
    filter_support:"🤝 Taageero",
    filter_stats: "📊 Tirakoob",
    filter_faqs:  "❓ Su'aalaha",
    published_on: "La daabacay",

    /* ── BOGGA XOGTA ── */
    dash_title: "Xog-Ururin Mas'uuliyiinta",
    dash_sub:   "Xogta waqtiga dhabta ah ee warbixinnada FGM ee Degmada Mandera East",
    lbl_total:      "Guud ahaan Warbixinnada",
    lbl_pending:    "Sugaya",
    lbl_review:     "Dib-u-eegista",
    lbl_resolved:   "La Xaliyay",
    lbl_anonymous:  "Warbixinnada Magac La'aanta ah",
    panel_by_type:  "Warbixinnada Noocyada ah",
    panel_by_status:"Diiwaangelinta Xaaladda",
    panel_monthly:  "Hagaajinta Bisheed (6 Bilood oo Dambe)",
    panel_by_ward:  "Warbixinnada Xaafadda ah",
    panel_recent:   "Warbixinnada Dhowaan",
    col_ref:        "Lambarka",
    col_ward:       "Xaafadda",
    col_type:       "Nooca Warbixinta",
    col_status:     "Xaaladda",
    col_date:       "Taariikhda",
    sensitive_note: "Faahfaahinta xasaasiga ah waa la qariyay muuqaalka guud",

    /* ── BOGGA GELITAANKA ── */
    login_title:   "Nidaamka Xog-ogaanshaha FGM",
    login_sub:     "Degmada Mandera East, Kenya",
    tab_admin:     "⚙️ Maamulaha / Saraakiisha",
    tab_user:      "👤 Xubin Bulshada",
    lbl_email:     "Ciwaanka Iimaaylka",
    lbl_username:  "Magaca Isticmaalaha",
    lbl_password:  "Erayga Sirta ah",
    lbl_confirm:   "Xaqiiji Erayga Sirta ah",
    lbl_phone:     "Lambarka Telefoonka (ikhtiyaari)",
    btn_admin_login:"🔐 Gal Maamule / Saraakiil",
    btn_user_login: "🔐 Gal",
    btn_create:     "Abuur Xisaab →",
    default_note:   "Default: admin@fgmsystem.ke / password",
    no_account:     "Ma lihid xisaab?",
    reg_link:       "Halkan iska diiwaangeli",
    have_account:   "Hore u diiwangeshay?",
    login_link:     "Halkan gal",
    back_home:      "← Ku Noqo Guriga",
    anon_link:      "📣 Warbixin Magac la'aan ah (Gal looma baahna)",

    /* ── FOOTER ── */
    footer_brand_desc: "Goob ammaan ah, qarsoodi ah oo loogu talagalay warbixinta kiisaska FGM iyo helitaanka kheyraadka waxbarashada ee Degmada Mandera East, Kenya.",
    footer_emergency:  "Khadka Degdegga:",
    footer_links:      "Xiriiriyeyaasha Degdega ah",
    footer_resources:  "Kheyraadka Muhiimka ah",
    footer_contact:    "Xiriiriyeyaasha Degdegga",
    footer_helpline:   "Khadka Degdegga Qaranka",
    footer_gender:     "Rabshadda Jinsiga",
    footer_police:     "Degdegga Booliiska",
    footer_copy:       "Nidaamka Xog-ogaanshaha FGM, Degmada Mandera East",
    footer_kemu:       "Machadka KeMU TVET",

    /* ── DEGDEGGA ── */
    emerg_title: "Caawimaad Degdeg ah Ma Rabtaa?",
    emerg_text:  "Haddii gabar khatar degdeg ah ku jirto, hadda la xiriir adeegyada degdegga ah.",
    emerg_helpline: "Khadka Degdegga Qaranka",
    emerg_gender:   "Rabshadda Jinsiga",
    emerg_police:   "Degdegga Booliiska",
    emerg_free:     "Bilaash · 24/7",
    emerg_emergency:"Degdeg",

    /* ── BOGGA BARASHO ── */
    learn_document_title: "Barashada Gudniinka Fircooniga ah | Nidaamka Wacyigelinta FGM",
    brand_location: "Degmada Mandera East, Kenya",
    learn_title: "Fahamka Gudniinka Haweenka (FGM)",
    learn_sub:   "Hagid dhamaystiran oo caddaymo ku salaysan, kuna saabsan waxa FGM yahay, saamaynta caafimaadka, sharciga Kenya iyo sida loo caawiyo.",
    toc_title:   "Boggan Ku Jira",
    on_this_page:"Boggan Ku Jira",

    s1_h:   "Gudniinka Haweenka (FGM) Waa Maxay?",
    s2_h:   "Afarta Nooc ee FGM",
    s3_h:   "Saamaynta Degdegga ah / Gaaban",
    s4_h:   "Saamaynta Dheer & Waarta ee Nolosha",
    s5_h:   "Waxa Sharciga Kenya ka Leeyahay FGM",
    s6_h:   "FGM Kenya iyo Aduunka",
    s7_h:   "Khuraafaadka Guud iyo Xaqiiqda",
    s8_h:   "Gabar kastaa waxay xaq u leedahay badbaado, caafimaad iyo karaamo",
    s9_h:   "Sida Aad u Caawin Kartid Joojinta FGM",
    s10_h:  "Su'aalaha La Isla Weydiiya",

    learn_definition: "Gudniinka Fircooniga ah (FGM) waa hab kasta oo sababa in qayb ama dhammaan xubnaha taranka dibadda ee gabadha laga jaro ama dhaawac loo geysto, iyadoo aan jirin sabab caafimaad.",
    learn_who_recognises: "Hay'adda Caafimaadka Adduunka (WHO) waxay FGM u aqoonsan tahay xadgudub ka dhan ah xuquuqda aadanaha ee gabdhaha iyo haweenka. Dhaqanka waxaa bulshooyin badan ku sii haya caado, cadaadis bulsho iyo aaminsanaanta khaldan ee ah inuu muhiim u yahay guurka gabadha.",
    learn_no_benefit: "<strong>FGM wax faa'iido caafimaad ah ma leh, wuxuuna keenaa dhaawac aan laga soo kaban karin.</strong> Diimaha waaweyn midkoodna ma farayo mana taageerayo. Mandera East, Nooca III (xiridda daloolka) ayaa ugu badan waana kan ugu daran; badanaa waxaa lagu sameeyaa gabdhaha da'doodu u dhexayso 8 ilaa 14 sano xilliyada fasaxa dugsiga.",
    learn_who_quote: "“FGM wax faa'iido caafimaad ah ma leh, siyaabo badanna ayuu u waxyeelleeyaa gabdhaha iyo haweenka. Waxa uu ka kooban yahay jarid iyo dhaawicid unugyo caafimaad qaba oo caadi ah.”",
    learn_who_cite: "Hay'adda Caafimaadka Adduunka (WHO), 2023",
    learn_types_intro: "WHO waxay FGM u kala saartaa afar nooc. <strong>Dhammaan noocyadu waa waxyeello</strong>; ma jiro nooc “fudud” ama “ammaan” ah. Mandera East, <strong>Nooca III</strong> ayaa ugu badan waana kan ugu khatarta badan.",
    learn_diagram_note: "Sawirradu waa tusaalooyin fudud oo waxbarasho, mana aha sawirro muujinaya qaab-dhismeedka jirka. Nooc kasta hoos ayaa lagu sharxay.",
    type1_title: "Nooca I: Jaridda kintirka",
    type1_desc: "Qayb ama dhammaan kintirka ayaa la jaraa; marar dhif ahna maqaarka ku daboolan ayaa keliya la jaraa.",
    type1_severity: "Waxyeello daran",
    type2_title: "Nooca II: Jarid dheeraad ah",
    type2_desc: "Qayb ama dhammaan kintirka iyo faruuryaha yaryar ayaa la jaraa; mararka qaarkood faruuryaha waaweynna waa lagu daraa. Waa nooc ku badan qaybo badan oo Afrika ah.",
    type2_severity: "Waxyeello aad u daran",
    type3_title: "Nooca III: Xiridda daloolka ⚠️",
    type3_desc: "Faruuryaha ayaa la jaraa dabadeedna la isku soo dhoweeyaa si loo ciriiriyo daloolka siilka. Dalool yar ayaa loo reebaa kaadida iyo dhiigga caadada. <strong>Mandera East ayuu ugu badan yahay, wuxuuna leeyahay khatarta ugu sarreysa.</strong>",
    type3_severity: "Nooca ugu daran",
    type4_title: "Nooca IV: Habab kale",
    type4_desc: "Hababka kale ee waxyeellada leh waxaa ka mid ah mudid, daloolin, jeexid, xoqid ama gubid. Dhaawac kasta oo si ula kac ah loogu geysto xubnaha taranka sababo aan caafimaad ahayn waa FGM.",
    type4_severity: "Waxyeello daran",
    learn_effects_title: "Saamaynta Degdegga ah iyo tan Waarta",
    learn_effects_intro: "FGM wuxuu sababi karaa dhaawac degdeg ah iyo dhibaatooyin nolosha oo dhan jira. <strong>Nooc ama da' ammaan ah ma jiro.</strong> Hoos waxaa ku qoran qaar ka mid ah waxyeellooyinka la yaqaan.",
    learn_short_effects_title: "⚡ Saamaynta Degdegga ah",
    effect_pain: "<strong>Xanuun daran</strong><span>Waxaa la sameeyaa iyada oo aan suuxdin la siin, badanaana qalab aan nadiif ahayn la adeegsanayo.</span>",
    effect_bleeding: "<strong>Dhiig-bax badan</strong><span>Wuxuu sababi karaa dhimasho.</span>",
    effect_shock: "<strong>Jirku inuu shoog galo</strong><span>Waxaa sababa dhiig-lumis, xanuun iyo argagax.</span>",
    effect_infection: "<strong>Caabuq</strong><span>Bakteeriyo iyo teetano ayaa ka dhalan kara qalab aan nadiif ahayn.</span>",
    effect_swelling: "<strong>Barar iyo nabarro</strong><span>Waxay muujinayaan dhaawac daran oo unugyada jirka gaara.</span>",
    effect_urine: "<strong>Kaadi ku adkaata</strong><span>Bararku wuxuu kaadida ka dhigi karaa mid adag ama aan suurtagal ahayn.</span>",
    effect_fever: "<strong>Qandho iyo sepsis</strong><span>Sepsis-ku waa caabuq dhiigga ku fida oo nafta halis geliya.</span>",
    effect_death: "<strong>Dhimasho</strong><span>Waxaa sababi kara dhiig-bax aan la xakamayn ama caabuq daran.</span>",
    learn_long_effects_title: "🩺 Saamaynta Muddada Dheer",
    effect_chronic_pain: "<strong>Xanuun joogto ah</strong><span>Xanuun muddo dheer ka jira xubnaha taranka.</span>",
    effect_urinary_infections: "<strong>Caabuqa kaadi-mareenka</strong><span>Caabuq soo noqnoqda wuxuu dhaawici karaa marinnada kaadida.</span>",
    effect_cysts: "<strong>Burooyin iyo malax-urur</strong><span>Nabarro ayaa keeni kara burooyin ama malax-urur.</span>",
    effect_menstruation: "<strong>Xanuunka caadada</strong><span>Dhiigga caadadu wuu xannibmi karaa ama si dhib leh ayuu u soo bixi karaa.</span>",
    effect_sexual_pain: "<strong>Xanuunka galmada</strong><span>Galmadu aad bay u xanuun badnaan kartaa ama suurtagal ma noqon karto.</span>",
    effect_infertility: "<strong>Dhalmo la'aan</strong><span>Waxaa sababi kara caabuq iyo nabarro.</span>",
    effect_childbirth: "<strong>Dhibaatooyinka dhalmada</strong><span>Foosha oo xannibanta waxay halis gelin kartaa hooyada.</span>",
    effect_baby_risk: "<strong>Khataraha ilmaha</strong><span>Khatarta dhimashada ilmaha cusub ayaa kordhi karta xilliga dhalmada.</span>",
    effect_ptsd: "<strong>Jug maskaxeed iyo niyad-jab</strong><span>Dhaawaca nafsiga ahi wuxuu yeelan karaa saameyn waarta.</span>",
    effect_withdrawal: "<strong>Ka fogaanshaha bulshada</strong><span>Ceebta iyo cabsidu waxay dhaawici karaan kalsoonida iyo xiriirrada.</span>",
    stat_birth_risk: "Khatarta dhimashada xilliga dhalmada oo ka badan, Nooca III",
    stat_maternal_risk: "Khatarta dhimashada hooyada oo ku kordha haweenka qaba FGM",
    stat_global_total: "Gabdho iyo haween maanta dunida ku nool oo FGM lagu sameeyay",
    learn_kenya_law_intro: "Kenya waxay leedahay sharciyo adag oo gabdhaha ka ilaaliya FGM. <strong>Caado-dhaqameed cudurdaar sharci ma aha.</strong> Qof kasta oo Kenya jooga waxaa ilaaliya sharciyadan.",
    law_1990_title: "Awaamiirta Wasaaradda Caafimaadka",
    law_1990_desc: "Waxay shaqaalaha caafimaadka ka mamnuucday inay FGM ku sameeyaan xarumaha caafimaadka. Awaamiirtu way koobnayd, mana khusayn dadka dhaqanka ku sameeya.",
    law_2001_title: "Xeerka Carruurta: Qodobka 14",
    law_2001_desc: "Wuxuu carruurta ka ilaaliyay caadooyinka waxyeellada leh, wuxuuna aqoonsaday xaqa ay u leeyihiin in laga ilaaliyo dhaawaca jirka. FGM lagu sameeyo carruurta wuxuu noqday sharci-darro.",
    law_2010_title: "Dastuurka Kenya, 2010: Qodobka 53",
    law_2010_desc: "Wuxuu carruurta u dammaanad qaaday ilaalin ka dhan ah xadgudubka, dayacaadda iyo caadooyinka waxyeellada leh. Mamnuucidda FGM waxay noqotay ilaalin dastuuri ah.",
    law_2011_title: "⚖️ Xeerka Mamnuucidda FGM, Lambarka 32 ee 2011",
    law_2011_desc: "Sharcigan muhiimka ah wuxuu FGM ka dhigay dembi guud ahaan Kenya. Wuxuu qeexayaa dembiyada, ciqaabaha iyo amarada ilaalinta, waana sharciga ugu weyn ee gabdhaha ilaaliya.",
    law_2019_title: "Qorshaha Qaran ee Joojinta FGM (2019–2022)",
    law_2019_desc: "Qorshe dowladeed oo isku dubbariday dadaallada lagu joojinayo FGM iyadoo la xoojinayo fulinta sharciga, hawlgelinta bulshada iyo waxbarashada.",
    law_penalties_title: "⚖️ Ciqaabaha ku jira Xeerka Mamnuucidda FGM ee 2011",
    law_performing_title: "Qofka FGM sameeya",
    law_performing_desc: "Ganaax gaaraya 200,000 oo shilin Kenya ah ama xabsi gaaraya 3 sano, ama labadaba.",
    law_assisting_title: "Caawinta ama fududaynta FGM",
    law_assisting_desc: "Ciqaab la mid ah: ganaax 200,000 oo shilin Kenya ah ama xabsi 3 sano ah, ama labadaba.",
    law_parent_title: "Waalidka ama masuulka oggolaada",
    law_parent_desc: "Waxaa lagu oogayaa dacwad dembiyeed, isagoo loo aqoonsanayo qof dembiga ka qayb qaatay.",
    law_death_title: "Haddii dhibbanuhu u dhinto",
    law_death_desc: "Xabsi daa'in.",
    law_medical_title: "Shaqaalaha caafimaadka ee FGM sameeya",
    law_medical_desc: "Ruqsadda caafimaadka waa lagala noqon karaa, waxaana raaci kara dacwad dembiyeed iyo xabsi.",
    law_note: "<strong>Fiiro gaar ah:</strong> Gabdhaha oo xadka looga gudbiyo Soomaaliya si FGM loogu sameeyo sidoo kale waa sharci-darro marka loo eego sharciga Kenya. Caado ama sheegasho diimeed cudurdaar sharci ma aha.",
    learn_global_intro: "FGM waxaa laga sameeyaa <strong>30 dal</strong> oo ku yaalla Afrika, Bariga Dhexe iyo Aasiya, sidoo kale bulshooyinka qurbajoogta ah. In ka badan <strong>200 milyan oo gabdho iyo haween ah</strong> ayaa maanta la nool saameynta FGM.",
    learn_global_kenya: "<strong>Kenya</strong>, heerka guud ee FGM wuxuu hoos uga dhacay 38% (1998) ilaa qiyaastii 21% (2014). Hase yeeshee, tirooyinkani ma muujiyaan kala duwanaanshaha gobollada. <strong>Heerka Gobolka Mandera weli waa 95.9%</strong>. Haddii aan tallaabo degdeg ah la qaadin, hadafka Qaramada Midoobay ee 2030 laguma gaari doono halkan.",
    learn_global_quote: "“Haddii horumarku ku socdo xawaaraha hadda jira, in ka badan 68 milyan oo gabdhood ayaa la gudayaa inta u dhexaysa 2015 iyo 2030.”",
    learn_global_cite: "Warbixinta UNICEF ee Gudniinka Fircooniga ah, 2020",
    learn_myths_intro: "Sheekooyinkan khaldan ayaa marmarsiiyo looga dhigtaa FGM. Fahamka xaqiiqadu waa mid ka mid ah siyaabaha ugu waxtarka badan ee lagu joojin karo. Taabo su'aal kasta si aad jawaabta u aragto.",
    myth1_question: "❌ SHEEKO KHALDAN: Diinta Islaamku ama diimo kale ayaa faraya FGM",
    myth1_answer: "<strong>XAQIIQ:</strong> Diimaha waaweyn midkoodna ma farayo FGM. Kuma xusna Qur'aanka, Baybalka ama Tawreedda. Jaamacadda Al-Azhar ee Masar waxay sheegtay inuusan FGM sal ku lahayn Islaamka. Waa caado bulsheed, mana aha waajib diimeed.",
    myth2_question: "❌ SHEEKO KHALDAN: FGM wuxuu gabdhaha ka dhigaa nadiif",
    myth2_answer: "<strong>XAQIIQ:</strong> Taas lidkeeda ayaa jirta. Jirka gabadhu isagaa is-nadiifiya. Jaridda unugyada caafimaadka qaba waxay keentaa nabarro iyo caabuqyo soo noqnoqda, burooyin iyo dhibaatooyin kaadi. FGM wuxuu si weyn u kordhiyaa khatarta caabuqa.",
    myth3_question: "❌ SHEEKO KHALDAN: Gabar FGM aan lagu samayn lama guursan karo",
    myth3_answer: "<strong>XAQIIQ:</strong> Guurka iyo FGM isma laha xiriir sharci ama caafimaad. Waa aaminsanaan bulsheed oo isbeddelaysa. Rag badan oo Kenya jooga, oo ay ku jiraan kuwa Mandera, ayaa sheegay inaysan FGM shardi uga dhigin guurka. Hoggaamiyeyaasha bulshada iyo ragga dhallinyarada ahi way ka hadli karaan oo way diidi karaan shuruuddan.",
    myth4_question: "❌ SHEEKO KHALDAN: Nooca I waa la aqbali karaa maadaama uu “fudud” yahay",
    myth4_answer: "<strong>XAQIIQ:</strong> Ma jiro nooc FGM ah oo ammaan ama la aqbali karo. Dhammaan noocyadu waxay keenaan dhaawac jireed iyo mid nafsiyeed. WHO, Qaramada Midoobay iyo sharciga Kenya waxay dhammaan noocyada u aqoonsan yihiin xadgudub xuquuqda aadanaha ah.",
    myth5_question: "❌ SHEEKO KHALDAN: FGM wuxuu dumarka ka dhigaa kuwo si fudud u uuraysta",
    myth5_answer: "<strong>XAQIIQ:</strong> FGM wuxuu sababi karaa dhalmo la'aan iyadoo ay sabab u yihiin caabuq, nabarro iyo dhibaatooyinka dhalmada. Haweenka FGM lagu sameeyay waxay halis dheeraad ah ugu jiraan dhibaatooyinka taranka iyo uuraysiga. FGM wuxuu yareeyaa awoodda taranka; ma kordhiyo.",
    myth6_question: "❌ SHEEKO KHALDAN: Gabdhuhu si dhakhso ah ayay uga bogsadaan, wax saamayn waartana kuma reebo",
    myth6_answer: "<strong>XAQIIQ:</strong> Cilmi-baadhistu waxay muujinaysaa in gabdhuhu la kulmaan dhaawac nafsiyeed oo waara xitaa marka nabarrada jirku bogsadaan. Dhibbanayaashu waxay la kulmi karaan jug maskaxeed, niyad-jab iyo welwel. Qaar badan waxay tobannaan sano la noolaadaan xanuun joogto ah.",
    learn_message_intro: "Waxaan aaminsanahay in gabar kasta oo ku dhalata Mandera East, Kenya ama meel kasta oo dunida ah ay xaq buuxa u leedahay jirkeeda, caafimaadkeeda iyo mustaqbalkeeda. FGM ma aha dhaqan, caado ama diin. Waa waxyeello, waana la joojin karaa.",
    pillar_protection_title: "Ilaalin",
    pillar_protection_desc: "Gabarna ma aha inay wajahdo FGM. Waxaa naga go'an in gabadh kasta oo Mandera East ku korto iyadoo sharciga, bulshadeeda iyo dadka ku hareeraysan ay ilaaliyaan.",
    pillar_education_title: "Waxbarasho",
    pillar_education_desc: "Aqoontu waxay jebisaa silsiladda waxyeellada. Waxaan ka shaqaynaa in bulshadu hesho xog sax ah oo caddayn ku salaysan si ay go'aanno xor ah oo xog-ogaal ah ugu gaadho gabdhaheeda.",
    pillar_empowerment_title: "Awood-siinta",
    pillar_empowerment_desc: "Gabdhaha xuquuqdooda yaqaan way ka adag tahay in la waxyeelleeyo. Waxaan cod u yeelaynaa haweenka iyo gabdhaha ka hadlaya, diidaya FGM, una dhisaya mustaqbal cusub.",
    learn_message_to_girls: "<strong>Gabdhaha Mandera East:</strong> Kaligiin ma tihidin. Wixii idinku dhacay ama dhici kara khaladkiinna ma aha. Xuquuq ayaad leedihiin, qiimo ayaad leedihiin, waxaadna mudan tihiin nolol aan xanuun lahayn.",
    learn_message_to_community: "<strong>Bulshada:</strong> Isbeddel waa suurtagal. Boqolaal bulsho oo Afrika ku nool ayaa joojiyay FGM iyagoo ilaashaday aqoonsigooda dhaqameed. Qiimaha gabadha laguma cabbiro gudniin.",
    learn_more_resources: "📚 Kheyraad Dheeraad ah",
    learn_action_intro: "Joojinta FGM waxay u baahan tahay in qof walba tallaabo qaado. Waxyaabahan ayaad maanta samayn kartaa:",
    help_report_title: "Si Qarsoodi ah u Gudbi Warbixin",
    help_report_desc: "Haddii aad taqaan gabar khatar ku jirta, isla markiiba ku gudbi warbixin nidaamkeena ammaan ah. Magac ama akoon looma baahna. Warbixintaadu waxay badbaadin kartaa nolol.",
    help_report_link: "Gudbi Warbixin →",
    help_talk_title: "Ka Hadal",
    help_talk_desc: "Aamusnaantu waxay ilaalisaa FGM. Si daacad ah ula hadal qoyska iyo hoggaamiyeyaasha bulshada. Ka hor tag sheekooyinka khaldan markaad maqasho.",
    help_learn_title: "Barashada Sii Wad",
    help_learn_desc: "Akhri oo faafi xog caddayn ku salaysan. Boggan iyo kheyraadkeennu waxay noqon karaan bilowga wada-hadal.",
    help_learn_image_alt: "Sawir waxbarasho oo muujinaya laba qalin oo isdhaafsan iyo qoraal ku saabsan sababta FGM loo barto.",
    help_learn_image_caption: "Barashadu waxay bulshada ka caawisaa ilaalinta gabdhaha iyo gaarista go'aanno xog-ogaal ah.",
    help_resources_link: "Eeg Kheyraadka →",
    help_survivors_title: "Taageer Dhibbanayaasha",
    help_survivors_desc: "Haweenka iyo gabdhaha la nool FGM waxay u baahan yihiin naxariis. Ka taageer helitaanka adeegyada caafimaadka iyo la-talinta iyada oo aan ceebayn jirin.",
    help_survivors_image_alt: "Xubno bulshada ka tirsan oo taageeraya haweeney dhexda fadhida.",
    help_survivors_image_caption: "Dhageysi, daryeel iyo taageero ayaa wax weyn ka beddela.",
    help_parents_title: "Waalid: Ilaali Gabadhaada",
    help_parents_desc: "Waxaad xaq iyo waajib u leedahay inaad gabadhaada FGM ka ilaaliso. Haddii cadaadis lagu saaro, taageero ka raadso ururrada maxalliga ah.",
    help_emergency_title: "La Xiriir Adeegyada Gurmadka",
    help_emergency_desc: "Haddii gabar khatar degdeg ah ku jirto, hadda wac <strong>116</strong> (bilaash, habeen iyo maalin) ama <strong>999</strong>. Ha sugin.",
    faq1_question: "Maxaan sameeyaa haddii aan arko FGM oo la samaynayo?",
    faq1_answer: "Isla markiiba ku gudbi warbixin nidaamkeena qarsoodiga ah. Waxaad sidoo kale wici kartaa 116 ama tegi kartaa saldhigga booliiska ee kuugu dhow. Sharcigu wuxuu kaa ilaaliyaa aargoosiga haddii aad si daacad ah u soo sheegto FGM.",
    faq2_question: "FGM ma lagu daawayn karaa ama dib ma looga noqon karaa?",
    faq2_answer: "Haweenka lagu sameeyay Nooca III, hab caafimaad oo loo yaqaan <strong>furidda nabarka</strong> ayaa kala furi kara unugyada nabarka si xanuunka loo yareeyo, caafimaadkuna u wanaagsanaado. La-talin nafsiyeedna waa la heli karaa. Inkastoo aan unuggii asalka ahaa si buuxda loo soo celin karin, daaweyntu waxay si weyn u hagaajin kartaa nolosha.",
    faq3_question: "Ma la i xiri doonaa haddii aan soo sheego FGM?",
    faq3_answer: "Maya. Xeerka Mamnuucidda FGM ee 2011 ayaa ilaalinaya dadka soo sheega. Nidaamkan waxaad ku soo sheegi kartaa adigoo gebi ahaan qarsoodi ah. Magac iyo akoon midna looma baahna. Aargoosiga qof si daacad ah u soo sheegay FGM laftiisu waa dembi.",
    faq4_question: "Taageero noocee ah ayay gabdhaha Mandera ka heli karaan?",
    faq4_answer: "Taageero waxaa laga heli karaa xarumaha caafimaadka ee gobolka (adeegyada caafimaadka taranka), ururrada maxalliga ah (la-talin iyo gargaar sharci), khadka qaranka ee rabshadaha jinsiga (1195), Guddiga Kenya ee Joojinta FGM iyo nidaamkan warbixinta.",
    faq5_question: "Bulshooyinku ma joojin karaan FGM iyaga oo aan lumin dhaqankooda?",
    faq5_answer: "Haa, bulshooyin badanna hore ayay u sameeyeen. Boqolaal bulsho oo Afrika ku nool ayaa joojiyay FGM iyagoo ilaashaday aqoonsigooda, dabaaldegyadooda iyo xafladaha qaangaarnimada. Xaflado kale ayaa beddeli kara gudniinka iyada oo aan waxyeello la geysan. Dhaqanku wuu isbeddelaa; bulshadu waxay dooran kartaa waxa ay ilaalinayso iyo waxa ay ka tegayso.",
    report_submit_anonymous: "📣 Gudbi Warbixin Qarsoodi ah",
    footer_system_name: "🌿 Nidaamka Wacyigelinta FGM",
    footer_emergency_label: "Gurmad",
    nav_report_anonymous: "📣 Warbixin Qarsoodi ah",
    ref_who: "WHO: Xaashida Xogta FGM",
    ref_unicef: "UNICEF: Xogta FGM",
    ref_board: "Guddiga Kenya ee Joojinta FGM",

    loading: "Soo Raraya…",
    no_data: "Xog lama helin.",
    view:    "Arag",
    back:    "← Dib u Noqo",
  }
};


/* ============================================================
   LANGUAGE FUNCTIONS
   These functions switch the language and apply translations
   ============================================================ */

/* Get the current language. Default is English. */
function getCurrentLang() {
  /* localStorage saves data in the browser between page loads */
  return localStorage.getItem('fgm_lang') || 'en';
}

/* Set the language and save it */
function setLang(lang) {
  localStorage.setItem('fgm_lang', lang);
}

/* Get a translation for a specific key */
function t(key) {
  const lang = getCurrentLang();
  /* Return the translation, or fall back to English, or return the key itself */
  return TRANSLATIONS[lang][key] || TRANSLATIONS['en'][key] || key;
}

/* Apply translations to ALL elements on the page that have data-i18n */
function applyTranslations() {
  const lang = getCurrentLang();

  /* Find every element with data-i18n attribute */
  document.querySelectorAll('[data-i18n]').forEach(function(element) {
    const key = element.getAttribute('data-i18n');
    if (!element.hasAttribute('data-i18n-original')) {
      element.setAttribute('data-i18n-original', element.innerHTML);
    }
    const translation = TRANSLATIONS[lang][key];
    if (translation) {
      /* Use innerHTML so emoji and HTML tags work */
      element.innerHTML = translation;
    } else if (lang === 'en') {
      element.innerHTML = element.getAttribute('data-i18n-original');
    }
  });

  document.querySelectorAll('[data-i18n-alt]').forEach(function(element) {
    const key = element.getAttribute('data-i18n-alt');
    if (!element.hasAttribute('data-i18n-alt-original')) {
      element.setAttribute('data-i18n-alt-original', element.getAttribute('alt') || '');
    }
    const translation = TRANSLATIONS[lang][key];
    if (translation) {
      element.setAttribute('alt', translation);
    } else if (lang === 'en') {
      element.setAttribute('alt', element.getAttribute('data-i18n-alt-original'));
    }
  });

  /* Update the language toggle button text */
  const langBtn = document.getElementById('langBtn');
  if (langBtn) {
    langBtn.innerHTML = TRANSLATIONS[lang]['lang_btn'] || 'Soomaali';
  }

  /* Update the <html lang=""> attribute for accessibility */
  document.documentElement.lang = lang;

  /* Add RTL support if needed (Somali is LTR, so this is not needed now) */
  document.body.dir = 'ltr';
}

/* Toggle between English and Somali */
function toggleLanguage() {
  const current = getCurrentLang();
  const newLang = current === 'en' ? 'so' : 'en';
  setLang(newLang);
  applyTranslations();
}

/* Run when any page loads and apply the saved language. */
document.addEventListener('DOMContentLoaded', function() {
  applyTranslations();
});
