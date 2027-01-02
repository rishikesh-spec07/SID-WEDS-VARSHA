(() => {
  "use strict";

  const CFG = window.WEDDING_CONFIG;
  const STORAGE_KEY = "sv_wedding_wishes_v1";

  const I18N = {
    en: {
      shubhVivah: "शुभ विवाह",
      doorMeta: "15 Feb (7:00 PM) & 16 Feb 2027 (12:58 PM) • Latur",
      turnFlower: "Turn the flower",
      skipOpening: "Skip opening",
      saveTheDateUpper: "|| श्री गणेशाय नमः ||",
      heroSubDate: "16 February 2027 • 12:58 PM • The Gajraj Palace",
      scrollDown: "Scroll",
      navHome: "Home",
      navInvite: "Our Invitation",
      navDate: "Save the Date",
      navEvents: "The Celebrations",
      navMoments: "Little Moments",
      navVenue: "Venue",
      navRsvp: "Your Reply",
      ourPrefix: "Our",
      invitationWord: "invitation",
      blessingCopy:
        "Join us at The Gajraj Palace for two joyful days of turmeric, music, and laughter. We would love your blessings as we begin our forever together.",
      daughterOf: "Daughter of",
      sonOf: "Son of",
      brideFatherName: "Mr. Kisan Chate & Mrs. Anusaya Chate",
      groomFatherName: "Mr. Sunil Tandale & Mrs. Nutan Tandale",
      groomCardLabel: "THE GROOM",
      brideCardLabel: "THE BRIDE",
      meetPrefix: "Meet",
      theCoupleWord: "the couple",
      savePrefix: "Save",
      theDateWord: "the date",
      febFull: "February",
      weddingYearNum: "2027",
      legendHaldi: "15 • Haldi",
      legendWedding: "16 • Shubh Vivah",
      addToCalWedding: "Add to calendar",
      addToCalHaldi: "Save Haldi (15 Feb)",
      days: "Days",
      hours: "Hours",
      minutes: "Minutes",
      seconds: "Seconds",
      thePrefix: "The",
      celebrationsWord: "celebrations",
      tapCurtainHint: "Tap the jeweled flower to lift each curtain",
      tapToReveal: "Tap to reveal",
      addToCal: "Add to calendar",
      openMap: "Open map",
      littlePrefix: "Little",
      momentsWord: "moments",
      capBride: "Varsha • Daughter of Mr. Kisan Chate",
      capGroom: "Siddharth • Son of Mr. Sunil Tandale",
      capBouquet: "Forever begins with a yes • 26 July 2026",
      capPillar: "Two souls, one timeless promise",
      openMaps: "Open in Google Maps",
      downloadRoyalPdf: "Download Royal Suite PDF",
      downloadMarathiPdf: "Download Marathi PDF",
      downloadPdf: "Download Invitation PDF",
      downloadJourneyPdf: "Download Save the Date PDF",
      shareWhatsApp: "Share on WhatsApp",
      copyInvite: "Copy invitation link",
      yourPrefix: "Your",
      replyWord: "reply",
      replySubtitle: "We would be honoured by your presence and blessings",
      labelName: "Your Full Name",
      labelGuests: "Number of Guests",
      labelEvents: "Attending",
      chkHaldi: "Haldi",
      chkHaldiDate: "15 Feb 2027",
      chkWedding: "Shubh Vivah",
      chkWeddingDate: "16 Feb 2027",
      labelWish: "A wish for us (optional)",
      submitRsvp: "Send reply",
      wishesTitle: "Warm Wishes",
      finaleEyebrow: "WITH LOVE",
      finaleFamilies: "The Tandale & Chate Families",
      footerClosing: "We look forward to celebrating with you",
      backToTop: "Back to the beginning",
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
      shubhVivah: "शुभ विवाह",
      doorMeta: "१५ फेब्रु. (सायं. ७:००) व १६ फेब्रु. २०२७ (दु. १२:५८) • लातूर",
      turnFlower: "फूल फिरवा",
      skipOpening: "पुढे जा",
      saveTheDateUpper: "|| श्री गणेशाय नमः ||",
      heroSubDate: "१६ फेब्रुवारी २०२७ • दु. १२:५८ वा. • द गजराज पॅलेस",
      scrollDown: "खाली पहा",
      navHome: "मुख्य पृष्ठ",
      navInvite: "आमचे निमंत्रण",
      navDate: "शुभ तारखा",
      navEvents: "समारंभ",
      navMoments: "आठवणी",
      navVenue: "स्थळ",
      navRsvp: "आपला प्रतिसाद",
      ourPrefix: "आमचे",
      invitationWord: "निमंत्रण",
      blessingCopy:
        "द गजराज पॅलेस येथे हळदीच्या रंगात, संगीतात आणि आनंदात सहभागी होण्यासाठी सस्नेह निमंत्रण! आपल्या उपस्थिती व आशीर्वादांची आम्हाला आतुरता आहे.",
      daughterOf: "सुकन्या",
      sonOf: "सुपुत्र",
      brideFatherName: "श्री. किसन चाटे व सौ. अनुसया चाटे",
      groomFatherName: "श्री. सुनील तांदळे व सौ. नूतन तांदळे",
      groomCardLabel: "वर परिचय",
      brideCardLabel: "वधू परिचय",
      meetPrefix: "वर वधू",
      theCoupleWord: "परिचय",
      savePrefix: "शुभ",
      theDateWord: "तारखा",
      febFull: "फेब्रुवारी",
      weddingYearNum: "२०२७",
      legendHaldi: "१५ • हळद",
      legendWedding: "१६ • शुभ विवाह",
      addToCalWedding: "कॅलेंडरमध्ये जोडा",
      addToCalHaldi: "हळद सेव्ह करा (१५ फेब्रु.)",
      days: "दिवस",
      hours: "तास",
      minutes: "मिनिटे",
      seconds: "सेकंद",
      thePrefix: "शुभ",
      celebrationsWord: "समारंभ",
      tapCurtainHint: "प्रत्येक पडदा उघडण्यासाठी फुलावर क्लिक करा",
      tapToReveal: "उघडण्यासाठी टॅप करा",
      addToCal: "कॅलेंडरमध्ये जोडा",
      openMap: "नकाशा पहा",
      littlePrefix: "खास",
      momentsWord: "आठवणी",
      capBride: "वर्षा • सुकन्या श्री. किसन चाटे",
      capGroom: "सिद्धार्थ • सुपुत्र श्री. सुनील तांदळे",
      capBouquet: "नव्या आयुष्याची गोड सुरुवात • २६ जुलै २०२६",
      capPillar: "दोन मने, एक अतुट वचन",
      openMaps: "गुगल मॅप उघडा",
      downloadRoyalPdf: "रॉयल कार्ड PDF डाउनलोड करा",
      downloadMarathiPdf: "मराठी निमंत्रण पत्रिका PDF",
      downloadPdf: "इंग्रजी निमंत्रण पत्रिका PDF",
      downloadJourneyPdf: "सेव्ह द डेट PDF डाउनलोड करा",
      shareWhatsApp: "व्हॉट्सॲपवर शेअर करा",
      copyInvite: "निमंत्रण लिंक कॉपी करा",
      yourPrefix: "आपला",
      replyWord: "प्रतिसाद",
      replySubtitle: "आपल्या उपस्थिती व आशीर्वादांसाठी मनापासून स्वागत",
      labelName: "आपले पूर्ण नाव",
      labelGuests: "पाहुणे संख्या",
      labelEvents: "उपस्थिती",
      chkHaldi: "हळद समारंभ",
      chkHaldiDate: "१५ फेब्रु. २०२७",
      chkWedding: "शुभ विवाह",
      chkWeddingDate: "१६ फेब्रु. २०२७",
      labelWish: "शुभेच्छा संदेश (ऐच्छिक)",
      submitRsvp: "प्रतिसाद पाठवा",
      wishesTitle: "मनापासून शुभेच्छा",
      finaleEyebrow: "सस्नेह निमंत्रक",
      finaleFamilies: "तांदळे व चाटे परिवार",
      footerClosing: "आपलीच उपस्थिती, हाच आमचा आशीर्वाद.",
      backToTop: "पुन्हा सुरुवातीला जा",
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
  let fadeTimer = null;
  const TARGET_MUSIC_VOLUME = 0.16;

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
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    const isMr = lang === "mr";
    document.querySelectorAll('[data-name="groomFirst"]').forEach((el) => {
      el.textContent = isMr ? CFG.groom.firstNameMr : CFG.groom.firstName;
    });
    document.querySelectorAll('[data-name="brideFirst"]').forEach((el) => {
      el.textContent = isMr ? CFG.bride.firstNameMr : CFG.bride.firstName;
    });
    document.querySelectorAll('[data-name="groomLast"]').forEach((el) => {
      el.textContent = isMr ? CFG.groom.lastNameMr : CFG.groom.lastName.toUpperCase();
    });
    document.querySelectorAll('[data-name="brideLast"]').forEach((el) => {
      el.textContent = isMr ? CFG.bride.lastNameMr : CFG.bride.lastName.toUpperCase();
    });

    const venueStatus = document.getElementById("venue-status");
    const venueDesc = document.getElementById("venue-desc");
    const venueMapBtn = document.getElementById("venue-map-btn");
    if (venueStatus) venueStatus.textContent = isMr ? CFG.venueNote.statusMr : CFG.venueNote.statusEn;
    if (venueDesc) venueDesc.textContent = isMr ? CFG.venueNote.descriptionMr : CFG.venueNote.descriptionEn;
    if (venueMapBtn && CFG.venueNote.mapUrl) {
      venueMapBtn.href = CFG.venueNote.mapUrl;
      venueMapBtn.classList.remove("is-hidden");
    }

    const nameInput = document.getElementById("guest-name");
    const wishInput = document.getElementById("guest-wish");
    if (nameInput) nameInput.placeholder = dict.phName;
    if (wishInput) wishInput.placeholder = dict.phWish;

    renderCalendar();
    renderCoupleNotes();
    renderJharokhas();
  }

  /* ---------------- "Forever Us" — Infinite Sliding Polaroid Stack ---------------- */
  let deckTimer = null;
  let deckIndex = 0;

  function renderCoupleNotes() {
    const grid = document.getElementById("couple-notes-grid");
    if (!grid) return;
    if (deckTimer) {
      clearInterval(deckTimer);
      deckTimer = null;
    }

    const isMr = currentLang === "mr";
    const eyebrow = isMr ? "आमची कथा" : "OUR STORY";
    const heading = isMr ? "कायमचे सोबती" : "Forever Us";
    const hint = isMr ? "पुढचा फोटो पाहण्यासाठी टॅप करा" : "Tap or swipe for memories";

    const slides = [
      {
        src: "assets/forever-4.jpg?v=28",
        pos: "46% 18%",
        capEn: "Sealed with love, always",
        capMr: "प्रेमाची गोड साद",
      },
      {
        src: "assets/forever-5.jpg?v=28",
        pos: "48% 18%",
        capEn: "Lost in your smile",
        capMr: "तुझ्या हसण्यात हरवून गेलो",
      },
      {
        src: "assets/forever-6.jpg?v=28",
        pos: "54% 18%",
        capEn: "Under a sky full of lights",
        capMr: "दिव्यांच्या उजेडात एक सुंदर क्षण",
      },
      {
        src: "assets/forever-1.jpg?v=21",
        pos: "48% 18%",
        capEn: "Two souls, one forever",
        capMr: "दोन मने, एक अतुट बंधन",
      },
      {
        src: "assets/forever-2.jpg?v=21",
        pos: "48% 16%",
        capEn: "Caught in our favourite smile",
        capMr: "तुझ्या हसण्यातच माझा आनंद",
      },
      {
        src: "assets/forever-3.jpg?v=21",
        pos: "50% 14%",
        capEn: "Memories together, always",
        capMr: "कायमस्वरूपी गोड आठवणी",
      },
    ];

    deckIndex = deckIndex % slides.length;

    grid.innerHTML = `
      <p class="forever-eyebrow">${eyebrow}</p>
      <h2 class="forever-heading">${heading}</h2>
      <div class="polaroid-stage-wrap">
        <button type="button" class="deck-nav-btn" id="deck-prev" aria-label="Previous photo">‹</button>
        <div class="polaroid-deck" id="polaroid-deck" role="region" aria-label="Forever Us photo slideshow">
          ${slides
            .map(
              (s, i) => `
            <figure class="polaroid-card" data-idx="${i}" data-pos="${(i - deckIndex + slides.length) % slides.length}">
              <img src="${s.src}" alt="${isMr ? s.capMr : s.capEn}" style="object-position:${s.pos}" loading="lazy" />
              <figcaption>${isMr ? s.capMr : s.capEn}</figcaption>
            </figure>`
            )
            .join("")}
        </div>
        <button type="button" class="deck-nav-btn" id="deck-next" aria-label="Next photo">›</button>
      </div>
      <div class="deck-dots" id="deck-dots">
        ${slides
          .map(
            (_, i) =>
              `<button type="button" class="deck-dot${i === deckIndex ? " is-active" : ""}" data-go="${i}" aria-label="Show photo ${i + 1}"></button>`
          )
          .join("")}
      </div>
      <p class="deck-hint">${hint}</p>
    `;

    const deck = document.getElementById("polaroid-deck");
    const cards = [...grid.querySelectorAll(".polaroid-card")];
    const dots = [...grid.querySelectorAll(".deck-dot")];
    let sliding = false;

    const updatePositions = () => {
      cards.forEach((card, i) => {
        card.dataset.pos = String((i - deckIndex + slides.length) % slides.length);
      });
      dots.forEach((dot, i) => dot.classList.toggle("is-active", i === deckIndex));
    };

    const advance = (dir = 1) => {
      if (sliding) return;
      sliding = true;
      const topCard = cards[deckIndex];
      if (dir === 1 && topCard) {
        topCard.classList.add("is-sliding-out");
        setTimeout(() => {
          deckIndex = (deckIndex + 1) % slides.length;
          topCard.classList.remove("is-sliding-out");
          updatePositions();
          sliding = false;
        }, 420);
      } else {
        deckIndex = (deckIndex - 1 + slides.length) % slides.length;
        updatePositions();
        setTimeout(() => {
          sliding = false;
        }, 260);
      }
    };

    const resetAuto = () => {
      if (deckTimer) clearInterval(deckTimer);
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        deckTimer = setInterval(() => advance(1), 3200);
      }
    };

    document.getElementById("deck-next")?.addEventListener("click", () => {
      advance(1);
      resetAuto();
    });
    document.getElementById("deck-prev")?.addEventListener("click", () => {
      advance(-1);
      resetAuto();
    });
    deck?.addEventListener("click", () => {
      advance(1);
      resetAuto();
    });
    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        deckIndex = Number(dot.dataset.go) || 0;
        updatePositions();
        resetAuto();
      });
    });

    // Touch swipe support
    let startX = 0;
    deck?.addEventListener(
      "touchstart",
      (e) => {
        startX = e.touches[0].clientX;
      },
      { passive: true }
    );
    deck?.addEventListener(
      "touchend",
      (e) => {
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 38) {
          advance(dx < 0 ? 1 : -1);
          resetAuto();
        }
      },
      { passive: true }
    );

    resetAuto();
  }

  /* ---------------- Live Calendar Sweep (1 → 15 → 16) ---------------- */
  let calSweepRunning = false;
  let calSweepDone = false;

  function playCalendarSweep() {
    if (calSweepRunning || calSweepDone || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const dayEls = [...document.querySelectorAll("#cal-days .cal-day")];
    if (!dayEls.length) return;
    calSweepRunning = true;

    let idx = 0;
    const tick = () => {
      dayEls.forEach((el) => el.classList.remove("is-sweeping"));
      if (idx >= dayEls.length) {
        calSweepRunning = false;
        calSweepDone = true;
        return;
      }
      const el = dayEls[idx];
      const dayNum = idx + 1;
      el.classList.add("is-sweeping");

      let delay = 52;
      if (dayNum === 15) {
        el.classList.add("is-swept-pop");
        delay = 360;
      } else if (dayNum === 16) {
        el.classList.add("is-swept-pop");
        setTimeout(() => el.classList.remove("is-sweeping"), 420);
        calSweepRunning = false;
        calSweepDone = true;
        return;
      }
      idx += 1;
      setTimeout(tick, delay);
    };
    tick();
  }

  /* ---------------- February 2027 Calendar ---------------- */
  function renderCalendar() {
    const wdEl = document.getElementById("cal-weekdays");
    const daysEl = document.getElementById("cal-days");
    if (!wdEl || !daysEl) return;

    const weekdays =
      currentLang === "mr"
        ? ["र", "सो", "मं", "बु", "गु", "शु", "श"]
        : ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
    wdEl.innerHTML = weekdays.map((d) => `<span>${d}</span>`).join("");

    // Feb 1, 2027 is Monday (column index 1 when Sunday is 0)
    const cells = ['<span></span>'];
    const marathiDigits = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];
    const toLocalNum = (n) =>
      currentLang === "mr"
        ? String(n).replace(/\d/g, (d) => marathiDigits[Number(d)])
        : String(n);

    for (let day = 1; day <= 28; day++) {
      const cls =
        day === 15 ? "cal-day is-haldi" : day === 16 ? "cal-day is-wedding" : "cal-day";
      cells.push(`<span class="${cls}">${toLocalNum(day)}</span>`);
    }
    daysEl.innerHTML = cells.join("");
  }

  /* ---------------- Interactive Jharokha Curtain Cards ---------------- */
  const openCurtains = new Set();

  function renderJharokhas() {
    const container = document.getElementById("jharokha-list");
    if (!container) return;

    const isMr = currentLang === "mr";
    const dict = I18N[currentLang];

    const lotusSvg = `
      <svg viewBox="0 0 80 80" width="54" height="54" aria-hidden="true">
        <g fill="#f5b3c6" stroke="#b98a3f" stroke-width="2">
          <ellipse cx="40" cy="18" rx="9" ry="15" />
          <ellipse cx="40" cy="18" rx="9" ry="15" transform="rotate(45 40 40)" />
          <ellipse cx="40" cy="18" rx="9" ry="15" transform="rotate(90 40 40)" />
          <ellipse cx="40" cy="18" rx="9" ry="15" transform="rotate(135 40 40)" />
          <ellipse cx="40" cy="18" rx="9" ry="15" transform="rotate(180 40 40)" />
          <ellipse cx="40" cy="18" rx="9" ry="15" transform="rotate(225 40 40)" />
          <ellipse cx="40" cy="18" rx="9" ry="15" transform="rotate(270 40 40)" />
          <ellipse cx="40" cy="18" rx="9" ry="15" transform="rotate(315 40 40)" />
        </g>
        <circle cx="40" cy="40" r="12" fill="#c31e49" stroke="#e8c37a" stroke-width="2.5" />
      </svg>`;

    const iconFor = (id) =>
      id === "haldi"
        ? `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1L7 17M17 7l2.1-2.1" stroke-linecap="round"/></svg>`
        : `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 21s-7-4.5-9-9.5C1.8 8 4 5 7.2 5c2 0 3.7 1.2 4.8 3 1.1-1.8 2.8-3 4.8-3C20 5 22.2 8 21 11.5 19 16.5 12 21 12 21z"/></svg>`;

    container.innerHTML = CFG.events
      .map((ev) => {
        const title = isMr ? ev.titleMr : ev.titleEn;
        const subtitle = isMr ? ev.subtitleMr : ev.subtitleEn;
        const date = isMr ? ev.dateMr : ev.dateEn;
        const day = isMr ? ev.dayMr : ev.dayEn;
        const time = isMr ? ev.timeMr : ev.timeEn;
        const venue = isMr ? ev.venueMr : ev.venueEn;
        const venueShort = venue.split(",")[0];
        const mapBtn = ev.mapUrl
          ? `<a href="${ev.mapUrl}" target="_blank" rel="noopener noreferrer" class="text-link-btn">${dict.openMap}</a>`
          : "";

        const isOpen = openCurtains.has(ev.id);
        return `
          <article class="jharokha-card${isOpen ? " is-open" : ""}" data-event="${ev.id}">
            <img src="assets/jharokha-dome.jpg" alt="" class="jharokha-dome-img" aria-hidden="true" loading="lazy" />
            <div class="jharokha-frame">
              <div class="jharokha-reveal-body">
                <div class="jharokha-icon">${iconFor(ev.id)}</div>
                <h3 class="jharokha-title">${title}</h3>
                <p class="jharokha-datetime">${day}, ${date}<br/><span style="font-weight:400;opacity:0.8">${time}</span></p>
                <p class="jharokha-venue">${venueShort}</p>
                <p class="jharokha-desc">${subtitle}</p>
                <div class="jharokha-actions">
                  ${mapBtn}
                </div>
              </div>
              <button type="button" class="jharokha-curtain" aria-expanded="${isOpen}" aria-label="Reveal ${title} details">
                <span class="curtain-label">${title}</span>
                <span class="curtain-clasp">${lotusSvg}</span>
                <span class="curtain-tap">${dict.tapToReveal}</span>
              </button>
            </div>
            <div class="jharokha-footer-bar" style="width:82%;margin-inline:auto;border-radius:0 0 8px 8px;border-inline:5px solid #d4a653;border-bottom:5px solid #c9973e;">
              <button type="button" class="text-link-btn" data-ics="${ev.id}">${dict.addToCal}</button>
            </div>
            <div class="jharokha-water-lines" aria-hidden="true"></div>
          </article>`;
      })
      .join("");
  }

  document.addEventListener("click", (e) => {
    const curtain = e.target.closest(".jharokha-curtain");
    if (curtain) {
      const card = curtain.closest(".jharokha-card");
      if (!card) return;
      const open = card.classList.toggle("is-open");
      curtain.setAttribute("aria-expanded", String(open));
      if (open) openCurtains.add(card.dataset.event);
      else openCurtains.delete(card.dataset.event);
      return;
    }
    const icsBtn = e.target.closest("[data-ics]");
    if (icsBtn) {
      downloadIcs(icsBtn.dataset.ics);
      return;
    }
    const trigger = e.target.closest("[data-lightbox]");
    if (trigger && lightbox && lightboxImg) {
      lightboxImg.src = trigger.dataset.lightbox;
      if (lightboxCap) lightboxCap.textContent = trigger.dataset.caption || "";
      lightbox.showModal();
    }
  });

  /* ---------------- Opening Doors & "Turn the flower" Clasp ---------------- */
  const overlay = document.getElementById("intro-overlay");
  const openBtn = document.getElementById("open-invite-btn");
  const skipBtn = document.getElementById("skip-opening-btn");

  function openInvitation(instant = false) {
    if (!overlay || overlay.classList.contains("is-opening")) return;
    startPetals();
    startMusic();
    document.body.classList.remove("locked");

    if (instant) {
      overlay.classList.add("is-opening", "is-gone");
      document.body.classList.add("hero-live");
      return;
    }

    openBtn?.classList.add("is-turning");
    setTimeout(() => {
      overlay.classList.add("is-opening");
      document.body.classList.add("hero-live");
    }, 480);
    setTimeout(() => {
      overlay.classList.add("is-gone");
    }, 1720);
  }

  openBtn?.addEventListener("click", () => openInvitation(false));
  skipBtn?.addEventListener("click", () => openInvitation(true));

  /* ---------------- Navigation Menu Drawer ---------------- */
  const menuBtn = document.getElementById("menu-toggle");
  const navDrawer = document.getElementById("nav-drawer");

  menuBtn?.addEventListener("click", () => {
    const isHidden = navDrawer?.hasAttribute("hidden");
    if (isHidden) {
      navDrawer.removeAttribute("hidden");
      menuBtn.setAttribute("aria-expanded", "true");
    } else {
      navDrawer?.setAttribute("hidden", "");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  navDrawer?.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      navDrawer.setAttribute("hidden", "");
      menuBtn?.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------------- ICS Calendar Download ---------------- */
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

  /* ---------------- Live Countdown ---------------- */
  function updateCountdown() {
    const target = new Date(CFG.weddingDateISO).getTime();
    const diff = Math.max(0, target - Date.now());
    const set = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(val).padStart(2, "0");
    };
    set("cd-days", Math.floor(diff / 86400000));
    set("cd-hours", Math.floor((diff / 3600000) % 24));
    set("cd-minutes", Math.floor((diff / 60000) % 60));
    set("cd-seconds", Math.floor((diff / 1000) % 60));
  }

  /* ---------------- Floating Rose Petals ---------------- */
  function startPetals() {
    if (petalsActive || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    petalsActive = true;
    const canvas = document.getElementById("petal-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const colors = [
      "rgba(222, 118, 148, 0.62)",
      "rgba(244, 178, 196, 0.72)",
      "rgba(182, 86, 118, 0.45)",
      "rgba(255, 224, 232, 0.7)",
    ];

    const count = Math.min(24, Math.max(12, Math.floor(width / 60)));
    const petals = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 4 + Math.random() * 5,
      vx: -0.3 + Math.random() * 0.6,
      vy: 0.45 + Math.random() * 0.7,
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
        p.sway += 0.016;
        p.x += p.vx + Math.sin(p.sway) * 0.35;
        p.y += p.vy;
        p.rot += p.vrot;
        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ---------------- Soft Background Music (Fade-in to 16%) ---------------- */
  const musicBtn = document.getElementById("music-toggle");

  function fadeMusicTo(target) {
    if (!audioEl) return;
    if (fadeTimer) clearInterval(fadeTimer);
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

  function playSoftChimeChord() {
    if (!audioCtx || !musicPlaying) return;
    const notes = [261.63, 329.63, 392.0, 493.88];
    const now = audioCtx.currentTime;
    notes.forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.35);
      gain.gain.setValueAtTime(0.0001, now + i * 0.35);
      gain.gain.exponentialRampToValueAtTime(0.014, now + i * 0.35 + 0.18);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.35 + 3.0);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + i * 0.35);
      osc.stop(now + i * 0.35 + 3.2);
    });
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

  /* ---------------- Language Buttons & Share ---------------- */
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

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
      // ignore
    }
    return defaultWishes;
  }

  function saveWishes(wishes) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes.slice(0, 30)));
    } catch {
      // ignore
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
    list.innerHTML = defaultWishes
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

  async function submitToGoogleSheet(payload) {
    const url = CFG.rsvp?.googleSheetWebhookUrl;
    if (!url) return;
    try {
      await fetch(url, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
      });
    } catch {
      // Local copy is already saved in localStorage
    }
  }

  const rsvpForm = document.getElementById("rsvp-form");
  const rsvpDialog = document.getElementById("rsvp-dialog");
  const dialogSummary = document.getElementById("dialog-summary");
  const dialogWaBtn = document.getElementById("dialog-wa-btn");

  rsvpForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const nameInput = document.getElementById("guest-name");
    const guests = document.getElementById("guest-count")?.value || "2";
    const selected = [...rsvpForm.querySelectorAll('input[name="eventChoice"]:checked')].map((i) => i.value);
    const attending = selected.length ? selected.join(" & ") : "Sending Blessings";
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

    // Send RSVP privately to Google Sheets (keep Warm Wishes showing only host families)
    submitToGoogleSheet({ name, guests, attending, wish: finalWish });

    if (dialogSummary) {
      dialogSummary.textContent =
        currentLang === "mr"
          ? `${name}, आपला प्रतिसाद (${attending}) नोंदवला गेला आहे. १५ व १६ फेब्रुवारी २०२७ रोजी आपली वाट पाहत आहोत!`
          : `Thank you, ${name}! Your reply (${guests} guest${guests === "1" ? "" : "s"} — ${attending}) has been recorded.`;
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

  /* ---------------- Lightbox ---------------- */
  const lightbox = document.getElementById("lightbox-dialog");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCap = document.getElementById("lightbox-caption");

  document.getElementById("lightbox-close")?.addEventListener("click", () => {
    lightbox?.close();
  });
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.close();
  });

  /* ---------------- Scroll Reveal ---------------- */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.02, rootMargin: "0px 0px -30px 0px" }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  const saveDateSection = document.getElementById("save-date");
  if (saveDateSection) {
    const calObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            playCalendarSweep();
            calObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.28 }
    );
    calObserver.observe(saveDateSection);
  }

  /* ---------------- Boot ---------------- */
  const hashEl = document.getElementById("wedding-hashtag");
  if (hashEl) hashEl.textContent = CFG.hashtag;

  /* ---------------- Live Fireworks in Royal Night Finale ---------------- */
  function startFinaleFireworks() {
    const canvas = document.getElementById("fireworks-canvas");
    const finale = document.getElementById("finale");
    if (!canvas || !finale || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let running = false;
    let particles = [];
    let nextBurst = 0;

    const palettes = [
      ["#ffe7a8", "#ffd078", "#ffab5c"],
      ["#ffd6e8", "#f7a6c9", "#ffffff"],
      ["#e6d4ff", "#c7a4ff", "#ffe9ba"],
    ];

    const resize = () => {
      const rect = finale.getBoundingClientRect();
      width = canvas.width = Math.max(1, rect.width);
      height = canvas.height = Math.max(1, rect.height);
    };

    const spawnBurst = () => {
      const cx = width * (0.14 + Math.random() * 0.72);
      const cy = height * (0.11 + Math.random() * 0.34);
      const colors = palettes[Math.floor(Math.random() * palettes.length)];
      const count = 34 + Math.floor(Math.random() * 18);
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const speed = 1.15 + Math.random() * 2.15;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: 0.009 + Math.random() * 0.008,
          r: 1.3 + Math.random() * 1.4,
          color: colors[i % colors.length],
        });
      }
    };

    const frame = (ts) => {
      if (!running) return;
      ctx.clearRect(0, 0, width, height);
      if (ts > nextBurst) {
        spawnBurst();
        nextBurst = ts + 1150 + Math.random() * 1300;
      }

      particles = particles.filter((p) => p.life > 0.02);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.018;
        p.vx *= 0.985;
        p.life -= p.decay;

        ctx.globalAlpha = Math.max(0, p.life);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(frame);
    };

    window.addEventListener("resize", resize);
    const fwObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !running) {
            running = true;
            resize();
            spawnBurst();
            setTimeout(spawnBurst, 420);
            requestAnimationFrame(frame);
          } else if (!entry.isIntersecting && running) {
            running = false;
          }
        });
      },
      { threshold: 0.08 }
    );
    fwObserver.observe(finale);
  }

  applyLanguage("en");
  renderWishes();
  updateCountdown();
  setInterval(updateCountdown, 1000);
  startFinaleFireworks();
})();
