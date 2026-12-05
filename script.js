(function () {
  "use strict";

  const pageContent = document.getElementById("page-content");
  const toastRegion = document.getElementById("toast-region");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalContent = document.getElementById("modal-content");
  const eventsKey = "scamshield.protectionEvents.v2";
  const settingsKey = "scamshield.protectionSettings.v2";

  const iconPaths = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.07 0l2-2A5 5 0 0 0 12 3.93l-1.15 1.14"/><path d="M14 11a5 5 0 0 0-7.07 0l-2 2A5 5 0 0 0 12 20.07l1.15-1.14"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5z"/><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20M8 7h8M8 10h6"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.3 1-1.4 2.4-1.5-.6a7.9 7.9 0 0 1-1.7 1l-.2 1.6h-2.8l-.3-1.6a7.9 7.9 0 0 1-1.7-1l-1.5.6-1.4-2.4 1.3-1a7.5 7.5 0 0 1 0-2l-1.3-1 1.4-2.4 1.5.6a7.9 7.9 0 0 1 1.7-1l.3-1.6h2.8l.2 1.6a7.9 7.9 0 0 1 1.7 1l1.5-.6 1.4 2.4-1.3 1a7.5 7.5 0 0 1 0 2Z" transform="translate(-1 -1) scale(.96)"/>',
    shield: '<path d="M12 3 20 6v6.2c0 5-3.3 9.2-8 10.8-4.7-1.6-8-5.8-8-10.8V6l8-3Z"/><path d="m8.5 12.2 2.3 2.3 4.8-5"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4 4"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    alert: '<path d="M10.3 4.3 2.8 17.2A2 2 0 0 0 4.5 20h15a2 2 0 0 0 1.7-2.8L13.7 4.3a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4m0 3h.01"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 4v3"/>',
    external: '<path d="M14 4h6v6m-11 5L20 4"/><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/>',
    trash: '<path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18m0-18a14 14 0 0 0 0 18"/>',
    spark: '<path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z"/>'
  };

  const pageLabels = {
    dashboard: "Protection dashboard",
    alerts: "Threat alerts",
    interception: "Suspicious link intercepted",
    warning: "Dangerous website warning",
    history: "Detection history",
    blocked: "Blocked links",
    settings: "Security settings",
    profile: "Your profile",
  };
  const defaults = {
    protectionActive: true,
    alertNotifications: true,
    compactSidebar: false,
    warningLanguage: "en",
    theme: "dark"
  };
  const warningLanguages = [
    { code: "en", label: "English", htmlLang: "en" },
    { code: "ta", label: "தமிழ் (Tamil)", htmlLang: "ta-IN" },
    { code: "hi", label: "हिन्दी (Hindi)", htmlLang: "hi-IN" },
    { code: "te", label: "తెలుగు (Telugu)", htmlLang: "te-IN" },
    { code: "ml", label: "മലയാളം (Malayalam)", htmlLang: "ml-IN" }
  ];
  const warningMessages = {
    en: {
      dangerEyebrow: "DANGEROUS LINK STOPPED · HIGH RISK",
      dangerTitle: "STOP! This link may be unsafe.",
      dangerMessage: "This site could steal your personal details. Don’t open it.",
      suspiciousTitle: "This link looks unusual.",
      suspiciousMessage: "We don’t know this website. It may not be safe.",
      stoppedLabel: "LINK STOPPED",
      dangerRisk: "HIGH RISK",
      suspiciousRisk: "CHECK THIS LINK",
      addressLabel: "WEBSITE ADDRESS",
      why: "Why we stopped it",
      dangerReason: "The website name looks like a sign-in page. Fake pages can steal passwords.",
      suspiciousReason: "We don’t recognize this website. Check who sent the link before opening it.",
      simple: "In simple words: this could be a fake website.",
      next: "Safety tips: what to do now",
      tipOne: "Don’t enter your password or personal details.",
      tipTwo: "Open the official app or type the website address yourself.",
      tipThree: "If this came in a message, check with the sender another way.",
      goBack: "Go back",
      block: "Block link",
      paused: "Protection is paused. This sample link was not opened.",
      intercepted: "ScamShield stopped this link before it opened. Take a moment to check it.",
      protectionWarning: "This sample link stays on this page. It was not opened."
    },
    ta: {
      dangerEyebrow: "ஆபத்தான இணைப்பு தடுக்கப்பட்டது · அதிக ஆபத்து",
      dangerTitle: "நிறுத்துங்கள்! இந்த இணைப்பு பாதுகாப்பற்றதாக இருக்கலாம்.",
      dangerMessage: "இந்தத் தளம் உங்கள் தனிப்பட்ட தகவல்களைத் திருடலாம். இதைத் திறக்க வேண்டாம்.",
      suspiciousTitle: "இந்த இணைப்பு சந்தேகமாக உள்ளது.",
      suspiciousMessage: "இந்த இணையதளத்தை எங்களால் உறுதிப்படுத்த முடியவில்லை. இது பாதுகாப்பற்றதாக இருக்கலாம்.",
      stoppedLabel: "தடுக்கப்பட்ட இணைப்பு",
      dangerRisk: "அதிக ஆபத்து",
      suspiciousRisk: "சந்தேகமான இணைப்பு",
      addressLabel: "இணையதள முகவரி",
      why: "ஏன் இதைத் தடுத்தோம்",
      dangerReason: "இந்த இணையதளப் பெயர் உள்நுழைவு பக்கம் போல உள்ளது. போலி பக்கங்கள் கடவுச்சொற்களைத் திருடலாம்.",
      suspiciousReason: "இந்த இணையதளத்தை நாங்கள் அறியவில்லை. திறப்பதற்கு முன் இணைப்பை அனுப்பியவரிடம் கேளுங்கள்.",
      simple: "எளிமையாகச் சொன்னால்: இது போலி இணையதளமாக இருக்கலாம்.",
      next: "பாதுகாப்பு குறிப்புகள்",
      tipOne: "உங்கள் கடவுச்சொல் அல்லது தனிப்பட்ட தகவல்களை உள்ளிட வேண்டாம்.",
      tipTwo: "அதிகாரப்பூர்வ செயலியைத் திறக்கவும் அல்லது இணையதள முகவரியை நீங்களே தட்டச்சு செய்யவும்.",
      tipThree: "இந்த இணைப்பு செய்தியில் வந்திருந்தால், அனுப்பியவரை வேறு வழியில் தொடர்புகொள்ளவும்.",
      goBack: "பின்னால் செல்லவும்",
      block: "இணைப்பைத் தடுக்கவும்",
      paused: "பாதுகாப்பு நிறுத்தப்பட்டுள்ளது. இந்த மாதிரி இணைப்பு திறக்கப்படவில்லை.",
      intercepted: "இந்த இணைப்பு திறப்பதற்கு முன் ScamShield தடுத்தது. முதலில் சரிபார்க்கவும்.",
      protectionWarning: "இந்த மாதிரி இணைப்பு இந்தப் பக்கத்திலேயே உள்ளது. இது திறக்கப்படவில்லை."
    },
    hi: {
      dangerEyebrow: "खतरनाक लिंक रोका गया · ज़्यादा खतरा",
      dangerTitle: "रुकें! यह लिंक सुरक्षित नहीं हो सकता।",
      dangerMessage: "यह वेबसाइट आपकी निजी जानकारी चुरा सकती है। इसे न खोलें।",
      suspiciousTitle: "यह लिंक थोड़ा अजीब लग रहा है।",
      suspiciousMessage: "हम इस वेबसाइट को नहीं पहचानते। यह सुरक्षित न हो सकती है।",
      stoppedLabel: "रोका गया लिंक",
      dangerRisk: "ज़्यादा खतरा",
      suspiciousRisk: "लिंक जाँचें",
      addressLabel: "वेबसाइट का पता",
      why: "हमने इसे क्यों रोका",
      dangerReason: "वेबसाइट का नाम साइन-इन पेज जैसा दिखता है। नकली पेज पासवर्ड चुरा सकते हैं।",
      suspiciousReason: "हम इस वेबसाइट को नहीं पहचानते। खोलने से पहले भेजने वाले से पूछें।",
      simple: "आसान शब्दों में: यह नकली वेबसाइट हो सकती है।",
      next: "सुरक्षा के आसान सुझाव",
      tipOne: "अपना पासवर्ड या निजी जानकारी न डालें।",
      tipTwo: "आधिकारिक ऐप खोलें या वेबसाइट का पता खुद लिखें।",
      tipThree: "अगर यह लिंक संदेश में आया है, तो भेजने वाले से किसी और तरीके से पूछें।",
      goBack: "वापस जाएँ",
      block: "लिंक रोकें",
      paused: "सुरक्षा बंद है। यह नमूना लिंक नहीं खोला गया।",
      intercepted: "खुलने से पहले ScamShield ने यह लिंक रोक दिया। पहले जाँच लें।",
      protectionWarning: "यह नमूना लिंक इसी पेज पर रोका गया है। इसे नहीं खोला गया।"
    },
    te: {
      dangerEyebrow: "ప్రమాదకర లింక్ ఆపబడింది · అధిక ప్రమాదం",
      dangerTitle: "ఆగండి! ఈ లింక్ సురక్షితం కాకపోవచ్చు.",
      dangerMessage: "ఈ వెబ్‌సైట్ మీ వ్యక్తిగత సమాచారాన్ని దొంగిలించవచ్చు. దీన్ని తెరవకండి.",
      suspiciousTitle: "ఈ లింక్ కొంచెం అనుమానంగా ఉంది.",
      suspiciousMessage: "ఈ వెబ్‌సైట్ మాకు తెలియదు. ఇది సురక్షితం కాకపోవచ్చు.",
      stoppedLabel: "ఆపిన లింక్",
      dangerRisk: "అధిక ప్రమాదం",
      suspiciousRisk: "లింక్‌ను తనిఖీ చేయండి",
      addressLabel: "వెబ్‌సైట్ చిరునామా",
      why: "దీన్ని ఎందుకు ఆపాము",
      dangerReason: "ఈ వెబ్‌సైట్ పేరు సైన్-ఇన్ పేజీలా ఉంది. నకిలీ పేజీలు పాస్‌వర్డ్‌లను దొంగిలించవచ్చు.",
      suspiciousReason: "ఈ వెబ్‌సైట్ మాకు తెలియదు. తెరవడానికి ముందు పంపిన వారిని అడగండి.",
      simple: "సులభంగా చెప్పాలంటే: ఇది నకిలీ వెబ్‌సైట్ కావచ్చు.",
      next: "భద్రతా సూచనలు",
      tipOne: "మీ పాస్‌వర్డ్ లేదా వ్యక్తిగత సమాచారాన్ని నమోదు చేయకండి.",
      tipTwo: "అధికారిక యాప్‌ను తెరవండి లేదా వెబ్‌సైట్ చిరునామాను మీరే టైప్ చేయండి.",
      tipThree: "ఈ లింక్ సందేశంలో వస్తే, పంపిన వారిని వేరే మార్గంలో అడగండి.",
      goBack: "వెనక్కి వెళ్లండి",
      block: "లింక్‌ను బ్లాక్ చేయండి",
      paused: "రక్షణ ఆపివేయబడింది. ఈ నమూనా లింక్ తెరవబడలేదు.",
      intercepted: "తెరవకముందే ScamShield ఈ లింక్‌ను ఆపింది. ముందుగా తనిఖీ చేయండి.",
      protectionWarning: "ఈ నమూనా లింక్ ఈ పేజీలోనే ఆపబడింది. ఇది తెరవబడలేదు."
    },
    ml: {
      dangerEyebrow: "അപകടകരമായ ലിങ്ക് തടഞ്ഞു · ഉയർന്ന അപകടം",
      dangerTitle: "നിർത്തൂ! ഈ ലിങ്ക് സുരക്ഷിതമല്ലായിരിക്കാം.",
      dangerMessage: "ഈ വെബ്സൈറ്റ് നിങ്ങളുടെ സ്വകാര്യ വിവരങ്ങൾ മോഷ്ടിച്ചേക്കാം. ഇത് തുറക്കരുത്.",
      suspiciousTitle: "ഈ ലിങ്ക് സംശയാസ്പദമാണ്.",
      suspiciousMessage: "ഈ വെബ്സൈറ്റ് ഞങ്ങൾക്ക് പരിചിതമല്ല. ഇത് സുരക്ഷിതമല്ലായിരിക്കാം.",
      stoppedLabel: "തടഞ്ഞ ലിങ്ക്",
      dangerRisk: "ഉയർന്ന അപകടം",
      suspiciousRisk: "ലിങ്ക് പരിശോധിക്കുക",
      addressLabel: "വെബ്സൈറ്റ് വിലാസം",
      why: "എന്തുകൊണ്ട് തടഞ്ഞു",
      dangerReason: "വെബ്സൈറ്റിന്റെ പേര് സൈൻ-ഇൻ പേജ് പോലെയാണ്. വ്യാജ പേജുകൾ പാസ്‌വേഡുകൾ മോഷ്ടിക്കാം.",
      suspiciousReason: "ഈ വെബ്സൈറ്റ് ഞങ്ങൾക്ക് പരിചിതമല്ല. തുറക്കുന്നതിന് മുമ്പ് അയച്ച ആളോട് ചോദിക്കുക.",
      simple: "ലളിതമായി പറഞ്ഞാൽ: ഇത് വ്യാജ വെബ്സൈറ്റ് ആയിരിക്കാം.",
      next: "സുരക്ഷാ നിർദ്ദേശങ്ങൾ",
      tipOne: "നിങ്ങളുടെ പാസ്‌വേഡോ സ്വകാര്യ വിവരങ്ങളോ നൽകരുത്.",
      tipTwo: "ഔദ്യോഗിക ആപ്പ് തുറക്കുക അല്ലെങ്കിൽ വെബ്സൈറ്റ് വിലാസം സ്വയം ടൈപ്പ് ചെയ്യുക.",
      tipThree: "ഈ ലിങ്ക് സന്ദേശത്തിലൂടെ വന്നതാണെങ്കിൽ അയച്ച ആളോട് മറ്റൊരു മാർഗത്തിൽ ചോദിക്കുക.",
      goBack: "തിരികെ പോകുക",
      block: "ലിങ്ക് തടയുക",
      paused: "സംരക്ഷണം നിർത്തിയിരിക്കുന്നു. ഈ മാതൃകാ ലിങ്ക് തുറന്നിട്ടില്ല.",
      intercepted: "തുറക്കുന്നതിന് മുമ്പ് ScamShield ഈ ലിങ്ക് തടഞ്ഞു. ആദ്യം പരിശോധിക്കുക.",
      protectionWarning: "ഈ മാതൃകാ ലിങ്ക് ഈ പേജിൽ തന്നെ തടഞ്ഞു. ഇത് തുറന്നിട്ടില്ല."
    }
  };

  let currentPage = "dashboard";
  let currentEventId = null;
  let previousPage = "dashboard";
  let toastTimer;

  function icon(name, extraClass) {
    return '<span class="nav-icon ' + (extraClass || "") + '" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + (iconPaths[name] || iconPaths.info) + "</svg></span>";
  }

  function hydrateIcons(root) {
    (root || document).querySelectorAll("[data-icon]").forEach(function (element) {
      element.innerHTML = iconPaths[element.dataset.icon]
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + iconPaths[element.dataset.icon] + "</svg>"
        : "";
    });
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }

  function readStorage(key, fallback) {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : fallback;
    } catch (error) {
      showToast("Local storage is unavailable. Some changes may not persist.", "error");
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      showToast("Could not save this change on this device.", "error");
      return false;
    }
  }

  function getEvents() {
    const saved = readStorage(eventsKey, []);
    return Array.isArray(saved) ? saved.filter(function (item) { return item && item.id && item.url && item.risk; }) : [];
  }

  function saveEvents(events) {
    writeStorage(eventsKey, events.slice(0, 100));
  }

  function getSettings() {
    const saved = readStorage(settingsKey, {});
    const settings = Object.assign({}, defaults, saved && typeof saved === "object" ? saved : {});
    if (!warningLanguages.some(function (language) { return language.code === settings.warningLanguage; })) {
      settings.warningLanguage = "en";
    }
    if (settings.theme !== "light" && settings.theme !== "dark") {
      settings.theme = "dark";
    }
    return settings;
  }

  function getWarningLanguage() {
    return getSettings().warningLanguage;
  }

  function getWarningCopy() {
    return warningMessages[getWarningLanguage()] || warningMessages.en;
  }

  function languageSelector() {
    const selected = getWarningLanguage();
    return '<label class="warning-language-control"><span>Warning language</span><select data-warning-language aria-label="Warning language">' + languageOptionsMarkup(selected) + "</select></label>";
  }

  function languageOptionsMarkup(selected) {
    return warningLanguages.map(function (language) {
      return '<option value="' + language.code + '"' + (language.code === selected ? " selected" : "") + ">" + language.label + "</option>";
    }).join("");
  }

  function setPage(page, options) {
    const nextPage = pageLabels[page] ? page : "dashboard";
    currentPage = nextPage;
    if (options && options.replace) {
      history.replaceState({ page: nextPage }, "", "#" + nextPage);
    } else {
      history.pushState({ page: nextPage }, "", "#" + nextPage);
    }
    renderPage(nextPage);
    closeMobileNav();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function navigateFromHash() {
    const hashPage = window.location.hash.slice(1);
    currentPage = pageLabels[hashPage] ? hashPage : "dashboard";
    renderPage(currentPage);
  }

  function updateNavigation(page) {
    document.querySelectorAll(".nav-link[data-page]").forEach(function (link) {
      link.classList.toggle("active", link.dataset.page === page);
    });
    const breadcrumb = document.getElementById("breadcrumb-current");
    if (breadcrumb) breadcrumb.textContent = pageLabels[page] || pageLabels.dashboard;

    const events = getEvents();
    const alertCount = document.getElementById("alert-count");
    if (alertCount) alertCount.textContent = String(events.filter(isFlagged).length);

    const active = getSettings().protectionActive;
    const status = document.getElementById("sidebar-status");
    const indicator = document.getElementById("protection-indicator");
    if (status) status.textContent = active ? "Protection active" : "Protection paused";
    if (indicator) indicator.classList.toggle("offline", !active);
  }

  function showToast(message, type) {
    if (!toastRegion) return;
    clearTimeout(toastTimer);
    toastRegion.innerHTML = '<div class="toast ' + (type === "error" ? "error" : "") + '">' + icon(type === "error" ? "alert" : "check") + "<span>" + escapeHtml(message) + "</span></div>";
    toastTimer = setTimeout(function () { toastRegion.innerHTML = ""; }, 3400);
  }

  function heading(eyebrow, title, description, actions) {
    return '<div class="page-heading"><div><div class="eyebrow">' + eyebrow + "</div><h1>" + title + "</h1><p>" + description + "</p></div>" + (actions || "") + "</div>";
  }

  function isFlagged(item) {
    return item.risk === "dangerous" || item.risk === "suspicious";
  }

  function getCurrentEvent() {
    const events = getEvents();
    return events.find(function (item) { return item.id === currentEventId; }) ||
      events.find(isFlagged) ||
      null;
  }

  function getRisk(url) {
    let parsed;
    try {
      parsed = new URL(url);
    } catch (error) {
      return { risk: "dangerous", reason: "The address could not be read as a normal website link." };
    }

    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return { risk: "dangerous", reason: "This link uses an unusual connection type instead of a standard web address." };
    }

    const host = parsed.hostname.toLowerCase();
    if (parsed.protocol === "https:" && (host === "example.com" || host === "www.example.com")) {
      return { risk: "safe", reason: "This is the reserved example.com destination used for the safe-link sample." };
    }

    const signals = [];
    if (/^(?:\d{1,3}\.){3}\d{1,3}$/.test(host)) {
      signals.push("The address uses a raw IP number instead of a recognizable website name.");
    }
    if (host.includes("xn--")) {
      signals.push("The domain uses encoded characters that can resemble familiar letters.");
    }
    if (/(account|verify|signin|sign-in|secure|password|wallet|billing|support|unlock|credential|auth)/i.test(host)) {
      signals.push("The website name uses account or sign-in language that scammers often imitate.");
    }
    if (/(?:\.invalid|\.top|\.click|\.zip|\.mov|\.gq|\.tk)$/i.test(host)) {
      signals.push("The link uses a reserved sample or less familiar website ending.");
    }
    if (/(bit\.ly|tinyurl|t\.co|shorturl|is\.gd)/i.test(host)) {
      signals.push("The shortened address hides the website you would reach.");
    }
    if (parsed.protocol !== "https:") {
      signals.push("The connection does not use HTTPS encryption.");
    }
    if (!signals.length) {
      signals.push("This website is not the known safe sample destination, so its identity cannot be confirmed.");
    }

    const dangerous = signals.some(function (signal) {
      return signal.includes("raw IP") || signal.includes("encoded characters") || signal.includes("account or sign-in");
    });
    return {
      risk: dangerous ? "dangerous" : "suspicious",
      reason: signals.join(" ")
    };
  }

  function recordEvent(url, result, status) {
    const events = getEvents();
    const eventItem = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
      url: url,
      domain: domainFromUrl(url),
      risk: result.risk,
      reason: result.reason,
      status: status,
      source: "Link protection preview",
      date: new Date().toISOString()
    };
    events.unshift(eventItem);
    saveEvents(events);
    currentEventId = eventItem.id;
    updateNavigation(currentPage);
    return eventItem;
  }

  function domainFromUrl(url) {
    try { return new URL(url).hostname; } catch (error) { return url; }
  }

  function formatTime(dateString) {
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) return "Just now";
    return new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }).format(date);
  }

  function formatRelative(dateString) {
    const time = new Date(dateString).getTime();
    if (Number.isNaN(time)) return "Just now";
    const minutes = Math.max(0, Math.floor((Date.now() - time) / 60000));
    if (minutes < 1) return "Just now";
    if (minutes < 60) return minutes + "m ago";
    if (minutes < 1440) return Math.floor(minutes / 60) + "h ago";
    return Math.floor(minutes / 1440) + "d ago";
  }

  function riskPill(risk) {
    return '<span class="status-pill ' + risk + '">' + (risk === "dangerous" ? "High risk" : risk === "suspicious" ? "Suspicious" : "Allowed") + "</span>";
  }

  function eventStatus(item) {
    if (item.status === "blocked") return '<span class="status-pill dangerous">Blocked</span>';
    if (item.status === "allowed") return '<span class="status-pill safe">Allowed</span>';
    if (item.status === "intercepted") return '<span class="status-pill suspicious">Intercepted</span>';
    return riskPill(item.risk);
  }

  function renderDashboard() {
    const events = getEvents();
    const flagged = events.filter(isFlagged);
    const blockedCount = events.filter(function (item) { return item.status === "blocked"; }).length;
    const active = getSettings().protectionActive;
    const alerts = flagged.slice(0, 3);
    const activity = events.slice(0, 5);

    return heading("AUTOMATIC PROTECTION", "Protection dashboard", "ScamShield checks sample links before they open and keeps suspicious destinations from navigating.", '<a class="button button-subtle" href="#settings" data-page="settings">' + icon("settings") + 'Protection settings</a>') +
      '<section class="overview-banner protection-banner"><div class="banner-copy"><div class="eyebrow">' + (active ? "PROTECTION IS ACTIVE" : "PROTECTION IS PAUSED") + '</div><h2>' + (active ? "A safer pause before the page opens." : "Protection is currently paused.") + '</h2><p>' + (active ? "Sample links below are checked before they open. Suspicious destinations stay on this page for review." : "Turn protection back on to stop suspicious sample links before navigation.") + '</p><a class="banner-cta" href="#settings" data-page="settings">Manage protection <span aria-hidden="true">→</span></a></div><div class="protection-orbit ' + (active ? "" : "paused") + '" aria-hidden="true">' + shieldArt() + '</div><span class="protection-live"><span class="online-dot ' + (active ? "" : "offline") + '"></span>' + (active ? "ACTIVE" : "PAUSED") + "</span></section>" +
      '<div class="section-heading"><div><h2>Protection status</h2><p>Activity recorded on this device</p></div><a class="section-link" href="#history" data-page="history">View detection history →</a></div>' +
      '<section class="metric-grid" aria-label="Protection metrics">' +
      metricCard("Automatic protection", active ? "Active" : "Inactive", active ? "Link interception enabled" : "Link interception paused", "shield", active ? "success" : "warning") +
      metricCard("Threats blocked", String(blockedCount), "Links you chose to block", "lock", "warning") +
      metricCard("Suspicious links detected", String(flagged.length), "Flagged during link attempts", "alert", "cyan") +
      metricCard("Protection activity", events.length ? formatRelative(events[0].date) : "No activity", events.length ? "Most recent link attempt" : "Try a test link below", "clock", "") +
      "</section>" +
      '<div class="content-grid"><section class="panel"><div class="panel-header"><div><h2>Recent security alerts</h2><p>Suspicious link attempts stopped before navigation</p></div><a class="section-link" href="#alerts" data-page="alerts">All alerts</a></div>' +
      (alerts.length ? '<div class="activity-list">' + alerts.map(alertRow).join("") + '</div>' : emptyInline("shield", "No threats detected yet", "Suspicious test links will appear here after an interception.")) +
      '</section><section class="panel"><div class="panel-header"><div><h2>Protection activity</h2><p>Latest link attempts</p></div><a class="section-link" href="#history" data-page="history">History</a></div>' +
      (activity.length ? '<div class="activity-list">' + activity.map(activityRow).join("") + '</div>' : emptyInline("clock", "Nothing to report", "Protection activity will appear here as links are tested.")) +
      '</section></div>' +
      '<section class="test-environment"><div class="test-heading"><div><span class="eyebrow">LINK PROTECTION PREVIEW</span><h2>Try a sample link</h2><p>Click a link as if it came from a message. ScamShield checks it before a suspicious destination can open.</p></div><span class="demo-badge">' + icon("spark") + "SAMPLE LINKS" + "</span></div>" +
      '<div class="test-link-grid">' +
      testLink("safe", "https://example.com/", "Known safe example", "A reserved example destination. This one is allowed to open in a new tab.", "globe") +
      testLink("suspicious", "https://delivery-update.example.invalid/track", "Delivery status message", "A link with an unfamiliar destination and delivery wording.", "link") +
      testLink("dangerous", "https://account-verify.scamshield-test.invalid/login", "Account verification notice", "A high-risk sign-in link that should be stopped before navigation.", "alert") +
      '</div><div class="demo-note">' + icon("info") + '<span>This prototype checks only sample links on this page. It does not monitor SMS, email, or messaging apps. Device-wide link protection needs a native Android app and appropriate permissions.</span></div></section>';
  }

  function metricCard(label, value, note, iconName, color) {
    return '<article class="metric-card"><div class="metric-top"><span>' + label + '</span><span class="metric-icon ' + color + '">' + icon(iconName) + '</span></div><div class="metric-value">' + escapeHtml(value) + '</div><div class="metric-note">' + note + "</div></article>";
  }

  function alertRow(item) {
    const iconName = item.risk === "dangerous" ? "alert" : "link";
    return '<div class="activity-row"><span class="activity-icon ' + item.risk + '">' + icon(iconName) + '</span><div class="activity-main"><strong>' + escapeHtml(item.domain) + '</strong><span>' + (item.risk === "dangerous" ? "High-risk destination" : "Suspicious destination") + " · " + formatRelative(item.date) + '</span></div><button class="table-action" type="button" data-review-event="' + escapeHtml(item.id) + '">Review</button></div>';
  }

  function activityRow(item) {
    const typeLabel = item.status === "allowed" ? "Known safe sample link" : item.status === "blocked" ? "Blocked by you" : "Link intercepted";
    const iconName = item.status === "allowed" ? "check" : item.status === "blocked" ? "shield" : "alert";
    return '<div class="activity-row"><span class="activity-icon ' + (item.status === "allowed" ? "safe" : item.risk) + '">' + icon(iconName) + '</span><div class="activity-main"><strong>' + escapeHtml(item.domain) + '</strong><span>' + typeLabel + " · " + formatRelative(item.date) + '</span></div>' + riskPill(item.risk) + "</div>";
  }

  function testLink(risk, url, title, description, iconName) {
    return '<a class="test-link-card test-link-' + risk + '" href="' + escapeHtml(url) + '" target="_blank" rel="noopener noreferrer" data-protection-link><span class="test-link-icon">' + icon(iconName) + '</span><span class="test-link-copy"><strong>' + title + '</strong><span>' + description + '</span><code>' + escapeHtml(new URL(url).hostname) + '</code></span><span class="test-link-arrow" aria-hidden="true">↗</span></a>';
  }

  function emptyInline(iconName, title, description) {
    return '<div class="empty-inline"><span class="empty-icon">' + icon(iconName) + '</span><div><strong>' + title + "</strong><p>" + description + "</p></div></div>";
  }

  function shieldArt() {
    return '<svg viewBox="0 0 48 48" fill="none"><path d="M24 4 39 9v12c0 9.5-6.2 17.5-15 20.7C15.2 38.5 9 30.5 9 21V9l15-5Z" stroke="currentColor" stroke-width="1.8"/><path d="m17 23 4.5 4.5L31 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }

  function renderAlerts() {
    const flagged = getEvents().filter(isFlagged);
    return heading("REAL-TIME THREAT ALERTS", "Threat alerts", "Suspicious link attempts are recorded here as they are stopped before navigation.", flagged.length ? '<span class="count-summary">' + flagged.length + " alert" + (flagged.length === 1 ? "" : "s") + "</span>" : "") +
      '<section class="panel"><div class="panel-header"><div><h2>Recent detections</h2><p>Alerts are stored locally on this device.</p></div></div>' +
      (flagged.length ? '<div class="alert-list">' + flagged.map(function (item) {
        return '<article class="alert-card ' + item.risk + '"><span class="alert-card-icon">' + icon(item.risk === "dangerous" ? "alert" : "link") + '</span><div class="alert-card-body"><div class="alert-card-top"><strong>' + escapeHtml(item.domain) + "</strong>" + riskPill(item.risk) + '</div><p>' + escapeHtml(item.reason) + '</p><div class="alert-card-meta">' + eventStatus(item) + "<span>" + formatTime(item.date) + "</span></div></div><button class=\"button button-subtle\" type=\"button\" data-review-event=\"" + escapeHtml(item.id) + "\">Review</button></article>";
      }).join("") + "</div>" : emptyState("bell", "You're all caught up", "When a sample link has warning signs, ScamShield will stop it and add an alert here.", "dashboard", "View protection dashboard")) +
      '</section><div class="demo-note">' + icon("info") + '<span>Alerts are generated by simple local pattern checks. This prototype does not receive messages or query a live threat-intelligence database.</span></div>';
  }

  function renderIntercept() {
    const item = getCurrentEvent();
    if (!item) return emptyState("link", "No link to review", "Choose a suspicious sample link from the dashboard to see the interception experience.", "dashboard", "Back to dashboard");
    return renderLinkWarning(item, false);
  }

  function renderWarning() {
    const item = getCurrentEvent();
    if (!item) return emptyState("shield", "No active warning", "Choose the high-risk account verification sample link on the dashboard to view an interception.", "dashboard", "Back to dashboard");
    return renderLinkWarning(item, true);
  }

  function renderLinkWarning(item, dangerous) {
    const copy = getWarningCopy();
    const paused = !getSettings().protectionActive;
    const wrapper = dangerous ? "warning-page" : "intercept-page";
    const hero = dangerous ? "warning-hero" : "intercept-hero suspicious";
    const riskLabel = dangerous ? copy.dangerRisk : copy.suspiciousRisk;
    const title = dangerous ? copy.dangerTitle : copy.suspiciousTitle;
    const message = dangerous ? copy.dangerMessage : copy.suspiciousMessage;
    const reason = dangerous ? copy.dangerReason : copy.suspiciousReason;
    const iconMarkup = dangerous
      ? '<div class="warning-shield">' + shieldArt() + "</div>"
      : '<div class="intercept-mark">' + icon("link") + "</div>";

    return '<div class="' + wrapper + '"><div class="warning-toolbar">' + languageSelector() + '</div><section class="' + hero + '">' + iconMarkup +
      (dangerous ? '<div class="eyebrow">' + copy.dangerEyebrow + "</div>" : '<span class="status-pill suspicious">' + copy.suspiciousRisk + "</span>") +
      "<h1>" + title + "</h1><p>" + message + "</p>" +
      '<div class="warning-target"><span>' + copy.addressLabel + '</span><code>' + escapeHtml(item.url) + "</code></div></section>" +
      (paused ? '<div class="paused-notice">' + icon("info") + "<span>" + copy.paused + "</span></div>" : "") +
      '<div class="warning-details"><section class="panel"><h2>' + copy.why + "</h2><p>" + reason + '</p><p class="plain-english">' + copy.simple + '</p></section><section class="panel"><h2>' + copy.next + '</h2><ul class="recommendation-list"><li>' + icon("check") + "<span>" + copy.tipOne + "</span></li><li>" + icon("check") + "<span>" + copy.tipTwo + "</span></li><li>" + icon("check") + "<span>" + copy.tipThree + "</span></li></ul></section></div>" +
      '<div class="warning-actions"><button class="button button-subtle" type="button" data-action="go-back">' + icon("arrow") + copy.goBack + '</button><button class="button button-danger" type="button" data-action="block-link">' + icon("shield") + copy.block + "</button></div></div>";
  }

  function renderHistory() {
    const events = getEvents();
    const actions = events.length ? '<button class="button button-subtle" type="button" data-action="clear-history">' + icon("trash") + "Clear history</button>" : "";
    return heading("LOCAL ACTIVITY", "Scam detection history", "A timeline of link checks and interception events saved on this device.", actions) +
      '<section class="panel">' + (events.length ? '<div class="table-wrap"><table class="data-table"><thead><tr><th>Website</th><th>Risk</th><th>Action</th><th>Time</th><th></th></tr></thead><tbody>' + events.map(function (item) {
        return "<tr><td><span class=\"table-target\" title=\"" + escapeHtml(item.url) + "\">" + escapeHtml(item.domain) + '</span><span class="table-sub">' + escapeHtml(item.source) + '</span></td><td>' + riskPill(item.risk) + "</td><td>" + eventStatus(item) + "</td><td>" + formatTime(item.date) + '</td><td><button class="table-action" type="button" data-review-event="' + escapeHtml(item.id) + '">Details</button></td></tr>';
      }).join("") + "</tbody></table></div>" : emptyState("clock", "Your history is clear", "Checks from the link protection preview will appear here.", "dashboard", "View dashboard")) + "</section>";
  }

  function renderBlocked() {
    const blocked = getEvents().filter(function (item) { return item.status === "blocked"; });
    return heading("YOUR BLOCK LIST", "Blocked links", "Destinations you chose to keep out of your way.", blocked.length ? '<span class="count-summary">' + blocked.length + " blocked</span>" : "") +
      '<section class="panel"><div class="panel-header"><div><h2>Blocked destinations</h2><p>Only links explicitly blocked by you are listed.</p></div></div>' +
      (blocked.length ? '<div class="blocked-list">' + blocked.map(function (item) {
        return '<article class="blocked-row"><span class="blocked-icon">' + icon("shield") + '</span><div class="blocked-copy"><strong>' + escapeHtml(item.domain) + '</strong><span>' + escapeHtml(item.url) + '</span><small>Blocked ' + formatTime(item.date) + '</small></div><button class="button button-subtle" type="button" data-unblock="' + escapeHtml(item.id) + '">Remove block</button></article>';
      }).join("") + "</div>" : emptyState("shield", "No blocked links", "When you block an intercepted link, it will be listed here.", "dashboard", "View dashboard")) + "</section>";
  }

  function renderSettings() {
    const settings = getSettings();
    return heading("PROTECTION PREFERENCES", "Security settings", "Control link protection and the activity saved on this device.") +
      '<div class="settings-layout"><div><section class="settings-section"><h2>Appearance</h2><p>Choose the ScamShield theme that feels right for you.</p>' +
      themePreferenceRow(settings.theme) +
      '</section><section class="settings-section"><h2>Automatic protection</h2><p>These controls affect link checks in the protection preview.</p>' +
      settingRow("protectionActive", "Automatic protection", "Stop suspicious sample links before navigation.", settings.protectionActive) +
      settingRow("alertNotifications", "Threat alert notifications", "Show a confirmation when a link is intercepted or blocked.", settings.alertNotifications) +
      settingRow("compactSidebar", "Compact sidebar", "Use a narrower navigation rail on larger screens.", settings.compactSidebar) +
      languagePreferenceRow(settings.warningLanguage) +
      '</section><section class="settings-section"><h2>Local activity</h2><p>Detection history and blocked links are stored on this device.</p><div class="setting-row"><div class="setting-copy"><strong>Clear detection history</strong><span>Remove saved alerts and blocked-link records from this device.</span></div><button class="button button-subtle" type="button" data-action="clear-history">Clear history</button></div></section></div>' +
      '<aside class="settings-section settings-callout"><span class="metric-icon cyan">' + icon("info") + '</span><h2>Prototype limits</h2><p>This prototype checks only the sample links on the dashboard. It cannot monitor your SMS, email, or messaging apps. Device-wide link protection needs a native Android app and appropriate permissions.</p><p>Checks use simple local rules, not live threat data. A result cannot guarantee that a website is safe.</p></aside></div>';
  }

  function renderProfile() {
    const settings = getSettings();
    const language = warningLanguages.find(function (item) { return item.code === settings.warningLanguage; }) || warningLanguages[0];
    return heading("ACCOUNT", "Your profile", "A simple overview of this local ScamShield profile.") +
      '<section class="profile-card"><div class="profile-avatar">SS</div><div><span class="eyebrow">LOCAL PROFILE</span><h2>ScamShield</h2><p>No account or email is connected. Your preferences stay on this device.</p></div><span class="status-pill ' + (settings.protectionActive ? "safe" : "suspicious") + '">' + (settings.protectionActive ? "Protection active" : "Protection paused") + "</span></section>" +
      '<section class="profile-meta" aria-label="Profile details">' +
      '<article class="profile-field"><span>Profile type</span><strong>Local prototype</strong></article>' +
      '<article class="profile-field"><span>Activity storage</span><strong>This device only</strong></article>' +
      '<article class="profile-field"><span>Warning language</span><strong>' + escapeHtml(language.label) + "</strong></article>" +
      '<article class="profile-field"><span>Protection</span><strong>' + (settings.protectionActive ? "Active" : "Paused") + "</strong></article>" +
      '</section><section class="settings-section profile-settings"><h2>Protection preferences</h2><p>Change your alert, language, and protection options from Settings.</p><a class="button button-primary" href="#settings" data-page="settings">' + icon("settings") + "Open settings</a></section>";
  }

  function settingRow(key, title, description, checked) {
    return '<div class="setting-row"><div class="setting-copy"><strong>' + title + "</strong><span>" + description + '</span></div><button type="button" class="toggle" role="switch" aria-checked="' + Boolean(checked) + '" aria-label="' + title + '" data-setting="' + key + '"></button></div>';
  }

  function languagePreferenceRow(selected) {
    return '<div class="setting-row"><div class="setting-copy"><strong>Warning language</strong><span>Choose from five simple-language options.</span></div><select class="language-select" data-warning-language aria-label="Warning language">' + languageOptionsMarkup(selected) + "</select></div>";
  }

  function themePreferenceRow(selected) {
    return '<div class="setting-row theme-setting-row"><div class="setting-copy"><strong>Color theme</strong><span>Choose Pearl White or Midnight Indigo.</span></div><select class="language-select theme-select" data-theme-select aria-label="Color theme"><option value="light"' + (selected === "light" ? " selected" : "") + '>Light · Pearl White</option><option value="dark"' + (selected === "dark" ? " selected" : "") + '>Dark · Midnight Indigo</option></select></div>';
  }

  function emptyState(iconName, title, description, page, label) {
    return '<div class="empty-state"><span class="empty-icon">' + icon(iconName) + "</span><h2>" + title + "</h2><p>" + description + '</p><a class="button button-primary" href="#' + page + '" data-page="' + page + '">' + icon("arrow") + label + "</a></div>";
  }

  function renderPage(page) {
    document.body.classList.toggle("warning-mode", page === "warning" || page === "interception");
    document.documentElement.dataset.theme = getSettings().theme;
    updateNavigation(page);
    const language = warningLanguages.find(function (item) { return item.code === getWarningLanguage(); });
    document.documentElement.lang = (page === "warning" || page === "interception") && language ? language.htmlLang : "en";
    const renderers = {
      dashboard: renderDashboard,
      alerts: renderAlerts,
      interception: renderIntercept,
      warning: renderWarning,
      history: renderHistory,
      blocked: renderBlocked,
      settings: renderSettings,
      profile: renderProfile
    };
    pageContent.innerHTML = (renderers[page] || renderDashboard)();
    pageContent.focus({ preventScroll: true });
    hydrateIcons(pageContent);
    if (page === "settings") applySidebarPreference();
    if (page === "dashboard") applySidebarPreference();
  }

  function applySidebarPreference() {
    const compact = getSettings().compactSidebar && window.innerWidth > 800;
    document.body.classList.toggle("collapsed", Boolean(compact));
  }

  function handleProtectedClick(event) {
    const anchor = event.target.closest("a[data-protection-link]");
    if (!anchor) return;

    const result = getRisk(anchor.href);
    if (result.risk === "safe") {
      recordEvent(anchor.href, result, "allowed");
      showToast("Known safe sample link allowed to open.");
      return;
    }

    event.preventDefault();
    const intercepted = recordEvent(anchor.href, result, "intercepted");
    previousPage = currentPage;
    const destinationPage = result.risk === "dangerous" ? "warning" : "interception";
    window.setTimeout(function () {
      currentEventId = intercepted.id;
      setPage(destinationPage);
      if (getSettings().alertNotifications) showToast("Suspicious link stopped before navigation.");
    }, 0);
  }

  function blockCurrentLink() {
    const events = getEvents();
    const item = events.find(function (entry) { return entry.id === currentEventId; });
    if (!item) {
      setPage("blocked");
      return;
    }
    item.status = "blocked";
    item.blockedAt = new Date().toISOString();
    saveEvents(events);
    updateNavigation(currentPage);
    setPage("blocked");
    if (getSettings().alertNotifications) showToast("Link blocked. It was not opened.");
  }

  function unblockLink(id) {
    const events = getEvents();
    const item = events.find(function (entry) { return entry.id === id; });
    if (!item) return;
    item.status = "intercepted";
    delete item.blockedAt;
    saveEvents(events);
    renderPage("blocked");
    showToast("Link removed from your block list.");
  }

  function openModal(title, message, confirmLabel, onConfirm, danger) {
    modalContent.innerHTML = "<h2 id=\"modal-title\">" + title + "</h2><p>" + message + '</p><div class="modal-actions"><button class="button button-subtle" type="button" data-modal-close>Cancel</button><button class="button ' + (danger ? "button-danger" : "button-primary") + '" type="button" id="modal-confirm">' + confirmLabel + "</button></div>";
    modalBackdrop.hidden = false;
    const confirmButton = document.getElementById("modal-confirm");
    confirmButton.focus();
    confirmButton.addEventListener("click", function () {
      modalBackdrop.hidden = true;
      onConfirm();
    }, { once: true });
  }

  function clearHistory() {
    openModal("Clear detection history?", "This removes saved alerts and blocked-link records from this device. You cannot undo this action.", "Clear history", function () {
      try {
        localStorage.removeItem(eventsKey);
        currentEventId = null;
        renderPage(currentPage);
        showToast("Detection history cleared.");
      } catch (error) {
        showToast("Could not clear local history.", "error");
      }
    }, true);
  }

  function closeModal() {
    modalBackdrop.hidden = true;
  }

  function closeMobileNav() {
    document.body.classList.remove("mobile-nav-open");
  }

  function handleClick(event) {
    const pageLink = event.target.closest("[data-page]");
    if (pageLink) {
      event.preventDefault();
      setPage(pageLink.dataset.page);
      return;
    }

    const reviewButton = event.target.closest("[data-review-event]");
    if (reviewButton) {
      const item = getEvents().find(function (entry) { return entry.id === reviewButton.dataset.reviewEvent; });
      if (item) {
        currentEventId = item.id;
        previousPage = currentPage;
        setPage(item.risk === "dangerous" ? "warning" : "interception");
      }
      return;
    }

    const unblockButton = event.target.closest("[data-unblock]");
    if (unblockButton) {
      unblockLink(unblockButton.dataset.unblock);
      return;
    }

    const actionElement = event.target.closest("[data-action]");
    if (!actionElement) return;
    const action = actionElement.dataset.action;
    if (action === "go-back") setPage(previousPage || "dashboard");
    if (action === "block-link") blockCurrentLink();
    if (action === "clear-history") clearHistory();
  }

  document.addEventListener("click", handleProtectedClick, true);
  document.addEventListener("click", handleClick);
  document.addEventListener("click", function (event) {
    if (event.target.closest("[data-modal-close]")) closeModal();
  });
  document.addEventListener("click", function (event) {
    if (!event.target.matches("[data-setting]")) return;
    const button = event.target;
    const nextValue = button.getAttribute("aria-checked") !== "true";
    const settings = getSettings();
    settings[button.dataset.setting] = nextValue;
    button.setAttribute("aria-checked", String(nextValue));
    if (writeStorage(settingsKey, settings)) {
      renderPage(currentPage);
      showToast("Protection preference updated.");
    }
  });
  document.addEventListener("change", function (event) {
    if (event.target.matches("[data-theme-select]")) {
      const theme = event.target.value;
      if (theme !== "light" && theme !== "dark") return;
      const settings = getSettings();
      settings.theme = theme;
      if (writeStorage(settingsKey, settings)) {
        document.documentElement.dataset.theme = theme;
        showToast(theme === "light" ? "Pearl White theme enabled." : "Midnight Indigo theme enabled.");
      } else {
        event.target.value = getSettings().theme;
      }
      return;
    }
    if (!event.target.matches("[data-warning-language]")) return;
    const language = event.target.value;
    if (!warningLanguages.some(function (item) { return item.code === language; })) return;
    const settings = getSettings();
    settings.warningLanguage = language;
    if (writeStorage(settingsKey, settings)) {
      renderPage(currentPage);
      const updatedSelector = pageContent.querySelector("[data-warning-language]");
      if (updatedSelector) updatedSelector.focus();
    }
  });

  const collapseButton = document.getElementById("collapse-sidebar");
  if (collapseButton) collapseButton.addEventListener("click", function () {
    const settings = getSettings();
    settings.compactSidebar = !document.body.classList.contains("collapsed");
    writeStorage(settingsKey, settings);
    applySidebarPreference();
  });
  const mobileMenu = document.getElementById("mobile-menu");
  if (mobileMenu) mobileMenu.addEventListener("click", function () {
    document.body.classList.toggle("mobile-nav-open");
  });
  const mobileScrim = document.getElementById("mobile-scrim");
  if (mobileScrim) mobileScrim.addEventListener("click", closeMobileNav);
  const notificationButton = document.getElementById("notifications-button");
  if (notificationButton) notificationButton.addEventListener("click", function () { setPage("alerts"); });

  const globalSearch = document.getElementById("global-search");
  if (globalSearch) globalSearch.addEventListener("keydown", function (event) {
    if (event.key === "Escape") event.target.blur();
    if (event.key !== "Enter") return;
    const query = event.target.value.trim().toLowerCase();
    const page = query.includes("block") ? "blocked" :
      query.includes("history") ? "history" :
      query.includes("alert") || query.includes("threat") ? "alerts" :
      query.includes("safety") || query.includes("safe") ? "dashboard" :
      query.includes("profile") || query.includes("account") ? "profile" :
      query.includes("setting") || query.includes("protection") ? "settings" : "dashboard";
    setPage(page);
    event.target.value = "";
  });

  document.addEventListener("keydown", function (event) {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (globalSearch) globalSearch.focus();
    }
    if (event.key === "Escape") {
      closeModal();
      closeMobileNav();
    }
  });

  modalBackdrop.addEventListener("click", function (event) {
    if (event.target === modalBackdrop) closeModal();
  });
  window.addEventListener("popstate", navigateFromHash);
  window.addEventListener("resize", function () {
    if (window.innerWidth > 800) closeMobileNav();
    applySidebarPreference();
  });

  hydrateIcons(document);
  navigateFromHash();
})();
