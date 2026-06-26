/* =====================================================
   PREMIUM BIRTHDAY WEBSITE — SCRIPT
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* =========================================
     1. TRANSLATIONS (EN / AR + RTL)
  ========================================= */
  const translations = {
    en: {
      eyebrow: "A Little Celebration, Just For You",
      heroTitle: "Happy Birthday",
      heroSubtitle: "To My Amazing Best Friend",
      heroMessage: "Every year I get to know you is a gift in itself. Today, the world celebrates the person who makes mine brighter — Happy Birthday, my forever favorite person.",
      openSurpriseText: "Open Your Surprise",
      scrollDown: "Scroll to begin the journey",
      birthdateEyebrow: "A Cosmic Event",
      birthdateTitle: "The Day the Stars Aligned",
      birthdateSub: "On August 22, 2002, the universe received its brightest spark. Here is the magic of that special day.",
      birthDayLabel: "Day",
      birthDayDesc: "Thursday · Day of Warmth",
      birthMonthLabel: "Month",
      birthMonthDesc: "August · Golden Sun",
      birthYearLabel: "Year",
      birthYearDesc: "2002 · A Star is Born",
      dayBackTitle: "The Cusp of Fire",
      dayBackText: "Born on the transition of August, you carry the fiery passion of Leo, giving you a magnetic energy that lights up any room you walk into.",
      monthBackTitle: "August Sun",
      monthBackText: "August represents abundance, strength, and vibrancy. Just like the summer sun, your heart is full of warmth, generosity, and kindness.",
      yearBackTitle: "A Gift to Earth",
      yearBackText: "2002 marked the arrival of a beautiful soul who would touch the lives of many. You have grown into an exceptional person, and the world is infinitely better with you in it.",
      tickerHeading: "Time Elapsed Since That Magic Day",
      liveCounting: "Counting live",
      whyEyebrow: "In Your Honor",
      whyTitle: "Why You're Special",
      kindTitle: "Your Kindness",
      kindText: "You notice the small things — a hard day, a quiet mood — and you always show up with exactly the warmth I need.",
      supportTitle: "Your Support",
      supportText: "Through every storm, you've been my steady anchor. There's no version of my story that doesn't have you in it.",
      friendshipTitle: "Your Friendship",
      friendshipText: "A friendship like ours isn't built overnight — it's built in a thousand small moments, and every one of them matters.",
      positivityTitle: "Your Positivity",
      positivityText: "You find the silver lining before anyone else does, and somehow that light always rubs off on me too.",
      memoriesTitle: "Unforgettable Memories",
      memoriesText: "From late-night talks to spontaneous trips, every memory with you is one I'll treasure for the rest of my life.",
      youTitle: "Simply You",
      youText: "Out of everyone in the world, I'm endlessly grateful it's you who gets to call me their best friend.",
      timelineEyebrow: "Our Story",
      timelineTitle: "Memory Timeline",
      tlFirstTag: "Chapter One", tlFirstTitle: "First Meeting",
      tlFirstText: "The day our paths crossed — neither of us knew it then, but it was the start of something that would shape both our lives.",
      tlFunnyTag: "Chapter Two", tlFunnyTitle: "Funny Moments",
      tlFunnyText: "The inside jokes nobody else gets, the laughs that left us in tears, the moments we still bring up years later.",
      tlAdvTag: "Chapter Three", tlAdvTitle: "Adventures Together",
      tlAdvText: "The trips, the spontaneous plans, the roads we took just because we could — every adventure better because you were there.",
      tlBestTag: "Chapter Four", tlBestTitle: "Best Memories",
      tlBestText: "The celebrations, the late-night talks, the quiet ordinary days that somehow became the ones I remember most.",
      tlFutureTag: "Next Chapter", tlFutureTitle: "Future Goals",
      tlFutureText: "Here's to everything still ahead — new places, new milestones, and many more birthdays to celebrate together.",
      galleryEyebrow: "Snapshots",
      galleryTitle: "Photo Gallery",
      letterEyebrow: "From The Heart",
      letterTitle: "A Letter, Just For You",
      letterGreeting: "My Dearest Friend,",
      letterBody: "Happy Birthday, my best friend. Thank you for being part of my life, supporting me through every challenge, and creating countless unforgettable memories. I wish you happiness, success, health, and endless joy. May all your dreams come true.",
      letterSignoff: "With all my love,",
      letterSignature: "Your Best Friend",
      envelopeHint: "Tap the envelope to open your letter",
      surpriseEyebrow: "One Last Thing",
      surpriseTitle: "Your Surprise Awaits",
      surpriseSub: "A little something to make this birthday unforgettable.",
      revealBtnText: "Click To Reveal Your Surprise",
      surpriseMsgTitle: "🎉 Happy Birthday, Beautiful Soul! 🎉",
      surpriseMsgText: "Today the universe celebrates someone truly one-of-a-kind. May this new year of your life be filled with laughter, love, and every wish coming true. Here's to many more birthdays spent together!",
      cakeEyebrow: "Make A Wish",
      cakeTitle: "Blow Out The Candles",
      cakeSub: "Close your eyes, make a wish, and blow out the candles below.",
      blowBtnText: "Blow Candles",
      wishMessage: "✨ Your wish has been sent into the universe — may it come true! ✨",
      testiEyebrow: "Voices Of Love",
      testiTitle: "What Everyone's Saying",
      testi1: "\"You're the best friend anyone could ask for.\"",
      testi1author: "— Someone who knows",
      testi2: "\"Thank you for always being there, through it all.\"",
      testi2author: "— A grateful heart",
      testi3: "\"Wishing you endless happiness, today and always.\"",
      testi3author: "— With love",
      footerMade: 'Made with <i class="fa-solid fa-heart"></i> for My Best Friend',
      footerSignature: "— with endless gratitude, today and always",
      footerCopy: "Crafted as a one-of-a-kind birthday gift",
      musicTitle: "Birthday Melody"
    },
    ar: {
      eyebrow: "احتفال صغير، خاص بك فقط",
      heroTitle: "عيد ميلاد سعيد",
      heroSubtitle: "لأعز صديقة في حياتي",
      heroMessage: "كل عام أتعرف فيه عليك أكثر هو هدية بحد ذاته. اليوم يحتفل العالم بالشخص الذي يجعل حياتي أكثر إشراقاً — عيد ميلاد سعيد، يا أغلى إنسان في حياتي.",
      openSurpriseText: "افتح مفاجأتك",
      scrollDown: "مرّر للأسفل لتبدأ الرحلة",
      birthdateEyebrow: "حدث كوني",
      birthdateTitle: "اليوم الذي اصطفت فيه النجوم",
      birthdateSub: "في 22 أغسطس 2002، تلقى الكون ألمع شرارة له. إليكِ سحر ذلك اليوم المميز.",
      birthDayLabel: "اليوم",
      birthDayDesc: "الخميس · يوم الدفء",
      birthMonthLabel: "الشهر",
      birthMonthDesc: "أغسطس · شمس ذهبية",
      birthYearLabel: "السنة",
      birthYearDesc: "2002 · ولادة نجمة",
      dayBackTitle: "على أعتاب النار",
      dayBackText: "ولدتِ في مرحلة انتقالية في أغسطس، تحملين شغف برج الأسد الناري، مما يمنحك طاقة مغناطيسية تضيء أي غرفة تدخلينها.",
      monthBackTitle: "شمس أغسطس",
      monthBackText: "يمثل شهر أغسطس الوفرة والقوة والحيوية. تمامًا مثل شمس الصيف، قلبك مليء بالدفء والكرم والطيبة.",
      yearBackTitle: "هدية للأرض",
      yearBackText: "شهد عام 2002 وصول روح جميلة ستلمس حياة الكثيرين. لقد كبرتِ لتصبحي شخصية استثنائية، والعالم أفضل بكثير بوجودك فيه.",
      tickerHeading: "الوقت المنقضي منذ ذلك اليوم السحري",
      liveCounting: "عد تنازلي مباشر",
      whyEyebrow: "تكريمًا لك",
      whyTitle: "لماذا أنتِ مميزة",
      kindTitle: "طيبتك",
      kindText: "تلاحظين أصغر التفاصيل — يومًا صعبًا، أو مزاجًا هادئًا — وتكونين دائمًا حاضرة بكل الدفء الذي أحتاجه.",
      supportTitle: "دعمك",
      supportText: "في كل عاصفة، كنتِ مرساتي الثابتة. لا توجد نسخة من قصتي لا تكونين فيها جزءًا أساسيًا.",
      friendshipTitle: "صداقتك",
      friendshipText: "صداقة كصداقتنا لا تُبنى بين ليلة وضحاها — تُبنى في آلاف اللحظات الصغيرة، وكل واحدة منها مهمة.",
      positivityTitle: "إيجابيتك",
      positivityText: "تجدين بصيص الأمل قبل أي شخص آخر، وبطريقة ما ينعكس ذلك النور عليّ أيضًا.",
      memoriesTitle: "ذكريات لا تُنسى",
      memoriesText: "من السهرات الطويلة إلى الرحلات العفوية، كل ذكرى معك سأحتفظ بها طوال حياتي.",
      youTitle: "أنتِ، ببساطة",
      youText: "من بين كل من في العالم، أنا ممتنة بلا حدود لأنك من تستحقين لقب أعز صديقاتي.",
      timelineEyebrow: "قصتنا",
      timelineTitle: "خط الذكريات",
      tlFirstTag: "الفصل الأول", tlFirstTitle: "أول لقاء",
      tlFirstText: "اليوم الذي تقاطعت فيه طرقنا — لم يكن أحد منا يعلم أن هذه كانت بداية شيء سيغيّر حياتنا.",
      tlFunnyTag: "الفصل الثاني", tlFunnyTitle: "لحظات مضحكة",
      tlFunnyText: "النكات الخاصة التي لا يفهمها أحد سوانا، والضحكات التي أبكتنا، واللحظات التي ما زلنا نتذكرها بعد سنوات.",
      tlAdvTag: "الفصل الثالث", tlAdvTitle: "مغامرات معًا",
      tlAdvText: "الرحلات، الخطط العفوية، الطرق التي خضناها لمجرد أننا استطعنا — كل مغامرة كانت أجمل بوجودك.",
      tlBestTag: "الفصل الرابع", tlBestTitle: "أجمل الذكريات",
      tlBestText: "الاحتفالات، السهرات الطويلة، الأيام العادية الهادئة التي أصبحت أكثر ما أتذكره.",
      tlFutureTag: "الفصل القادم", tlFutureTitle: "أهداف المستقبل",
      tlFutureText: "نخب كل ما هو قادم — أماكن جديدة، إنجازات جديدة، وأعياد ميلاد كثيرة أخرى نحتفل بها معًا.",
      galleryEyebrow: "لقطات",
      galleryTitle: "معرض الصور",
      letterEyebrow: "من القلب",
      letterTitle: "رسالة، خاصة بك",
      letterGreeting: "أعز صديقاتي،",
      letterBody: "عيد ميلاد سعيد، يا أعز صديقاتي. شكرًا لأنك جزء من حياتي، ولدعمك لي في كل التحديات، ولكل الذكريات التي لا تُنسى. أتمنى لك السعادة والنجاح والصحة والفرح الدائم. ولتتحقق كل أحلامك.",
      letterSignoff: "بكل حبي،",
      letterSignature: "صديقتك المقربة",
      envelopeHint: "اضغط على المغلف لفتح رسالتك",
      surpriseEyebrow: "شيء أخير",
      surpriseTitle: "مفاجأتك في انتظارك",
      surpriseSub: "شيء صغير لجعل عيد ميلادك هذا لا يُنسى.",
      revealBtnText: "اضغط لتكتشف مفاجأتك",
      surpriseMsgTitle: "🎉 عيد ميلاد سعيد، يا روحًا جميلة! 🎉",
      surpriseMsgText: "اليوم يحتفل الكون بشخص استثنائي بحق. أتمنى أن تمتلئ سنتك الجديدة بالضحك والحب وتحقق كل أمنياتك. نخب أعياد ميلاد كثيرة نقضيها معًا!",
      cakeEyebrow: "اطلب أمنية",
      cakeTitle: "أطفئ الشموع",
      cakeSub: "أغمضي عينيك، اطلبي أمنية، وأطفئي الشموع أدناه.",
      blowBtnText: "أطفئ الشموع",
      wishMessage: "✨ أمنيتك انطلقت إلى الكون — فلتتحقق! ✨",
      testiEyebrow: "أصوات المحبة",
      testiTitle: "ما يقوله الجميع",
      testi1: "«أنتِ أفضل صديقة يمكن أن يطلبها أي شخص.»",
      testi1author: "— شخص يعرفك جيدًا",
      testi2: "«شكرًا لأنك دائمًا بجانبي، في كل الأوقات.»",
      testi2author: "— قلب ممتن",
      testi3: "«أتمنى لك سعادة لا تنتهي، اليوم وكل يوم.»",
      testi3author: "— بكل حب",
      footerMade: 'صُنع بـ <i class="fa-solid fa-heart"></i> لأعز صديقاتي',
      footerSignature: "— بامتنان لا ينتهي، اليوم وإلى الأبد",
      footerCopy: "هدية عيد ميلاد فريدة من نوعها",
      musicTitle: "لحن عيد الميلاد"
    }
  };

  let currentLang = 'en';

  function applyTranslations(lang) {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key] !== undefined) {
        el.innerHTML = translations[lang][key];
      }
    });
  }

  /* =========================================
     2. THEME TOGGLE
  ========================================= */
  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;

  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    themeToggle.innerHTML = theme === 'light'
      ? '<i class="fa-solid fa-sun"></i>'
      : '<i class="fa-solid fa-moon"></i>';
  }
  setTheme('dark');

  themeToggle.addEventListener('click', () => {
    const isLight = root.getAttribute('data-theme') === 'light';
    setTheme(isLight ? 'dark' : 'light');
  });

  /* =========================================
     3. LANGUAGE / RTL TOGGLE
  ========================================= */
  const langToggle = document.getElementById('langToggle');
  const html = document.documentElement;

  langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    if (currentLang === 'ar') {
      html.setAttribute('dir', 'rtl');
      html.setAttribute('lang', 'ar');
      langToggle.querySelector('.lang-label').textContent = 'AR';
    } else {
      html.setAttribute('dir', 'ltr');
      html.setAttribute('lang', 'en');
      langToggle.querySelector('.lang-label').textContent = 'EN';
    }
    applyTranslations(currentLang);
  });

  /* =========================================
     4. BACKGROUND STARS
  ========================================= */
  const starsLayer = document.getElementById('starsLayer');
  const STAR_COUNT = 60;
  for (let i = 0; i < STAR_COUNT; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.animationDelay = (Math.random() * 3) + 's';
    star.style.width = star.style.height = (Math.random() * 2 + 1.5) + 'px';
    starsLayer.appendChild(star);
  }

  /* =========================================
     5. FLOATING BALLOONS
  ========================================= */
  const balloonsLayer = document.getElementById('balloonsLayer');
  const balloonColors = [
    { base: 'var(--rose)', shadow: '#b23d68', highlight: '#ffb3cf' },
    { base: 'var(--gold)', shadow: '#c49e1e', highlight: '#fbf0c1' },
    { base: 'var(--lavender)', shadow: '#8c5cb3', highlight: '#e1ccff' },
    { base: 'var(--soft-blue)', shadow: '#4d8cb5', highlight: '#d5ebff' }
  ];
  const BALLOON_COUNT = 14;
  for (let i = 0; i < BALLOON_COUNT; i++) {
    const color = balloonColors[i % balloonColors.length];
    const balloon = document.createElement('div');
    balloon.className = 'balloon';
    balloon.style.left = (Math.random() * 95) + '%';

    // Choose float path randomly
    const pathNum = Math.floor(Math.random() * 3) + 1;
    balloon.style.animationName = `floatUp${pathNum}`;
    balloon.style.animationDuration = (15 + Math.random() * 15) + 's';
    balloon.style.animationDelay = (Math.random() * 22) + 's';
    balloon.style.animationTimingFunction = 'linear';
    balloon.style.animationIterationCount = 'infinite';

    // Size and scaling
    const scale = 0.5 + Math.random() * 0.75;
    balloon.style.setProperty('--balloon-scale', scale);

    // Distribute across depth layers and add blur for background depth of field
    let zIndex = 2;
    let blurVal = 0;
    let opacity = 0.85;
    if (scale < 0.7) {
      zIndex = 1;
      blurVal = Math.round((0.7 - scale) * 7);
      opacity = 0.6;
    } else if (scale > 1.05) {
      zIndex = 4;
      opacity = 0.9;
    }
    balloon.style.zIndex = zIndex;
    if (blurVal > 0) {
      balloon.style.filter = `blur(${blurVal}px)`;
    }
    balloon.style.setProperty('--balloon-opacity', opacity);

    // Build the realistic 3D structure inside the balloon
    balloon.innerHTML = `
      <div class="balloon-body" style="background: radial-gradient(circle at 65% 35%, ${color.highlight} 0%, ${color.base} 65%, ${color.shadow} 100%); width: 100%; height: 100%; position: relative;">
        <div class="balloon-highlight"></div>
      </div>
      <div class="balloon-knot" style="border-bottom-color: ${color.base};"></div>
      <svg class="balloon-string-svg" viewBox="0 0 20 120">
        <path d="M10,0 Q18,30 10,60 T10,120" fill="none" stroke-width="1.2"></path>
      </svg>
    `;
    balloonsLayer.appendChild(balloon);
  }

  /* =========================================
     6. FOOTER FLOATING HEARTS
  ========================================= */
  const footerHearts = document.getElementById('footerHearts');
  const HEART_COUNT = 14;
  for (let i = 0; i < HEART_COUNT; i++) {
    const heart = document.createElement('i');
    heart.className = 'fa-solid fa-heart footer-heart';
    heart.style.left = (Math.random() * 96) + '%';
    heart.style.fontSize = (10 + Math.random() * 18) + 'px';
    heart.style.animationDuration = (10 + Math.random() * 10) + 's';
    heart.style.animationDelay = (Math.random() * 12) + 's';
    footerHearts.appendChild(heart);
  }

  /* =========================================
     7. BIRTHDATE LIVING TICKER & FLIP INTERACTIVITY
  ========================================= */
  // Date of birth: August 22, 2002
  const birthDate = new Date('2002-08-22T00:00:00');

  const tkYears = document.getElementById('tkYears');
  const tkDays = document.getElementById('tkDays');
  const tkHours = document.getElementById('tkHours');
  const tkSeconds = document.getElementById('tkSeconds');

  function updateTicker() {
    const now = new Date();
    const diffMs = now - birthDate;

    if (diffMs < 0) return;

    // Calculate exact years
    let years = now.getFullYear() - birthDate.getFullYear();
    const monthDiff = now.getMonth() - birthDate.getMonth();
    const dayDiff = now.getDate() - birthDate.getDate();
    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
      years--;
    }

    // Calculate cumulative days, hours, seconds
    const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const hours = Math.floor(diffMs / (1000 * 60 * 60));
    const seconds = Math.floor(diffMs / 1000);

    if (tkYears) tkYears.textContent = years.toLocaleString();
    if (tkDays) tkDays.textContent = days.toLocaleString();
    if (tkHours) tkHours.textContent = hours.toLocaleString();
    if (tkSeconds) tkSeconds.textContent = seconds.toLocaleString();
  }

  updateTicker();
  setInterval(updateTicker, 1000);

  // Card Flip interaction on click / touch for mobile support
  document.querySelectorAll('.date-card').forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('flipped');
    });
  });



  /* =========================================
     8. SCROLL REVEAL ANIMATIONS
  ========================================= */
  const revealEls = document.querySelectorAll('.reveal-on-scroll');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => observer.observe(el));

  /* =========================================
     9. ENVELOPE / LETTER
  ========================================= */
  const envelope = document.getElementById('envelope');
  envelope.addEventListener('click', () => {
    envelope.classList.toggle('open');
  });

  const envelopeLetter = envelope.querySelector('.envelope-letter');
  envelopeLetter.addEventListener('click', (e) => {
    e.stopPropagation();
  });

  /* =========================================
     10. LIGHTBOX GALLERY
  ========================================= */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.masonry-item').forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (img) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add('active');
      }
    });
  });

  function closeLightbox() { lightbox.classList.remove('active'); }
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  /* =========================================
     11. MUSIC PLAYER
  ========================================= */
  const musicPlayer = document.getElementById('musicPlayer');
  const musicToggle = document.getElementById('musicToggle');
  const bgAudio = document.getElementById('bgAudio');

  musicToggle.addEventListener('click', () => {
    if (bgAudio.paused) {
      bgAudio.play().catch(() => { });
      musicPlayer.classList.add('playing');
      musicToggle.innerHTML = '<i class="fa-solid fa-pause"></i>';
    } else {
      bgAudio.pause();
      musicPlayer.classList.remove('playing');
      musicToggle.innerHTML = '<i class="fa-solid fa-play"></i>';
    }
  });

  /* =========================================
     12. CONFETTI CANVAS
  ========================================= */
  const confettiCanvas = document.getElementById('confettiCanvas');
  const confettiCtx = confettiCanvas.getContext('2d');
  const fireworksCanvas = document.getElementById('fireworksCanvas');
  const fwCtx = fireworksCanvas.getContext('2d');
  let confettiParticles = [];
  let confettiAnimating = false;

  function resizeCanvases() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
    fireworksCanvas.width = window.innerWidth;
    fireworksCanvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvases);
  resizeCanvases();

  const confettiColors = ['#f4d03f', '#ff6fa5', '#c89bff', '#9bd1ff', '#fff8f0'];

  function launchConfetti(count = 140) {
    for (let i = 0; i < count; i++) {
      confettiParticles.push({
        x: Math.random() * confettiCanvas.width,
        y: -20 - Math.random() * 200,
        size: Math.random() * 8 + 4,
        color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
        speedY: Math.random() * 3 + 2,
        speedX: (Math.random() - 0.5) * 3,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10,
        shape: Math.random() > 0.5 ? 'rect' : 'circle',
        life: 0,
        maxLife: 200 + Math.random() * 100
      });
    }
    if (!confettiAnimating) {
      confettiAnimating = true;
      animateConfetti();
    }
  }

  function animateConfetti() {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiParticles.forEach(p => {
      p.x += p.speedX;
      p.y += p.speedY;
      p.rotation += p.rotationSpeed;
      p.life++;

      confettiCtx.save();
      confettiCtx.translate(p.x, p.y);
      confettiCtx.rotate(p.rotation * Math.PI / 180);
      confettiCtx.fillStyle = p.color;
      confettiCtx.globalAlpha = Math.max(0, 1 - p.life / p.maxLife);
      if (p.shape === 'rect') {
        confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      } else {
        confettiCtx.beginPath();
        confettiCtx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        confettiCtx.fill();
      }
      confettiCtx.restore();
    });

    confettiParticles = confettiParticles.filter(p => p.life < p.maxLife && p.y < confettiCanvas.height + 50);

    if (confettiParticles.length > 0) {
      requestAnimationFrame(animateConfetti);
    } else {
      confettiAnimating = false;
      confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
  }

  /* =========================================
     13. FIREWORKS CANVAS
  ========================================= */
  let fireworkParticles = [];
  let fireworksAnimating = false;

  const fireworkColors = ['#f4d03f', '#ff6fa5', '#c89bff', '#9bd1ff', '#ffffff', '#ffb3cf'];

  function launchFirework(x, y) {
    const color = fireworkColors[Math.floor(Math.random() * fireworkColors.length)];
    const particleCount = 50;
    for (let i = 0; i < particleCount; i++) {
      const angle = (Math.PI * 2 * i) / particleCount;
      const speed = Math.random() * 4 + 2;
      fireworkParticles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color,
        size: Math.random() * 3 + 1.5,
        life: 0,
        maxLife: 60 + Math.random() * 30,
        gravity: 0.06
      });
    }
    if (!fireworksAnimating) {
      fireworksAnimating = true;
      animateFireworks();
    }
  }

  function launchFireworksShow(bursts = 5) {
    for (let i = 0; i < bursts; i++) {
      setTimeout(() => {
        const x = Math.random() * fireworksCanvas.width * 0.8 + fireworksCanvas.width * 0.1;
        const y = Math.random() * fireworksCanvas.height * 0.4 + fireworksCanvas.height * 0.1;
        launchFirework(x, y);
      }, i * 350);
    }
  }

  function animateFireworks() {
    fwCtx.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);
    fireworkParticles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.life++;

      fwCtx.save();
      fwCtx.globalAlpha = Math.max(0, 1 - p.life / p.maxLife);
      fwCtx.fillStyle = p.color;
      fwCtx.shadowColor = p.color;
      fwCtx.shadowBlur = 8;
      fwCtx.beginPath();
      fwCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      fwCtx.fill();
      fwCtx.restore();
    });

    fireworkParticles = fireworkParticles.filter(p => p.life < p.maxLife);

    if (fireworkParticles.length > 0) {
      requestAnimationFrame(animateFireworks);
    } else {
      fireworksAnimating = false;
      fwCtx.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);
    }
  }

  /* =========================================
     14. SURPRISE REVEAL BUTTON
  ========================================= */
  const revealBtn = document.getElementById('revealBtn');
  const surpriseMessage = document.getElementById('surpriseMessage');

  revealBtn.addEventListener('click', () => {
    window.location.href = 'surprise.html';
  });

  /* =========================================
     15. INTERACTIVE CAKE — BLOW CANDLES
  ========================================= */
  const bigCake = document.getElementById('bigCake');
  const blowBtn = document.getElementById('blowBtn');
  const wishMessage = document.getElementById('wishMessage');

  blowBtn.addEventListener('click', () => {
    if (bigCake.classList.contains('blown')) return;
    bigCake.classList.add('blown');
    wishMessage.classList.add('show');
    blowBtn.disabled = true;

    launchConfetti(120);
    launchFireworksShow(4);

    setTimeout(() => {
      const rect = bigCake.getBoundingClientRect();
      launchFirework(rect.left + rect.width / 2, rect.top + rect.height / 2);
    }, 200);
  });

  /* =========================================
     16. SCROLL CUE — SMOOTH SCROLL
  ========================================= */
  document.querySelector('.scroll-cue')?.addEventListener('click', () => {
    document.getElementById('birthday-date')?.scrollIntoView({ behavior: 'smooth' });
  });

  /* =========================================
     17. FOOTER YEAR
  ========================================= */
  document.getElementById('currentYear').textContent = new Date().getFullYear();

  /* =========================================
     18. PERIODIC AMBIENT SPARKLE FIREWORKS
        (subtle, occasional, low frequency)
  ========================================= */
  setInterval(() => {
    if (document.visibilityState === 'visible' && Math.random() < 0.15) {
      const x = Math.random() * fireworksCanvas.width;
      const y = Math.random() * fireworksCanvas.height * 0.5;
      launchFirework(x, y);
    }
  }, 8000);

});
