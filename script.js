const VIVAH = new Date("2026-12-13T17:55:00+05:30");
const LANG_KEY = "ps-lang";
const API_BASE = (() => {
  const host = location.hostname;
  if (host === "127.0.0.1" || host === "localhost") {
    return "https://wedding-invitation.toraskar-pranay.workers.dev";
  }
  return "";
})();
const WISH_API = `${API_BASE}/api/wishes`;
const PHOTO_API = `${API_BASE}/api/photos`;

const copy = {
  en: {
    groomName: "Pranay",
    brideName: "Supriya",
    coupleAnd: "&",
    weds: "weds",
    navHome: "Home",
    navInvite: "Invitation",
    navEvents: "Events",
    navCount: "Countdown",
    navMemories: "Memories",
    navBless: "Blessings",
    ganesha: "✦   With the blessings of Lord Ganesha   ✦",
    ganeshaPlain: "With the blessings of Lord Ganesha",
    together: "Together with their families",
    openLetter: "Open the letter",
    seeEvents: "See the celebrations",
    scroll: "Scroll",
    scratchHint: "Scratch to reveal date & muhurat",
    scratchScript: "Shubh Muhurat",
    scratchTitle: "Reveal the wedding moment",
    scratchLede: "Scratch the foil below to uncover the wedding date and muhurat",
    dateHidden: "Scratch below for the date",
    muhuratLabel: "Wedding muhurat",
    muhuratTime: "5:55 PM",
    closeDateHidden: "Mumbai",
    letterHint: "Tap the seal to open",
    inviteScript: "Shubh Vivah",
    inviteTitle: "You Are Invited",
    inviteLede: "With joy in our hearts, we request the honour of your presence",
    cardKicker: "request the pleasure of your company<br>at the wedding celebrations of",
    sonOf: "Son of",
    daughterOf: "Daughter of",
    groomParents: "Mrs. Jagruti & Mr. Jaiwant Vasudeo Toraskar",
    brideParents: "Mrs. Sujata & Mr. Suresh Dhondhu Phanse",
    cardWhere: "Country Club Holidays · Andheri West",
    cardNote: "We humbly request you and your family to join us and bless the couple.",
    joinScript: "Join us",
    eventsTitle: "Event details",
    eventsLede: "A little turmeric, a lifetime of togetherness, and an evening filled with blessings.",
    preWedding: "Pre-wedding",
    haldiTitle: "Haldi Ceremony",
    haldiGroomSub: "Groom's side",
    haldiBrideSub: "Bride's side",
    haldiSub: "The pre-wedding celebration",
    haldiDate: "Friday, 11 December 2026",
    haldiTime: "7:00 PM – 10:00 PM",
    haldiVenue: "Sachinam Heights<br>Javji Dadaji Road, Grant Road (W)<br>Opp. Bhatia Hospital<br>Mumbai 400007",
    haldiBrideVenue: "A-wing, Saraswati Baug 2<br>Old Viva College Rd<br>Virar West<br>Maharashtra 401303",
    haldiQuote: "“A golden beginning to our forever.”",
    addCal: "Add to calendar",
    mumbai: "Mumbai",
    weddingTitle: "Wedding Ceremony",
    weddingSub: "The wedding muhurat",
    weddingDate: "Sunday, 13 December 2026",
    venueFull: "Country Club Holidays Pvt. Ltd.<br>Veera Desai Road<br>Opposite Kiya Park Building<br>Prathamesh Complex, Andheri West 400053",
    weddingQuote: "“Seven steps, seven promises, one beautiful journey.”",
    directions: "Get directions",
    dinnerTitle: "Welcome Dinner",
    dinnerSub: "Dinner and welcome",
    dinnerTime: "7:00 PM – 10:00 PM",
    venueShort: "Country Club Holidays Pvt. Ltd., Andheri West 400053",
    dinnerQuote: "“Your presence will make our celebration complete.”",
    countScript: "Counting down",
    countTitle: "Until we say forever",
    countLede: "To the wedding day.",
    countLabel: "Countdown to the wedding",
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
    blessScript: "Blessings",
    blessTitle: "Best wishes",
    blessLede: "Leave a warm wish for Pranay and Supriya · drag the notes around",
    yourName: "Your name",
    yourBlessing: "Your blessing",
    namePh: "Your name",
    wishPh: "Write your blessing…",
    sendWish: "Send blessing",
    wishNote: "Blessings are shared with everyone on the live invitation.",
    wishSending: "Sending your blessing…",
    wishError: "Could not save right now. Please try again.",
    emptyWish: "Be the first to bless Pranay & Supriya.",
    thanksBless: "Thanks {name} for your blessings",
    thankYou: "Thank you {name}",
    closeBless: "Shubhamangal Savadhan",
    closeLead: "Your presence and blessings are the most precious gifts.",
    withLove: "With love from",
    families: "The Toraskar Family · The Phanse Family",
    closeDate: "13 December 2026 · Mumbai",
    footer: "Made with love for Pranay & Supriya · 2026",
    backTop: "Back to top",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    musicPlay: "Play music",
    musicMute: "Mute music",
    memoriesScript: "Memories",
    memoriesTitle: "Guest photo album",
    memoriesLede: "Share the moments you capture, and browse the album together.",
    emptyPhotos: "Be the first to share a wedding photo.",
    tapAlbum: "Tap to view the full album",
    openAlbum: "Open full album",
    albumTitle: "Wedding album",
    closeAlbum: "Close",
    photoName: "Your name",
    photoPick: "Choose photos",
    uploadPhoto: "Upload photos",
    photoSending: "Uploading your photos…",
    photoSendingOne: "Uploading photo {current} of {total}…",
    photoError: "Could not upload right now. Please try again.",
    photoReady: "Photo added to the album. Thank you!",
    photoPending: "Thanks! Your photos will appear in the gallery once the admin approves them.",
    photoNeedFile: "Please choose at least one photo to upload.",
    photoTooBig: "Please choose smaller photos (each under about 8 MB).",
    photoTooMany: "Please upload up to 10 photos at a time.",
    photoPartialError: "Some photos could not be uploaded. Please try those again.",
    adminPassLabel: "Admin password",
    adminUnlock: "Unlock admin",
    adminReady: "Admin mode on — open the album to approve or delete photos",
    adminBadPass: "Wrong admin password.",
    adminNotConfigured: "Admin password is not set on the server. Redeploy the Worker.",
    adminChecking: "Checking password…",
    adminUnlockError: "Could not unlock admin right now. Please redeploy and try again.",
    deletePhoto: "Delete",
    deleteMine: "Delete my photo",
    deleteConfirm: "Delete this photo permanently?",
    deleteError: "Could not delete this photo.",
    approvePhoto: "Approve",
    approveError: "Could not approve this photo.",
    pendingBadge: "Pending",
    photoReadyOwn: "Thanks! Your photos will appear in the gallery once the admin approves them."
  },
  mr: {
    groomName: "प्रणय",
    brideName: "सुप्रिया",
    coupleAnd: "आणि",
    weds: "विवाह",
    navHome: "मुख्य",
    navInvite: "निमंत्रण",
    navEvents: "कार्यक्रम",
    navCount: "वेळ",
    navMemories: "आठवणी",
    navBless: "आशीर्वाद",
    ganesha: "✦   ॥ श्री गणेशाय नमः ॥   ✦",
    ganeshaPlain: "॥ श्री गणेशाय नमः ॥",
    together: "कुटुंबियांसमवेत",
    openLetter: "पत्र उघडा",
    seeEvents: "सोहळे पहा",
    scroll: "खाली पहा",
    scratchHint: "तारीख व मुहूर्त उघडण्यासाठी खरडवा",
    scratchScript: "शुभ मुहूर्त",
    scratchTitle: "विवाहाचा क्षण उघडा",
    scratchLede: "खालील सोन्याच्या थराला खरडून विवाह तारीख आणि मुहूर्त पहा",
    dateHidden: "खाली खरडून तारीख पहा",
    muhuratLabel: "विवाह मुहूर्त",
    muhuratTime: "सायं. ५:५५",
    closeDateHidden: "मुंबई",
    letterHint: "सीलवर टॅप करा",
    inviteScript: "शुभविवाह",
    inviteTitle: "आपण आमंत्रित आहात",
    inviteLede: "मनापासून आनंदाने, आम्ही आपल्या उपस्थितीची विनंती करतो",
    cardKicker: "विवाह सोहळ्यात<br>सहकुटुंब उपस्थित राहण्याची विनंती",
    sonOf: "सुपुत्र",
    daughterOf: "सुकन्या",
    groomParents: "सौ. जागृती आणि श्री. जयवंत वासुदेओ तोरस्कर",
    brideParents: "सौ. सुजाता आणि श्री. सुरेश धोंडू फणसे",
    cardWhere: "कंट्री क्लब हॉलिडेझ · अंधेरी पश्चिम",
    cardNote: "आपण सहकुटुंब, सहपरिवार उपस्थित राहून वधू-वरांस शुभाशीर्वाद द्यावेत, ही नम्र विनंती.",
    joinScript: "आमंत्रण",
    eventsTitle: "कार्यक्रम तपशील",
    eventsLede: "थोडी हळद, आयुष्यभर साथ, आणि आशीर्वादांनी नटलेली संध्याकाळ.",
    preWedding: "विवाहपूर्व",
    haldiTitle: "हळदी समारंभ",
    haldiGroomSub: "वरपक्ष",
    haldiBrideSub: "वधूपक्ष",
    haldiSub: "विवाहपूर्व सोहळा",
    haldiDate: "शुक्रवार, ११ डिसेंबर २०२६",
    haldiTime: "सायं. ७:०० ते १०:००",
    haldiVenue: "सचिनाम हाइट्स<br>जवजी दादाजी रोड, ग्रँट रोड (पश्चिम)<br>भाटिया हॉस्पिटल समोर<br>मुंबई ४००००७",
    haldiBrideVenue: "ए-विंग, सरस्वती बाग २<br>ओल्ड विवा कॉलेज रोड<br>विरार पश्चिम<br>महाराष्ट्र ४०१३०३",
    haldiQuote: "“आमच्या कायमच्या प्रवासाला सुवर्ण सुरुवात.”",
    addCal: "कॅलेंडरमध्ये जोडा",
    mumbai: "मुंबई",
    weddingTitle: "शुभविवाह",
    weddingSub: "विवाह मुहूर्त",
    weddingDate: "रविवार, १३ डिसेंबर २०२६",
    venueFull: "कंट्री क्लब हॉलिडेझ प्रा. लि.<br>वीरा देसाई रोड<br>किया पार्क बिल्डिंगच्या समोर<br>प्रथमेश कॉम्प्लेक्स, अंधेरी पश्चिम ४०००५३",
    weddingQuote: "“सात फेरे, सात वचने, एक सुंदर प्रवास.”",
    directions: "मार्ग पहा",
    dinnerTitle: "स्नेहभोजन",
    dinnerSub: "स्वागत समारंभ",
    dinnerTime: "सायं. ७:०० ते १०:००",
    venueShort: "कंट्री क्लब हॉलिडेझ प्रा. लि., अंधेरी पश्चिम ४०००५३",
    dinnerQuote: "“तुमच्या उपस्थितीने आमचा सोहळा परिपूर्ण होईल.”",
    countScript: "प्रतीक्षा",
    countTitle: "कायमचे एकत्र होईपर्यंत",
    countLede: "शुभविवाहाच्या दिवसापर्यंत.",
    countLabel: "विवाहापर्यंतची उलटी गिनती",
    days: "दिवस",
    hours: "तास",
    minutes: "मिनिटे",
    seconds: "सेकंद",
    blessScript: "आशीर्वाद",
    blessTitle: "शुभेच्छा",
    blessLede: "प्रणय आणि सुप्रिया यांच्यासाठी मनःपूर्वक शुभेच्छा लिहा · नोट्स ओढून पहा",
    yourName: "तुमचे नाव",
    yourBlessing: "तुमचा आशीर्वाद",
    namePh: "तुमचे नाव",
    wishPh: "आशीर्वाद लिहा…",
    sendWish: "आशीर्वाद पाठवा",
    wishNote: "आशीर्वाद सर्व पाहुण्यांना दिसतात.",
    wishSending: "आशीर्वाद पाठवत आहोत…",
    wishError: "सध्या जतन करता आले नाही. पुन्हा प्रयत्न करा.",
    emptyWish: "प्रणय आणि सुप्रिया यांना आशीर्वाद देणारे पहिले व्हा.",
    thanksBless: "आभार {name}, तुमच्या आशीर्वादाबद्दल",
    thankYou: "धन्यवाद {name}",
    closeBless: "॥ शुभमंगल सावधान ॥",
    closeLead: "तुमची उपस्थिती आणि आशीर्वाद हीच सर्वात मौल्यवान भेट आहे.",
    withLove: "प्रेमपूर्वक",
    families: "तोरस्कर परिवार · फणसे परिवार",
    closeDate: "१३ डिसेंबर २०२६ · मुंबई",
    footer: "प्रणय आणि सुप्रिया यांच्यासाठी प्रेमाने · २०२६",
    backTop: "वर जा",
    menuOpen: "मेनू उघडा",
    menuClose: "मेनू बंद करा",
    musicPlay: "संगीत सुरू करा",
    musicMute: "संगीत बंद करा",
    memoriesScript: "आठवणी",
    memoriesTitle: "पाहुण्यांचे छायाचित्र अल्बम",
    memoriesLede: "तुम्ही काढलेले क्षण शेअर करा आणि अल्बम एकत्र पाहा.",
    emptyPhotos: "लग्नाचे पहिले छायाचित्र शेअर करणारे व्हा.",
    tapAlbum: "संपूर्ण अल्बम पाहण्यासाठी टॅप करा",
    openAlbum: "संपूर्ण अल्बम उघडा",
    albumTitle: "विवाह अल्बम",
    closeAlbum: "बंद करा",
    photoName: "तुमचे नाव",
    photoPick: "छायाचित्रे निवडा",
    uploadPhoto: "छायाचित्रे अपलोड करा",
    photoSending: "तुमची छायाचित्रे अपलोड होत आहेत…",
    photoSendingOne: "छायाचित्र {current} / {total} अपलोड होत आहे…",
    photoError: "सध्या अपलोड करता आले नाही. पुन्हा प्रयत्न करा.",
    photoReady: "छायाचित्र अल्बममध्ये जोडले. धन्यवाद!",
    photoPending: "धन्यवाद! अॅडमिन मंजुरीनंतर तुमची छायाचित्रे गॅलरीत दिसतील.",
    photoNeedFile: "कृपया अपलोड करण्यासाठी किमान एक छायाचित्र निवडा.",
    photoTooBig: "कृपया लहान छायाचित्रे निवडा (प्रत्येक सुमारे ८ MB पेक्षा कमी).",
    photoTooMany: "एकदात जास्तीत जास्त १० छायाचित्रे अपलोड करा.",
    photoPartialError: "काही छायाचित्रे अपलोड झाली नाहीत. ती पुन्हा अपलोड करा.",
    adminPassLabel: "अॅडमिन पासवर्ड",
    adminUnlock: "अॅडमिन अनलॉक करा",
    adminReady: "अॅडमिन मोड सुरू — अल्बममध्ये मंजूर करा किंवा हटवा",
    adminBadPass: "अॅडमिन पासवर्ड चुकीचा आहे.",
    adminNotConfigured: "सर्व्हरवर अॅडमिन पासवर्ड सेट नाही. Worker पुन्हा deploy करा.",
    adminChecking: "पासवर्ड तपासत आहोत…",
    adminUnlockError: "अॅडमिन अनलॉक करता आले नाही. पुन्हा deploy करून प्रयत्न करा.",
    deletePhoto: "हटवा",
    deleteMine: "माझे छायाचित्र हटवा",
    deleteConfirm: "हे छायाचित्र कायमचे हटवायचे?",
    deleteError: "हे छायाचित्र हटवता आले नाही.",
    approvePhoto: "मंजूर करा",
    approveError: "हे छायाचित्र मंजूर करता आले नाही.",
    pendingBadge: "प्रलंबित",
    photoReadyOwn: "धन्यवाद! अॅडमिन मंजुरीनंतर तुमची छायाचित्रे गॅलरीत दिसतील."
  }
};

const guestSide = (() => {
  const side = new URLSearchParams(location.search).get("side");
  return side && side.toLowerCase() === "bride" ? "bride" : "groom";
})();
document.body.dataset.side = guestSide;

let lang = "en";
function t(key) {
  return (copy[lang] && copy[lang][key]) || copy.en[key] || "";
}

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

function parts(target) {
  let diff = target.getTime() - Date.now();
  if (diff < 0) diff = 0;
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor(diff / 3600000) % 24,
    minutes: Math.floor(diff / 60000) % 60,
    seconds: Math.floor(diff / 1000) % 60
  };
}

function paintClock(prefix, target) {
  const values = parts(target);
  $("#" + prefix + "-days").textContent = String(values.days);
  $("#" + prefix + "-hours").textContent = String(values.hours).padStart(2, "0");
  $("#" + prefix + "-minutes").textContent = String(values.minutes).padStart(2, "0");
  $("#" + prefix + "-seconds").textContent = String(values.seconds).padStart(2, "0");
}

function tick() {
  paintClock("vivah", VIVAH);
}
tick();
setInterval(tick, 1000);

function applyLang(next) {
  lang = copy[next] ? next : "en";
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const value = t(el.dataset.i18n);
    if (value.includes("<br>")) el.innerHTML = value;
    else el.textContent = value;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => {
    const key = el.dataset.i18nAria;
    if (key === "menuOpen") {
      const open = navLinks.classList.contains("open");
      el.setAttribute("aria-label", t(open ? "menuClose" : "menuOpen"));
      return;
    }
    if (key === "musicPlay") {
      const playing = el.getAttribute("aria-pressed") === "true";
      el.setAttribute("aria-label", t(playing ? "musicMute" : "musicPlay"));
      return;
    }
    el.setAttribute("aria-label", t(key));
  });
  document.querySelectorAll(".lang button").forEach(btn => {
    const on = btn.dataset.lang === lang;
    btn.classList.toggle("is-active", on);
    btn.setAttribute("aria-pressed", on ? "true" : "false");
  });
  localStorage.setItem(LANG_KEY, lang);
  scratchStarted = false;
  if (typeof paintFoil === "function") paintFoil();
  if (typeof renderThanks === "function") renderThanks();
  if (typeof setWishNote === "function" && wishStatus && !wishBtn?.dataset?.busy) {
    setWishNote("wishNote");
  }
}

document.querySelectorAll(".lang button").forEach(btn => {
  btn.addEventListener("click", () => applyLang(btn.dataset.lang));
});

const navToggle = $(".nav-toggle");
const navLinks = $("#nav-links");
navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  navToggle.setAttribute("aria-label", t(open ? "menuClose" : "menuOpen"));
});
navLinks.addEventListener("click", event => {
  if (event.target.closest("a")) {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", t("menuOpen"));
  }
});

const mail = $("#mail");
const timers = [];
function later(fn, ms) {
  const id = window.setTimeout(fn, ms);
  timers.push(id);
  return id;
}
function clearTimers() {
  while (timers.length) window.clearTimeout(timers.pop());
}
function openLetter() {
  if (mail.classList.contains("is-open") || document.body.classList.contains("is-revealed")) return;
  clearTimers();
  mail.classList.add("is-open");
  document.body.classList.add("is-opening");
  $("#open-letter").setAttribute("aria-expanded", "true");
  musicWanted = true;
  startMusic();

  later(() => document.body.classList.add("is-card-flight"), 360);
  later(() => document.body.classList.add("is-reveal-fade"), 1680);
  later(() => {
    document.body.classList.remove("is-sealed", "is-opening", "is-card-flight", "is-reveal-fade");
    document.body.classList.add("is-revealed");
    setupScratch();
    if (musicWanted && bgMusic && bgMusic.paused) startMusic();
    const home = $("#home");
    if (home) home.scrollIntoView({ behavior: "auto", block: "start" });
  }, 2080);
}
$("#open-letter").addEventListener("click", openLetter);

const bgMusic = $("#bg-music");
const musicBtn = $("#music-toggle");
const MUSIC_VOL = 0.45;
let musicWanted = true;
let fadeTimer = 0;

function setMusicUi(playing) {
  if (!musicBtn) return;
  musicBtn.classList.toggle("is-muted", !playing);
  musicBtn.setAttribute("aria-pressed", playing ? "true" : "false");
  musicBtn.setAttribute("aria-label", t(playing ? "musicMute" : "musicPlay"));
}

function fadeMusic(to, ms = 900) {
  if (!bgMusic) return;
  window.clearInterval(fadeTimer);
  const from = bgMusic.volume;
  const steps = Math.max(1, Math.round(ms / 40));
  let i = 0;
  fadeTimer = window.setInterval(() => {
    i += 1;
    bgMusic.volume = from + (to - from) * (i / steps);
    if (i >= steps) {
      window.clearInterval(fadeTimer);
      bgMusic.volume = to;
      if (to === 0) {
        bgMusic.pause();
        setMusicUi(false);
      }
    }
  }, 40);
}

function startMusic() {
  if (!bgMusic || !musicWanted) return;
  bgMusic.volume = 0;
  const play = bgMusic.play();
  if (play && typeof play.then === "function") {
    play.then(() => {
      setMusicUi(true);
      fadeMusic(MUSIC_VOL, 1200);
    }).catch(() => setMusicUi(false));
  }
}

function toggleMusic() {
  if (!bgMusic) return;
  if (!bgMusic.paused && bgMusic.volume > 0.02) {
    musicWanted = false;
    fadeMusic(0, 500);
    setMusicUi(false);
    return;
  }
  musicWanted = true;
  startMusic();
}

if (musicBtn) musicBtn.addEventListener("click", toggleMusic);

let scratchReady = false;
let scratchStarted = false;
function paintFoil() {}
function setupScratch() {
  const box = $("#date-scratch");
  const canvas = $("#date-foil");
  if (!box || !canvas || box.classList.contains("is-done")) return;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });

  function paint(w, h) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#f6e7c4");
    g.addColorStop(0.5, "#d4b36a");
    g.addColorStop(1, "#f3e2c0");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(92, 33, 64, .16)";
    ctx.lineWidth = 2;
    for (let x = -h; x < w + h; x += 12) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + h * 0.55, h);
      ctx.stroke();
    }
    ctx.fillStyle = "#5c2140";
    ctx.font = lang === "mr"
      ? "600 22px \"Noto Serif Devanagari\", serif"
      : "600 18px Outfit, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const label = lang === "en" ? t("scratchHint").toUpperCase() : t("scratchHint");
    function wrapLine(text, maxWidth) {
      if (ctx.measureText(text).width <= maxWidth) return [text];
      const chars = [...text];
      const lines = [];
      let line = "";
      chars.forEach(ch => {
        const next = line + ch;
        if (ctx.measureText(next).width > maxWidth && line) {
          lines.push(line);
          line = ch;
        } else {
          line = next;
        }
      });
      if (line) lines.push(line);
      return lines.slice(0, 3);
    }
    const lines = lang === "en"
      ? (() => {
          const words = label.split(" ");
          if (words.length <= 3) return [label];
          if (words.length <= 5) return [words.slice(0, 3).join(" "), words.slice(3).join(" ")];
          return [words.slice(0, 3).join(" "), words.slice(3).join(" ")];
        })()
      : wrapLine(label, w - 48);
    const lineGap = lang === "mr" ? 28 : 26;
    const startY = h / 2 - ((lines.length - 1) * lineGap) / 2;
    lines.forEach((line, index) => ctx.fillText(line, w / 2, startY + index * lineGap));
  }

  function size() {
    const w = box.clientWidth;
    const h = box.clientHeight;
    if (w < 10 || h < 10) return false;
    paint(w, h);
    return true;
  }

  paintFoil = () => {
    if (scratchStarted || box.classList.contains("is-done")) return;
    size();
  };

  if (scratchReady) {
    if (!scratchStarted) size();
    return;
  }
  if (!size()) return;
  scratchReady = true;

  let drawing = false;
  function point(event) {
    const rect = canvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }
  function erase(event) {
    const p = point(event);
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(p.x, p.y, 42, 0, Math.PI * 2);
    ctx.fill();
  }
  function clearedEnough() {
    const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let clear = 0;
    let total = 0;
    const step = 8;
    for (let y = 0; y < height; y += step) {
      for (let x = 0; x < width; x += step) {
        total += 1;
        if (data[(y * width + x) * 4 + 3] < 24) clear += 1;
      }
    }
    return total > 0 && clear / total > 0.42;
  }
  function finish() {
    if (box.classList.contains("is-done")) return;
    box.classList.add("is-done", "is-surprise");
    document.body.classList.add("date-known");
    drawing = false;
    window.setTimeout(() => box.classList.remove("is-surprise"), 1400);
  }
  canvas.addEventListener("pointerdown", event => {
    if (box.classList.contains("is-done")) return;
    scratchStarted = true;
    drawing = true;
    canvas.setPointerCapture(event.pointerId);
    erase(event);
    event.preventDefault();
  });
  canvas.addEventListener("pointermove", event => {
    if (!drawing) return;
    erase(event);
    if (clearedEnough()) finish();
  });
  function stop() {
    if (!drawing) return;
    drawing = false;
    if (clearedEnough()) finish();
  }
  canvas.addEventListener("pointerup", stop);
  canvas.addEventListener("pointercancel", stop);
}

const spyLinks = $$(".nav-links a");
const spySections = spyLinks
  .map(link => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);
const spy = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    spyLinks.forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
    });
  });
}, { rootMargin: "-40% 0px -50% 0px" });
spySections.forEach(section => spy.observe(section));

const wall = $("#wish-wall");
const wishStatus = $("#wish-status");
const thanksViewport = $("#thanks-viewport");
const thanksTrack = $("#thanks-track");
const wideQuery = window.matchMedia("(min-width: 641px)");
let wishCache = [];

function setWishNote(key) {
  if (!wishStatus) return;
  wishStatus.textContent = t(key);
}

function fillTemplate(key, vars) {
  let text = t(key);
  Object.keys(vars || {}).forEach(name => {
    text = text.replaceAll(`{${name}}`, String(vars[name]));
  });
  return text;
}

async function loadWishes() {
  try {
    const res = await fetch(WISH_API, { headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error("bad status");
    const list = await res.json();
    wishCache = Array.isArray(list) ? list : [];
    return wishCache;
  } catch {
    return wishCache;
  }
}

async function saveWish(entry) {
  const res = await fetch(WISH_API, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(entry)
  });
  if (!res.ok) throw new Error("save failed");
  const list = await res.json();
  wishCache = Array.isArray(list) ? list : wishCache;
  return wishCache;
}

function renderThanks() {
  if (!thanksViewport || !thanksTrack) return;
  const names = wishCache
    .map(wish => String(wish.name || "").trim())
    .filter(Boolean)
    .slice(-60);
  if (!names.length) {
    thanksViewport.hidden = true;
    thanksTrack.innerHTML = "";
    thanksTrack.style.animationDuration = "";
    return;
  }

  function buildGroup() {
    const group = document.createElement("div");
    group.className = "thanks-group";
    names.forEach((name, index) => {
      const key = index % 2 === 0 ? "thanksBless" : "thankYou";
      const item = document.createElement("span");
      item.className = "thanks-item" + (index % 2 === 0 ? " is-warm" : " is-calm");
      const parts = fillTemplate(key, { name: "\u0000" }).split("\u0000");
      if (parts[0]) item.append(document.createTextNode(parts[0]));
      const strong = document.createElement("strong");
      strong.textContent = name;
      item.append(strong);
      if (parts[1]) item.append(document.createTextNode(parts[1]));
      const sep = document.createElement("span");
      sep.className = "thanks-sep";
      sep.setAttribute("aria-hidden", "true");
      sep.textContent = "✦";
      group.append(item, sep);
    });
    return group;
  }

  thanksTrack.innerHTML = "";
  thanksTrack.append(buildGroup(), buildGroup());
  thanksViewport.hidden = false;
  const seconds = Math.max(36, Math.min(120, names.length * 3.2));
  thanksTrack.style.animationDuration = seconds + "s";
}

function renderWishes(popLast) {
  const list = wishCache.slice(-40).reverse();
  wall.innerHTML = "";
  wall.style.minHeight = "";
  wall.classList.toggle("has-notes", list.length > 0);
  renderThanks();
  if (!list.length) {
    const empty = document.createElement("p");
    empty.className = "empty-wishes";
    empty.textContent = t("emptyWish");
    wall.append(empty);
    return;
  }
  list.forEach((wish, index) => {
    const note = document.createElement("article");
    note.className = "note" + (popLast && index === 0 ? " pop" : "");
    note.style.setProperty("--tilt", ((index % 5) - 2) * 0.7 + "deg");
    note.style.setProperty("--wave-delay", (index % 7) * -0.55 + "s");
    const name = document.createElement("strong");
    name.textContent = wish.name;
    const text = document.createElement("p");
    text.textContent = wish.text;
    note.append(name, text);
    wall.append(note);
    enableDrag(note);
  });
}

function enableDrag(note) {
  if (!wideQuery.matches) return;
  let dragging = false;
  let dx = 0;
  let dy = 0;

  function freezeNotes() {
    const bounds = wall.getBoundingClientRect();
    const spots = $$(".note", wall).map(item => {
      const rect = item.getBoundingClientRect();
      return { item, rect };
    });
    wall.style.minHeight = wall.offsetHeight + "px";
    spots.forEach(({ item, rect }) => {
      item.style.position = "absolute";
      item.style.width = rect.width + "px";
      item.style.left = (rect.left - bounds.left) + "px";
      item.style.top = (rect.top - bounds.top) + "px";
      item.style.margin = "0";
    });
  }

  note.addEventListener("pointerdown", event => {
    if (!wideQuery.matches || event.button !== 0) return;
    freezeNotes();
    dragging = true;
    note.classList.add("is-dragging");
    note.setPointerCapture(event.pointerId);
    const rect = note.getBoundingClientRect();
    dx = event.clientX - rect.left;
    dy = event.clientY - rect.top;
    note.style.zIndex = "3";
    note.style.transform = "none";
  });
  note.addEventListener("pointermove", event => {
    if (!dragging) return;
    const bounds = wall.getBoundingClientRect();
    const x = event.clientX - bounds.left - dx;
    const y = event.clientY - bounds.top - dy;
    const maxX = Math.max(0, bounds.width - note.offsetWidth);
    const maxY = Math.max(0, bounds.height - note.offsetHeight);
    note.style.left = Math.min(Math.max(0, x), maxX) + "px";
    note.style.top = Math.min(Math.max(0, y), maxY) + "px";
  });
  function end() {
    dragging = false;
    note.classList.remove("is-dragging");
  }
  note.addEventListener("pointerup", end);
  note.addEventListener("pointercancel", end);
}

const form = $("#blessing-form");
const nameInput = $("#guest-name");
const wishInput = $("#guest-wish");
const wishBtn = $("#wish-btn");

function syncWishButton() {
  wishBtn.disabled = !nameInput.value.trim() || !wishInput.value.trim() || wishBtn.dataset.busy === "1";
}
nameInput.addEventListener("input", syncWishButton);
wishInput.addEventListener("input", syncWishButton);

form.addEventListener("submit", async event => {
  event.preventDefault();
  const name = nameInput.value.trim();
  const text = wishInput.value.trim();
  if (!name || !text) return;
  wishBtn.dataset.busy = "1";
  syncWishButton();
  setWishNote("wishSending");
  try {
    await saveWish({ name, text });
    form.reset();
    renderWishes(true);
    setWishNote("wishNote");
  } catch {
    setWishNote("wishError");
  } finally {
    wishBtn.dataset.busy = "0";
    syncWishButton();
  }
});

const photoStack = $("#photo-stack");
const photoStackEmpty = $("#photo-stack-empty");
const photoStackHint = $("#photo-stack-hint");
const photoForm = $("#photo-form");
const photoName = $("#photo-name");
const photoFile = $("#photo-file");
const photoBtn = $("#photo-btn");
const photoStatus = $("#photo-status");
const photoLightbox = $("#photo-lightbox");
const photoLightboxGrid = $("#photo-lightbox-grid");
const photoLightboxClose = $("#photo-lightbox-close");
const photoAdminForm = $("#photo-admin-form");
const photoAdminPass = $("#photo-admin-pass");
const photoAdminStatus = $("#photo-admin-status");
const photoAdminBadge = $("#photo-admin-badge");
const PHOTO_ADMIN_KEY = "ps-photo-admin";
const PHOTO_OWN_KEY = "ps-photo-owned";
let photoCache = [];
let photoAdminToken = sessionStorage.getItem(PHOTO_ADMIN_KEY) || "";

function setPhotoNote(key, vars) {
  if (!photoStatus) return;
  let text = t(key);
  if (vars && typeof vars === "object") {
    Object.keys(vars).forEach(name => {
      text = text.replaceAll(`{${name}}`, String(vars[name]));
    });
  }
  photoStatus.textContent = text;
}

function setAdminNote(key) {
  if (!photoAdminStatus) return;
  photoAdminStatus.textContent = key ? t(key) : "";
}

function isPhotoAdmin() {
  return Boolean(photoAdminToken);
}

function readOwnedPhotos() {
  try {
    const raw = localStorage.getItem(PHOTO_OWN_KEY);
    const data = raw ? JSON.parse(raw) : {};
    return data && typeof data === "object" ? data : {};
  } catch {
    return {};
  }
}

function writeOwnedPhotos(map) {
  localStorage.setItem(PHOTO_OWN_KEY, JSON.stringify(map));
}

function rememberOwnedPhoto(id, deleteToken) {
  if (!id || !deleteToken) return;
  const owned = readOwnedPhotos();
  owned[id] = deleteToken;
  writeOwnedPhotos(owned);
}

function forgetOwnedPhoto(id) {
  const owned = readOwnedPhotos();
  if (!owned[id]) return;
  delete owned[id];
  writeOwnedPhotos(owned);
}

function ownedDeleteToken(id) {
  return readOwnedPhotos()[id] || "";
}

function canDeleteOwnedPhoto(id) {
  return Boolean(ownedDeleteToken(id));
}

function syncPhotoAdminUi() {
  const showGate = new URLSearchParams(location.search).get("admin") === "1";
  if (photoAdminForm) photoAdminForm.hidden = !(showGate && !isPhotoAdmin());
  if (photoAdminBadge) photoAdminBadge.hidden = !(showGate && isPhotoAdmin());
  if (photoLightbox?.open) renderPhotoLightbox();
  else renderPhotoStack();
}

function isPhotoApproved(photo) {
  return photo && photo.approved !== false;
}

function visibleStackPhotos() {
  return photoCache.filter(isPhotoApproved);
}

function visibleAlbumPhotos() {
  const list = isPhotoAdmin() ? photoCache.slice() : visibleStackPhotos();
  return list.sort((a, b) => {
    if (isPhotoAdmin()) {
      const byStatus = Number(isPhotoApproved(a)) - Number(isPhotoApproved(b));
      if (byStatus !== 0) return byStatus;
    }
    return String(b.at || "").localeCompare(String(a.at || ""));
  });
}

function shufflePick(list, count) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}

function stackOffsets(count) {
  if (count <= 1) return [0];
  if (count === 2) return [-1, 1];
  if (count === 3) return [-1, 0, 1];
  if (count === 4) return [-2, -1, 1, 2];
  return [-2, -1, 0, 1, 2];
}

async function loadPhotos() {
  try {
    const headers = { Accept: "application/json" };
    if (isPhotoAdmin()) headers["X-Admin-Token"] = photoAdminToken;
    const res = await fetch(PHOTO_API, { headers });
    if (!res.ok) throw new Error("bad status");
    const list = await res.json();
    photoCache = Array.isArray(list) ? list : [];
    return photoCache;
  } catch {
    return photoCache;
  }
}

function renderPhotoStack() {
  if (!photoStack) return;
  $$(".photo-card", photoStack).forEach(card => card.remove());
  const approved = visibleStackPhotos();
  const hasPhotos = approved.length > 0;
  photoStack.classList.toggle("has-photos", hasPhotos);
  if (photoStackHint) photoStackHint.hidden = !hasPhotos;
  if (!hasPhotos) {
    if (photoStackEmpty) photoStackEmpty.hidden = false;
    return;
  }
  if (photoStackEmpty) photoStackEmpty.hidden = true;
  const preview = shufflePick(approved, Math.min(5, approved.length));
  const offsets = stackOffsets(preview.length);
  preview.forEach((photo, index) => {
    const i = offsets[index] ?? 0;
    const card = document.createElement("span");
    card.className = "photo-card";
    card.style.setProperty("--i", String(i));
    card.style.setProperty("--abs", String(Math.abs(i)));
    const img = document.createElement("img");
    img.src = photo.url;
    img.alt = photo.name ? `Photo by ${photo.name}` : "Wedding photo";
    img.loading = "lazy";
    card.append(img);
    photoStack.append(card);
  });
}

function renderPhotoLightbox() {
  if (!photoLightboxGrid) return;
  photoLightboxGrid.innerHTML = "";
  visibleAlbumPhotos().forEach(photo => {
    const figure = document.createElement("figure");
    if (!isPhotoApproved(photo)) figure.classList.add("is-pending");
    const img = document.createElement("img");
    img.src = photo.url;
    img.alt = photo.name ? `Photo by ${photo.name}` : "Wedding photo";
    img.loading = "lazy";
    const caption = document.createElement("figcaption");
    caption.textContent = photo.name || "";
    figure.append(img, caption);
    if (!isPhotoApproved(photo)) {
      const badge = document.createElement("span");
      badge.className = "photo-pending-badge";
      badge.textContent = t("pendingBadge");
      figure.append(badge);
    }
    const actions = document.createElement("div");
    actions.className = "photo-actions";
    if (isPhotoAdmin() && !isPhotoApproved(photo)) {
      const approve = document.createElement("button");
      approve.type = "button";
      approve.className = "photo-approve";
      approve.textContent = t("approvePhoto");
      approve.addEventListener("click", event => {
        event.stopPropagation();
        approvePhoto(photo.id);
      });
      actions.append(approve);
    }
    const mine = canDeleteOwnedPhoto(photo.id);
    if (isPhotoAdmin() || mine) {
      const del = document.createElement("button");
      del.type = "button";
      del.className = "photo-delete";
      del.textContent = isPhotoAdmin() ? t("deletePhoto") : t("deleteMine");
      del.addEventListener("click", event => {
        event.stopPropagation();
        deletePhoto(photo.id);
      });
      actions.append(del);
    }
    if (actions.childNodes.length) figure.append(actions);
    photoLightboxGrid.append(figure);
  });
}

async function deletePhoto(id) {
  if (!id) return;
  const mineToken = ownedDeleteToken(id);
  if (!isPhotoAdmin() && !mineToken) return;
  if (!window.confirm(t("deleteConfirm"))) return;
  try {
    const headers = { Accept: "application/json" };
    if (isPhotoAdmin()) headers["X-Admin-Token"] = photoAdminToken;
    else headers["X-Delete-Token"] = mineToken;
    const res = await fetch(`${PHOTO_API}/${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "delete failed");
    forgetOwnedPhoto(id);
    photoCache = Array.isArray(data.photos) ? data.photos : photoCache.filter(item => item.id !== id);
    renderPhotoStack();
    renderPhotoLightbox();
    if (!visibleAlbumPhotos().length) closePhotoAlbum();
  } catch {
    window.alert(t("deleteError"));
  }
}

async function approvePhoto(id) {
  if (!isPhotoAdmin() || !id) return;
  try {
    const res = await fetch(`${PHOTO_API}/${encodeURIComponent(id)}?approve=1`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "X-Admin-Token": photoAdminToken
      }
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "approve failed");
    photoCache = Array.isArray(data.photos) ? data.photos : photoCache.map(item => (
      item.id === id ? { ...item, approved: true } : item
    ));
    renderPhotoStack();
    renderPhotoLightbox();
  } catch {
    window.alert(t("approveError"));
  }
}

async function unlockPhotoAdmin(event) {
  event.preventDefault();
  const token = photoAdminPass?.value.trim() || "";
  if (!token) return;
  setAdminNote("adminChecking");
  try {
    const res = await fetch(`${PHOTO_API}?auth=1`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "X-Admin-Token": token
      },
      body: JSON.stringify({ token })
    });
    const data = await res.json().catch(() => ({}));
    if (res.status === 401) throw new Error("bad pass");
    if (res.status === 503) throw new Error("not configured");
    if (!res.ok) throw new Error(data.error || "unlock failed");
    photoAdminToken = token;
    sessionStorage.setItem(PHOTO_ADMIN_KEY, token);
    if (photoAdminPass) photoAdminPass.value = "";
    setAdminNote("");
    await loadPhotos();
    syncPhotoAdminUi();
  } catch (error) {
    photoAdminToken = "";
    sessionStorage.removeItem(PHOTO_ADMIN_KEY);
    const reason = String(error?.message || "");
    if (reason === "bad pass") setAdminNote("adminBadPass");
    else if (reason === "not configured") setAdminNote("adminNotConfigured");
    else setAdminNote("adminUnlockError");
    syncPhotoAdminUi();
  }
}

function openPhotoAlbum() {
  if (!photoLightbox || !visibleAlbumPhotos().length) return;
  renderPhotoLightbox();
  if (typeof photoLightbox.showModal === "function") photoLightbox.showModal();
  else photoLightbox.setAttribute("open", "");
}

function closePhotoAlbum() {
  if (!photoLightbox) return;
  if (typeof photoLightbox.close === "function") photoLightbox.close();
  else photoLightbox.removeAttribute("open");
}

async function compressPhoto(file) {
  if (!window.createImageBitmap || !HTMLCanvasElement.prototype.toBlob) return file;
  const bitmap = await createImageBitmap(file);
  const maxEdge = 1600;
  const scale = Math.min(1, maxEdge / Math.max(bitmap.width, bitmap.height));
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close?.();
  const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/jpeg", 0.82));
  if (!blob) return file;
  return new File([blob], (file.name || "wedding").replace(/\.\w+$/, "") + ".jpg", {
    type: "image/jpeg",
    lastModified: Date.now()
  });
}

function syncPhotoButton() {
  if (!photoBtn) return;
  photoBtn.disabled = !photoName?.value.trim() || !photoFile?.files?.length || photoBtn.dataset.busy === "1";
}

function clearPhotoFileInput() {
  if (!photoFile) return;
  photoFile.value = "";
}

async function uploadOnePhoto(name, raw) {
  if (raw.size > 8 * 1024 * 1024) throw new Error("too-big");
  const file = await compressPhoto(raw);
  const body = new FormData();
  body.append("name", name);
  body.append("photo", file, file.name);
  const res = await fetch(PHOTO_API, { method: "POST", body });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "upload failed");
  if (data.photo?.id && data.photo?.deleteToken) {
    rememberOwnedPhoto(data.photo.id, data.photo.deleteToken);
  }
  return data;
}

async function uploadPhoto() {
  const name = photoName.value.trim();
  const files = photoFile.files ? Array.from(photoFile.files) : [];
  if (!name || !files.length) {
    setPhotoNote("photoNeedFile");
    return;
  }
  if (files.length > 10) {
    setPhotoNote("photoTooMany");
    return;
  }
  if (files.some(file => file.size > 8 * 1024 * 1024)) {
    setPhotoNote("photoTooBig");
    return;
  }

  photoBtn.dataset.busy = "1";
  syncPhotoButton();
  setPhotoNote("photoSending");

  let uploaded = 0;
  let failed = 0;
  try {
    for (let i = 0; i < files.length; i += 1) {
      setPhotoNote("photoSendingOne", { current: i + 1, total: files.length });
      try {
        await uploadOnePhoto(name, files[i]);
        uploaded += 1;
      } catch {
        failed += 1;
      }
    }
    await loadPhotos();
    clearPhotoFileInput();
    renderPhotoStack();
    if (uploaded && !failed) setPhotoNote("photoPending");
    else if (uploaded && failed) setPhotoNote("photoPartialError");
    else setPhotoNote("photoError");
  } catch {
    setPhotoNote("photoError");
  } finally {
    photoBtn.dataset.busy = "0";
    syncPhotoButton();
  }
}

if (photoName) photoName.addEventListener("input", syncPhotoButton);
if (photoFile) photoFile.addEventListener("change", syncPhotoButton);
if (photoForm) {
  photoForm.addEventListener("submit", event => {
    event.preventDefault();
    uploadPhoto();
  });
}
if (photoStack) photoStack.addEventListener("click", openPhotoAlbum);
if (photoLightboxClose) photoLightboxClose.addEventListener("click", closePhotoAlbum);
if (photoLightbox) {
  photoLightbox.addEventListener("click", event => {
    if (event.target === photoLightbox) closePhotoAlbum();
  });
}
if (photoAdminForm) photoAdminForm.addEventListener("submit", unlockPhotoAdmin);
syncPhotoAdminUi();

// Temporary: force English while Marathi toggle is hidden
applyLang("en");
setupScratch();
wideQuery.addEventListener("change", () => renderWishes(false));
loadWishes().then(() => renderWishes(false));
loadPhotos().then(() => renderPhotoStack());
setInterval(() => {
  loadWishes().then(() => renderWishes(false));
}, 30000);
setInterval(() => {
  loadPhotos().then(() => renderPhotoStack());
}, 45000);
