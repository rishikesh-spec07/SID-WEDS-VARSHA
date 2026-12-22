(() => {
  "use strict";

  const CFG = window.WEDDING_CONFIG;
  const STORAGE_KEY = "sv_wedding_wishes_v1";

  const I18N = {
    en: {
      ganesh: "|| श्री गणेशाय नमः ||",
      introKicker: "You Are Cordially Invited",
      introDate: "15 & 16 February 2027",
      openInvite: "Open Invitation",
      saveTheDate: "SAVE THE DATE",
      areGettingMarried: "ARE GETTING MARRIED",
      febShort: "FEB",
      weddingDayNum: "16",
      weddingYearNum: "2027",
      weddingWeekday: "TUESDAY",
      viewEvents: "View Celebrations",
      rsvpNow: "Send Wishes & RSVP",
      scrollDown: "Scroll",
      blessingEyebrow: "WITH THE BLESSINGS OF OUR FAMILIES",
      blessingTitle: "Counting Down to Forever",
      blessingCopy:
        "With joyful hearts and the warm blessings of our elders, we invite you to grace the wedding celebrations of <strong>Siddharth Tandale</strong> &amp; <strong>Varsha Chate</strong>. Your presence and blessings mean the world to us.",
      days: "Days",
      hours: "Hours",
      minutes: "Minutes",
      seconds: "Seconds",
      saveHaldiCal: "Save Haldi • 15 Feb",
      saveWeddingCal: "Save Wedding • 16 Feb",
      theWeddingOf: "THE WEDDING OF",
      archSubtitle: "Two hearts, two families, one timeless promise blooming together.",
      brideLabel: "The Bride",
      groomLabel: "The Groom",
      brideFather: "Daughter of Mr. Kisan Chate",
      groomFather: "Son of Mr. Sunil Tandale",
      photoSoon: "Photo Soon",
      momentsEyebrow: "OUR JOURNEY TOGETHER",
      momentsTitle: "Engagement Memories",
      momentsLead: "Glimpses from our joyful engagement celebration on 26 July 2026 as we step toward forever.",
      msEngDate: "26 July 2026",
      msEngTitle: "Engagement",
      msHaldiDate: "15 Feb 2027",
      msHaldiTitle: "Haldi Ceremony",
      msWedDate: "16 Feb 2027",
      msWedTitle: "Shubh Vivah",
      capBouquet: "Forever begins with a yes • 26 July 2026",
      capPillar: "Two souls, one timeless promise",
      eventsEyebrow: "CELEBRATIONS & SCHEDULE",
      eventsTitle: "Wedding Events",
      eventsLead:
        "Mark your calendars for two unforgettable days of colour, tradition, laughter, and love.",
      lblDate: "Date",
      lblTime: "Time",
      lblVenue: "Venue",
      addToCal: "Add to Calendar",
      directions: "Open Map",
      venueEyebrow: "THE CELEBRATION VENUE",
      haldiBadge: "Haldi: 15 Feb 2027",
      weddingBadge: "Wedding: 16 Feb 2027",
      openMaps: "Open in Google Maps",
      copyInvite: "Copy Invitation Link",
      shareWhatsApp: "Share on WhatsApp",
      rsvpEyebrow: "KINDLY RESPOND",
      rsvpTitle: "RSVP & Blessings",
      rsvpSubtitle:
        "Let us know you'll be celebrating with us, and leave a warm blessing for Siddharth & Varsha.",
      labelName: "Your Full Name",
      labelGuests: "Guests",
      labelEvents: "Attending",
      labelWish: "Blessings / Message",
      optBoth: "Both Haldi & Wedding",
      optWedding: "Wedding (16 Feb)",
      optHaldi: "Haldi (15 Feb)",
      optBlessings: "Sending Blessings",
      submitRsvp: "Send RSVP & Blessings",
      wishesEyebrow: "WALL OF LOVE",
      wishesTitle: "Warm Wishes",
      footerDate: "15–16 February 2027 • The Gajraj Palace, Khadgaon",
      footerClosing: "आपलीच उपस्थिती, हाच आमचा आशीर्वाद",
      dialogTitle: "Thank You for Your Blessings!",
      sendViaWa: "Confirm on WhatsApp",
      closeBtn: "Close",
      copiedToast: "Invitation link copied!",
      icsToast: "Calendar file downloaded!",
      nameRequired: "Please enter your name.",
      phName: "e.g. Rohan Deshmukh & Family",
      phWish: "Wishing you a lifetime of happiness together...",
    },
    mr: {
      ganesh: "|| श्री गणेशाय नमः ||",
      introKicker: "सस्नेह निमंत्रण",
      introDate: "१५ व १६ फेब्रुवारी २०२७",
      openInvite: "निमंत्रण उघडा",
      saveTheDate: "शुभ तारखा जपून ठेवा",
      areGettingMarried: "शुभ विवाह सोहळा",
      febShort: "फेब्रुवारी",
      weddingDayNum: "१६",
      weddingYearNum: "२०२७",
      weddingWeekday: "मंगळवार",
      viewEvents: "समारंभ वेळापत्रक",
      rsvpNow: "शुभेच्छा व प्रतिसाद",
      scrollDown: "खाली पहा",
      blessingEyebrow: "वडीलधाऱ्यांच्या आशीर्वादाने",
      blessingTitle: "शुभ क्षणांची आतुरता",
      blessingCopy:
        "आमच्या घरच्या आनंदोत्सवात आपल्याला सस्नेह निमंत्रण! <strong>सिद्धार्थ तांदळे</strong> आणि <strong>वर्षा चाटे</strong> यांच्या शुभ विवाह सोहळ्यास आपली उपस्थिती व आशीर्वाद हेच आमचे खरे भाग्य आहे.",
      days: "दिवस",
      hours: "तास",
      minutes: "मिनिटे",
      seconds: "सेकंद",
      saveHaldiCal: "हळद सेव्ह करा • १५ फेब्रु.",
      saveWeddingCal: "विवाह सेव्ह करा • १६ फेब्रु.",
      theWeddingOf: "शुभ विवाह सोहळा",
      archSubtitle: "दोन मने, दोन कुटुंबे आणि एका सुंदर आयुष्याची नवी सुरुवात.",
      brideLabel: "वधू",
      groomLabel: "वर",
      brideFather: "सुकन्या: श्री. किसन चाटे",
      groomFather: "सुपुत्र: श्री. सुनील तांदळे",
      photoSoon: "फोटो लवकरच",
      momentsEyebrow: "आमचा सुंदर प्रवास",
      momentsTitle: "साक्षगंध सोहळ्याच्या आठवणी",
      momentsLead: "२६ जुलै २०२६ रोजी झालेल्या साक्षगंध समारंभातील काही खास आणि अविस्मरणीय क्षण.",
      msEngDate: "२६ जुलै २०२६",
      msEngTitle: "साक्षगंध सोहळा",
      msHaldiDate: "१५ फेब्रुवारी २०२७",
      msHaldiTitle: "हळद समारंभ",
      msWedDate: "१६ फेब्रुवारी २०२७",
      msWedTitle: "शुभ विवाह",
      capBouquet: "नव्या आयुष्याची गोड सुरुवात • २६ जुलै २०२६",
      capPillar: "दोन मने, एक अतुट वचन",
      eventsEyebrow: "कार्यक्रमांची रूपरेषा",
      eventsTitle: "विवाह समारंभ",
      eventsLead:
        "हळदीच्या रंगात आणि शुभ विवाहाच्या मंगलाष्टकांत सहभागी होण्यासाठी या दोन सुंदर दिवसांची नोंद ठेवा.",
      lblDate: "दिनांक",
      lblTime: "वेळ",
      lblVenue: "स्थळ",
      addToCal: "कॅलेंडरमध्ये जोडा",
      directions: "नकाशा पहा",
      venueEyebrow: "विवाह स्थळ",
      haldiBadge: "हळद: १५ फेब्रुवारी २०२७",
      weddingBadge: "विवाह: १६ फेब्रुवारी २०२७",
      openMaps: "गुगल मॅप उघडा",
      copyInvite: "निमंत्रण लिंक कॉपी करा",
      shareWhatsApp: "व्हॉट्सॲपवर शेअर करा",
      rsvpEyebrow: "आपला प्रतिसाद",
      rsvpTitle: "उपस्थिती व शुभेच्छा",
      rsvpSubtitle:
        "आपल्या उपस्थितीची नोंद करा आणि सिद्धार्थ व वर्षा यांना आपल्या शुभाशीर्वादांचा वर्षाव करा.",
      labelName: "आपले पूर्ण नाव",
      labelGuests: "पाहुणे संख्या",
      labelEvents: "उपस्थिती",
      labelWish: "शुभेच्छा / संदेश",
      optBoth: "हळद व विवाह दोन्ही",
      optWedding: "शुभ विवाह (१६ फेब्रु.)",
      optHaldi: "हळद समारंभ (१५ फेब्रु.)",
      optBlessings: "शुभेच्छा पाठवत आहे",
      submitRsvp: "शुभेच्छा व प्रतिसाद पाठवा",
      wishesEyebrow: "शुभेच्छा संदेश",
      wishesTitle: "मनापासून शुभेच्छा",
      footerDate: "१५–१६ फेब्रुवारी २०२७ • द गजराज पॅलेस, खडगाव",
      footerClosing: "आपलीच उपस्थिती, हाच आमचा आशीर्वाद",
      dialogTitle: "आपल्या शुभेच्छांसाठी मनःपूर्वक धन्यवाद!",
      sendViaWa: "व्हॉट्सॲपवर कळवा",
      closeBtn: "बंद करा",
      copiedToast: "निमंत्रण लिंक कॉपी केली!",
      icsToast: "कॅलेंडर फाईल डाउनलोड झाली!",
      nameRequired: "कृपया आपले नाव प्रविष्ट करा.",
      phName: "उदा. रोहन देशमुख व परिवार",
      phWish: "सिद्धार्थ व वर्षा यांना सुखी वैवाहिक जीवनासाठी शुभेच्छा...",
    },
  };

  let currentLang = "en";
  let petalsActive = false;
  let audioCtx = null;
  let musicPlaying = false;
  let chimeTimer = null;
  let audioEl = null;

  const defaultWishes = [
    {
      name: "Tandale Family",
      attending: "Host Family",
      wish: "May Siddharth & Varsha's journey together bloom with endless love, laughter, and timeless togetherness.",
    },
    {
      name: "Chate Family",
      attending: "Host Family",
      wish: "दोन कुटुंबांचे हे मंगल बंधन सदैव आनंद, समृद्धी आणि प्रेमाने बहरत राहो. नवदाम्पत्यास भरभरून शुभाशीर्वाद!",
    },
  ];

  /* ---------------- Toast ---------------- */
  const toastEl = document.getElementById("toast");
  let toastTimeout;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toastEl.classList.remove("is-visible"), 2600);
  }

  /* ---------------- Language Switch ---------------- */
  function applyLanguage(lang) {
    currentLang = lang;
    document.body.dataset.lang = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === lang);
    });

    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) {
        if (key === "blessingCopy") {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    // Update couple names from config
    const isMr = lang === "mr";
    document.querySelectorAll('[data-name="groomFirst"]').forEach((el) => {
      el.textContent = isMr ? CFG.groom.firstNameMr : CFG.groom.firstName;
    });
    document.querySelectorAll('[data-name="brideFirst"]').forEach((el) => {
      el.textContent = isMr ? CFG.bride.firstNameMr : CFG.bride.firstName;
    });
    document.querySelectorAll('[data-name="groomFull"]').forEach((el) => {
      el.textContent = isMr ? CFG.groom.fullNameMr : CFG.groom.fullName;
    });
    document.querySelectorAll('[data-name="brideFull"]').forEach((el) => {
      el.textContent = isMr ? CFG.bride.fullNameMr : CFG.bride.fullName;
    });
    document.querySelectorAll('[data-name="groomFullWithTitle"]').forEach((el) => {
      el.textContent = isMr ? `${CFG.groom.titleMr} ${CFG.groom.fullNameMr}` : CFG.groom.fullName;
    });
    document.querySelectorAll('[data-name="brideFullWithTitle"]').forEach((el) => {
      el.textContent = isMr ? `${CFG.bride.titleMr} ${CFG.bride.fullNameMr}` : CFG.bride.fullName;
    });

    // Update optional profile photos from config
    const applyAvatar = (imgId, phId, src) => {
      const img = document.getElementById(imgId);
      const ph = document.getElementById(phId);
      if (!img || !ph) return;
      if (src) {
        img.src = src;
        img.classList.remove("is-hidden");
        ph.classList.add("is-hidden");
      } else {
        img.classList.add("is-hidden");
        ph.classList.remove("is-hidden");
      }
    };
    applyAvatar("groom-photo-img", "groom-photo-placeholder", CFG.groom.photo);
    applyAvatar("bride-photo-img", "bride-photo-placeholder", CFG.bride.photo);

    // Update venue card
    const venueStatus = document.getElementById("venue-status");
    const venueDesc = document.getElementById("venue-desc");
    const venueMapBtn = document.getElementById("venue-map-btn");
    if (venueStatus) venueStatus.textContent = isMr ? CFG.venueNote.statusMr : CFG.venueNote.statusEn;
    if (venueDesc) venueDesc.textContent = isMr ? CFG.venueNote.descriptionMr : CFG.venueNote.descriptionEn;
    if (venueMapBtn) {
      if (CFG.venueNote.mapUrl) {
        venueMapBtn.href = CFG.venueNote.mapUrl;
        venueMapBtn.classList.remove("is-hidden");
      } else {
        venueMapBtn.classList.add("is-hidden");
      }
    }

    // Update RSVP placeholders for current language
    const nameInput = document.getElementById("guest-name");
    const wishInput = document.getElementById("guest-wish");
    if (nameInput) nameInput.placeholder = dict.phName;
    if (wishInput) wishInput.placeholder = dict.phWish;

    renderEvents();
  }

  /* ---------------- Events Cards ---------------- */
  function renderEvents() {
    const grid = document.getElementById("events-grid");
    if (!grid) return;
    const isMr = currentLang === "mr";
    const dict = I18N[currentLang];

    grid.innerHTML = CFG.events
      .map((ev) => {
        const title = isMr ? ev.titleMr : ev.titleEn;
        const subtitle = isMr ? ev.subtitleMr : ev.subtitleEn;
        const date = isMr ? ev.dateMr : ev.dateEn;
        const day = isMr ? ev.dayMr : ev.dayEn;
        const time = isMr ? ev.timeMr : ev.timeEn;
        const venue = isMr ? ev.venueMr : ev.venueEn;

        const mapButton = ev.mapUrl
          ? `<a href="${ev.mapUrl}" target="_blank" rel="noopener noreferrer" class="btn-soft">${dict.directions}</a>`
          : "";

        return `
          <article class="event-card" data-event="${ev.id}">
            <div class="event-media">
              <img src="${ev.image}" alt="${title}" loading="lazy" />
              <span class="event-date-pill">${day} • ${date}</span>
            </div>
            <div class="event-body">
              <h3 class="event-title">${title}</h3>
              <p class="event-subtitle">${subtitle}</p>
              <ul class="event-details">
                <li>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6">
                    <rect x="3" y="4" width="18" height="18" rx="3" />
                    <path d="M16 2v4M8 2v4M3 10h18" stroke-linecap="round" />
                  </svg>
                  <span><strong>${dict.lblDate}</strong>${day}, ${date}</span>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" stroke-linecap="round" />
                  </svg>
                  <span><strong>${dict.lblTime}</strong>${time}</span>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span><strong>${dict.lblVenue}</strong>${venue}</span>
                </li>
              </ul>
              <div class="event-footer">
                <button type="button" class="btn-chip" data-ics="${ev.id}">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.7">
                    <rect x="3" y="4" width="18" height="18" rx="3" />
                    <path d="M16 2v4M8 2v4M3 10h18" stroke-linecap="round" />
                  </svg>
                  ${dict.addToCal}
                </button>
                ${mapButton}
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  /* ---------------- ICS Calendar Generator ---------------- */
  function downloadIcs(eventId) {
    const ev = CFG.events.find((e) => e.id === eventId);
    if (!ev) return;

    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Siddharth & Varsha Wedding//EN",
      "BEGIN:VEVENT",
      `UID:${ev.id}-2027-siddharth-varsha@invite`,
      `DTSTART:${ev.icsStart}`,
      `DTEND:${ev.icsEnd}`,
      `SUMMARY:${CFG.groom.firstName} & ${CFG.bride.firstName} — ${ev.titleEn}`,
      `DESCRIPTION:${ev.subtitleEn}. Venue: ${ev.venueEn}`,
      `LOCATION:${ev.venueEn}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ];
    const blob = new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `siddharth-varsha-${ev.id}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(I18N[currentLang].icsToast);
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-ics]");
    if (btn) downloadIcs(btn.dataset.ics);
  });

  /* ---------------- Countdown ---------------- */
  function updateCountdown() {
    const target = new Date(CFG.weddingDateISO).getTime();
    const now = Date.now();
    const diff = Math.max(0, target - now);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    const set = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(val).padStart(2, "0");
    };
    set("cd-days", days);
    set("cd-hours", hours);
    set("cd-minutes", minutes);
    set("cd-seconds", seconds);
  }

  /* ---------------- Ambient Floating Blossom Petals ---------------- */
  function startPetals() {
    if (petalsActive || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    petalsActive = true;

    const canvas = document.getElementById("petal-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const colors = [
      "rgba(244, 198, 206, 0.72)",
      "rgba(251, 224, 228, 0.76)",
      "rgba(232, 168, 178, 0.58)",
      "rgba(255, 240, 234, 0.72)",
    ];

    const count = Math.min(28, Math.max(14, Math.floor(width / 55)));
    const petals = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 4 + Math.random() * 6,
      vx: -0.35 + Math.random() * 0.7,
      vy: 0.45 + Math.random() * 0.75,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.025,
      sway: Math.random() * Math.PI * 2,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    function frame() {
      ctx.clearRect(0, 0, width, height);
      for (const p of petals) {
        p.sway += 0.015;
        p.x += p.vx + Math.sin(p.sway) * 0.35;
        p.y += p.vy;
        p.rot += p.vrot;

        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) p.x = -20;
        if (p.x < -20) p.x = width + 20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.58, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ---------------- Subtle Gentle Ambient Music (Optional mp3 or soft harp chime) ---------------- */
  const musicBtn = document.getElementById("music-toggle");

  function playSoftChimeChord() {
    if (!audioCtx || !musicPlaying) return;
    const notes = [261.63, 329.63, 392.0, 493.88, 523.25];
    const now = audioCtx.currentTime;
    notes.forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.35);
      gain.gain.setValueAtTime(0.0001, now + i * 0.35);
      gain.gain.exponentialRampToValueAtTime(0.018, now + i * 0.35 + 0.18);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.35 + 3.2);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + i * 0.35);
      osc.stop(now + i * 0.35 + 3.4);
    });
  }

  const TARGET_MUSIC_VOLUME = 0.16;
  let fadeTimer = null;

  function fadeMusicTo(target) {
    if (!audioEl) return;
    if (fadeTimer) {
      clearInterval(fadeTimer);
      fadeTimer = null;
    }
    const step = 0.015;
    fadeTimer = setInterval(() => {
      if (!audioEl) return;
      const diff = target - audioEl.volume;
      if (Math.abs(diff) <= step) {
        audioEl.volume = Math.max(0, Math.min(1, target));
        clearInterval(fadeTimer);
        fadeTimer = null;
      } else {
        audioEl.volume = Math.max(0, Math.min(1, audioEl.volume + Math.sign(diff) * step));
      }
    }, 120);
  }

  function startMusic() {
    if (musicPlaying) return;
    musicPlaying = true;
    musicBtn?.classList.add("is-playing");
    musicBtn?.setAttribute("aria-pressed", "true");

    if (!audioEl) {
      audioEl = new Audio(CFG.optionalMusicPath);
      audioEl.loop = true;
      audioEl.preload = "auto";
    }
    audioEl.volume = 0;

    audioEl
      .play()
      .then(() => fadeMusicTo(TARGET_MUSIC_VOLUME))
      .catch(() => {
        // Fallback to gentle synthesized ambient chimes if audio fails to load
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        if (!audioCtx) audioCtx = new AudioContextClass();
        if (audioCtx.state === "suspended") audioCtx.resume();
        playSoftChimeChord();
        chimeTimer = setInterval(playSoftChimeChord, 5200);
      });
  }

  function stopMusic() {
    musicPlaying = false;
    musicBtn?.classList.remove("is-playing");
    musicBtn?.setAttribute("aria-pressed", "false");
    if (fadeTimer) {
      clearInterval(fadeTimer);
      fadeTimer = null;
    }
    if (audioEl) audioEl.pause();
    if (chimeTimer) {
      clearInterval(chimeTimer);
      chimeTimer = null;
    }
  }

  musicBtn?.addEventListener("click", () => {
    if (musicPlaying) stopMusic();
    else startMusic();
  });

  /* ---------------- Opening Curtain ---------------- */
  const overlay = document.getElementById("intro-overlay");
  const openBtn = document.getElementById("open-invite-btn");
  openBtn?.addEventListener("click", () => {
    overlay?.classList.add("is-opening");
    document.body.classList.remove("locked");
    startPetals();
    startMusic();
    setTimeout(() => overlay?.classList.add("is-gone"), 1150);
  });

  /* ---------------- Language Buttons ---------------- */
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  /* ---------------- Share & Copy ---------------- */
  document.getElementById("copy-link-btn")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast(I18N[currentLang].copiedToast);
    } catch {
      showToast(window.location.href);
    }
  });

  document.getElementById("share-wa-btn")?.addEventListener("click", () => {
    const venueLine = `${CFG.venueNote.statusEn}, ${CFG.venueNote.descriptionEn}`;
    const mapLine = CFG.venueNote.mapUrl ? `\nGoogle Maps: ${CFG.venueNote.mapUrl}` : "";
    const text = encodeURIComponent(
      `|| श्री गणेशाय नमः ||\nYou are cordially invited to the wedding of ${CFG.groom.fullName} & ${CFG.bride.fullName}.\n\nHaldi: 15 Feb 2027\nWedding: 16 Feb 2027\nVenue: ${venueLine}${mapLine}\n\nView Invitation: ${window.location.href}`
    );
    window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
  });

  /* ---------------- Wishes & RSVP ---------------- */
  function loadWishes() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return defaultWishes;
  }

  function saveWishes(wishes) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes.slice(0, 30)));
    } catch {
      // Ignore storage errors
    }
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function renderWishes() {
    const list = document.getElementById("wishes-list");
    if (!list) return;
    const wishes = loadWishes();
    list.innerHTML = wishes
      .map(
        (w) => `
        <article class="wish-item">
          <p>“${escapeHtml(w.wish)}”</p>
          <div class="wish-meta">
            <span class="wish-author">${escapeHtml(w.name)}</span>
            <span class="wish-tag">${escapeHtml(w.attending || "")}</span>
          </div>
        </article>`
      )
      .join("");
  }

  const rsvpForm = document.getElementById("rsvp-form");
  const rsvpDialog = document.getElementById("rsvp-dialog");
  const dialogSummary = document.getElementById("dialog-summary");
  const dialogWaBtn = document.getElementById("dialog-wa-btn");

  rsvpForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameInput = document.getElementById("guest-name");
    const guests = document.getElementById("guest-count")?.value || "2";
    const attending = document.getElementById("guest-attending")?.value || "Both Haldi & Wedding";
    const wishText = document.getElementById("guest-wish")?.value.trim();

    const name = nameInput?.value.trim();
    if (!name) {
      showToast(I18N[currentLang].nameRequired);
      nameInput?.focus();
      return;
    }

    const finalWish =
      wishText ||
      (currentLang === "mr"
        ? "सिद्धार्थ आणि वर्षा यांना सुखी वैवाहिक जीवनासाठी मनःपूर्वक शुभेच्छा!"
        : "Wishing Siddharth & Varsha a lifetime filled with love, joy, and blessings!");

    const wishes = loadWishes();
    wishes.unshift({ name, attending: `${guests} • ${attending}`, wish: finalWish });
    saveWishes(wishes);
    renderWishes();

    if (dialogSummary) {
      dialogSummary.textContent =
        currentLang === "mr"
          ? `${name}, आपला प्रतिसाद (${attending}) नोंदवला गेला आहे. १५ व १६ फेब्रुवारी २०२७ रोजी आपली वाट पाहत आहोत!`
          : `Thank you, ${name}! Your RSVP (${guests} guest${guests === "1" ? "" : "s"} — ${attending}) has been recorded.`;
    }

    if (dialogWaBtn) {
      if (CFG.rsvp.whatsappNumber) {
        const msg = encodeURIComponent(
          `RSVP for ${CFG.groom.firstName} & ${CFG.bride.firstName}'s Wedding:\nName: ${name}\nGuests: ${guests}\nAttending: ${attending}\nWishes: ${finalWish}`
        );
        dialogWaBtn.href = `https://wa.me/${CFG.rsvp.whatsappNumber}?text=${msg}`;
        dialogWaBtn.classList.remove("is-hidden");
      } else {
        dialogWaBtn.classList.add("is-hidden");
      }
    }

    rsvpForm.reset();
    rsvpDialog?.showModal();
  });

  document.getElementById("close-dialog-btn")?.addEventListener("click", () => {
    rsvpDialog?.close();
  });

  /* ---------------- Photo Lightbox ---------------- */
  const lightbox = document.getElementById("lightbox-dialog");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCap = document.getElementById("lightbox-caption");

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-lightbox]");
    if (!trigger || !lightbox || !lightboxImg) return;
    lightboxImg.src = trigger.dataset.lightbox;
    if (lightboxCap) lightboxCap.textContent = trigger.dataset.caption || "";
    lightbox.showModal();
  });

  document.getElementById("lightbox-close")?.addEventListener("click", () => {
    lightbox?.close();
  });

  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.close();
  });

  /* ---------------- Scroll Reveal & Subtle Parallax ---------------- */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  const parallaxNodes = [...document.querySelectorAll("[data-parallax]")];
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && parallaxNodes.length) {
    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const vh = window.innerHeight;
          parallaxNodes.forEach((node) => {
            const parent = node.parentElement;
            if (!parent) return;
            const rect = parent.getBoundingClientRect();
            if (rect.bottom < -100 || rect.top > vh + 100) return;
            const speed = parseFloat(node.dataset.parallax) || 0.15;
            const offset = (rect.top - vh * 0.5) * speed;
            node.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
          });
          ticking = false;
        });
      },
      { passive: true }
    );
  }

  /* ---------------- Boot ---------------- */
  const hashEl = document.getElementById("wedding-hashtag");
  if (hashEl) hashEl.textContent = CFG.hashtag;

  applyLanguage("en");
  renderWishes();
  updateCountdown();
  setInterval(updateCountdown, 1000);
})();
