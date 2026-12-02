document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("intro-open");

  const c = anniversaryContent;
  const setText = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };

  setText("envelopeEyebrow", c.envelope.eyebrow);
  setText("envelopeTitle", c.envelope.title);
  setText("envelopePrompt", c.envelope.prompt);
  setText("letterReveal", c.envelope.reveal);
  setText("skipIntro", c.envelope.skip);
  setText("navBrand", c.navigation.brand);
  setText("heroEyebrow", c.hero.eyebrow);
  setText("heroTitle", c.hero.title);
  setText("heroDescription", c.hero.description);
  setText("scrollText", c.hero.scroll);
  setText("husbandEyebrow", c.husband.eyebrow);
  setText("husbandHeading", c.husband.heading);
  setText("husbandMessage", c.husband.message);
  setText("wifeEyebrow", c.wife.eyebrow);
  setText("wifeHeading", c.wife.heading);
  setText("wifeMessage", c.wife.message);
  setText("coupleEyebrow", c.couple.eyebrow);
  setText("coupleHeading", c.couple.heading);
  setText("coupleMessage", c.couple.message);
  setText("finalEyebrow", c.finalMessage.eyebrow);
  setText("finalHeading", c.finalMessage.heading);
  setText("finalBlessing", c.finalMessage.blessing);
  setText("finalClosing", c.finalMessage.closing);
  setText("finalAnniversary", c.finalMessage.anniversary);
  setText("formEyebrow", c.form.eyebrow);
  setText("formHeading", c.form.heading);
  setText("formDescription", c.form.description);
  setText("categoryLabel", c.form.categoryLabel);
  setText("buttonText", c.form.button);
  setText("formPrivacy", c.form.privacy);
  setText("nameError", c.form.nameError);
  setText("messageError", c.form.messageError);
  setText("footerPrimary", c.footer.primary);
  setText("footerSecondary", c.footer.secondary);
  setText("backToTop", c.footer.backToTop);

  document.getElementById("visitorName").placeholder = c.form.namePlaceholder;
  document.getElementById("visitorMessage").placeholder = c.form.messagePlaceholder;

  const navLinks = document.getElementById("navLinks");
  c.navigation.links.forEach(link => {
    const a = document.createElement("a");
    a.href = link.href;
    a.textContent = link.label;
    navLinks.appendChild(a);
  });

  const category = document.getElementById("messageCategory");
  c.form.categories.forEach(label => {
    const option = document.createElement("option");
    option.value = label;
    option.textContent = label;
    category.appendChild(option);
  });

  let introStarted = false;
  const intro = document.getElementById("intro");
  const envelope = document.getElementById("openEnvelope");
  const main = document.getElementById("mainSite");

  function finishIntro() {
    if (introStarted) return;
    introStarted = true;
    envelope.classList.add("is-open");
    setTimeout(() => {
      intro.classList.add("is-closing");
      document.body.classList.remove("intro-open");
      main.classList.add("is-visible");
      main.setAttribute("aria-hidden", "false");
      setTimeout(() => { intro.style.display = "none"; }, 1000);
    }, 1250);
  }

  envelope.addEventListener("click", finishIntro);
  envelope.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); finishIntro(); }
  });
  document.getElementById("skipIntro").addEventListener("click", event => {
    event.stopPropagation();
    if (introStarted) return;
    introStarted = true;
    intro.classList.add("is-closing");
    document.body.classList.remove("intro-open");
    main.classList.add("is-visible");
    main.setAttribute("aria-hidden", "false");
    setTimeout(() => { intro.style.display = "none"; }, 1000);
  });

  const navbar = document.getElementById("navbar");
  const backToTop = document.getElementById("backToTop");
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 80);
    backToTop.classList.toggle("visible", window.scrollY > 700);
  }, { passive:true });
  backToTop.addEventListener("click", () => window.scrollTo({ top:0, behavior:"smooth" }));

  const menuToggle = document.getElementById("menuToggle");
  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  navLinks.addEventListener("click", event => {
    if (event.target.matches("a")) { navLinks.classList.remove("open"); menuToggle.setAttribute("aria-expanded", "false"); }
  });

  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); } });
  }, { threshold:.12 });
  reveals.forEach(el => observer.observe(el));

  function createParticles(canvasId, count, goldOnly = false) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let particles = [];
    function resize() {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * devicePixelRatio;
      canvas.height = rect.height * devicePixelRatio;
      ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);
      particles = Array.from({length:count}, () => ({ x:Math.random()*rect.width, y:Math.random()*rect.height, r:Math.random()*1.8+.4, vx:(Math.random()-.5)*.12, vy:-Math.random()*.25-.08, alpha:Math.random()*0.7+.2 }));
    }
    function draw() {
      const rect = canvas.getBoundingClientRect();
      ctx.clearRect(0,0,rect.width,rect.height);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.y < -5) p.y = rect.height + 5;
        if (p.x < -5) p.x = rect.width + 5;
        if (p.x > rect.width + 5) p.x = -5;
        ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
        ctx.fillStyle = goldOnly ? `rgba(214,180,119,${p.alpha})` : `rgba(242,221,168,${p.alpha})`;
        ctx.fill();
      });
      requestAnimationFrame(draw);
    }
    resize(); draw();
    window.addEventListener("resize", resize);
  }
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    createParticles("introParticles", 55);
    createParticles("heroParticles", 38, true);
    createParticles("coupleParticles", 42, true);
  }

  const heartContainer = document.getElementById("floatingHearts");
  function addHeart() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = Math.random() > .5 ? "♥" : "✦";
    heart.style.left = Math.random()*100+"%";
    heart.style.animationDuration = (6+Math.random()*5)+"s";
    heart.style.fontSize = (10+Math.random()*10)+"px";
    heartContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 11000);
  }
  setInterval(addHeart, 1800);

  const form = document.getElementById("replyForm");
  form.addEventListener("submit", event => {
    event.preventEvent?.();
    event.preventDefault();
    const name = document.getElementById("visitorName").value.trim();
    const message = document.getElementById("visitorMessage").value.trim();
    const selectedCategory = category.value;
    const nameField = document.getElementById("visitorName").closest(".field");
    const messageField = document.getElementById("visitorMessage").closest(".field");
    let valid = true;

    nameField.classList.remove("invalid");
    messageField.classList.remove("invalid");
    document.getElementById("nameError").textContent = "";
    document.getElementById("messageError").textContent = "";

    if (!name) { nameField.classList.add("invalid"); document.getElementById("nameError").textContent = c.form.nameError; valid = false; }
    if (!message) { messageField.classList.add("invalid"); document.getElementById("messageError").textContent = c.form.messageError; valid = false; }
    if (!valid) return;

    const text = `Hello! I just visited your 6th Wedding Anniversary website.\n\nMy name: ${name}\nMessage category: ${selectedCategory}\n\nMy message:\n${message}\n\nI wish you both a wonderful 6th Wedding Anniversary! ❤️`;
    const url = `https://wa.me/${encodeURIComponent(c.whatsappNumber)}?text=${encodeURIComponent(text)}`;
    document.getElementById("formStatus").textContent = c.form.success;
    window.open(url, "_blank", "noopener,noreferrer");
  });

  let audioContext;
  let oscillator;
  let gain;
  let musicPlaying = false;
  const musicToggle = document.getElementById("musicToggle");
  musicToggle.addEventListener("click", () => {
    if (!musicPlaying) {
      audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
      oscillator = audioContext.createOscillator();
      gain = audioContext.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = 174.61;
      gain.gain.value = 0.018;
      oscillator.connect(gain).connect(audioContext.destination);
      oscillator.start();
      musicPlaying = true;
      musicToggle.classList.add("playing");
      musicToggle.setAttribute("aria-pressed","true");
      musicToggle.setAttribute("aria-label","Turn music off");
      document.getElementById("musicLabel").textContent = "Music On";
    } else {
      gain.gain.exponentialRampToValueAtTime(0.0001,audioContext.currentTime+.5);
      setTimeout(() => { oscillator.stop(); oscillator=null; },500);
      musicPlaying=false;
      musicToggle.classList.remove("playing");
      musicToggle.setAttribute("aria-pressed","false");
      musicToggle.setAttribute("aria-label","Turn music on");
      document.getElementById("musicLabel").textContent = "Music Off";
    }
  });
});
