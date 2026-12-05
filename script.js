
// ==========================================
// SAY NO TO PLASTIC
// Main JavaScript Functionality
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

  // ========================================
  // 1. NAVIGATION
  // ========================================

  const navbar = document.getElementById("navbar");
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll("#navMenu a");

  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });


  // ========================================
  // 2. SCROLL EFFECTS
  // ========================================

  const progressBar = document.getElementById("progressBar");
  const backToTop = document.getElementById("backToTop");

  function handleScroll() {

    const scrollTop = window.scrollY;
    const documentHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress =
      documentHeight > 0 ? (scrollTop / documentHeight) * 100 : 0;

    progressBar.style.width = progress + "%";

    navbar.classList.toggle("scrolled", scrollTop > 50);

    backToTop.classList.toggle("visible", scrollTop > 500);
  }

  window.addEventListener("scroll", handleScroll, { passive: true });

  handleScroll();

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });


  // ========================================
  // 3. SCROLL REVEAL ANIMATIONS
  // ========================================

  const revealElements = document.querySelectorAll(".reveal");

  const prefersReducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if ("IntersectionObserver" in window && !prefersReducedMotion) {

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);
          }

        });

      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

  } else {

    revealElements.forEach(element => {
      element.classList.add("visible");
    });

  }


  // ========================================
  // 4. ANIMATED STATISTICS
  // ========================================

  const counters = document.querySelectorAll(".counter");

  function animateCounter(counter) {

    const target = Number(counter.dataset.target);

    const duration = 1600;
    const startTime = performance.now();

    function updateCounter(currentTime) {

      const progress = Math.min(
        (currentTime - startTime) / duration,
        1
      );

      const easedProgress = 1 - Math.pow(1 - progress, 3);

      const currentValue = Math.floor(
        target * easedProgress
      );

      counter.textContent = currentValue.toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target.toLocaleString();
      }

    }

    requestAnimationFrame(updateCounter);
  }

  if ("IntersectionObserver" in window && !prefersReducedMotion) {

    const counterObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            animateCounter(entry.target);

            observer.unobserve(entry.target);
          }

        });

      },
      { threshold: 0.5 }
    );

    counters.forEach(counter => {
      counterObserver.observe(counter);
    });

  } else {

    counters.forEach(counter => {
      counter.textContent = Number(
        counter.dataset.target
      ).toLocaleString();
    });

  }


  // ========================================
  // 5. PLASTIC USAGE CALCULATOR
  // ========================================

  const calculateBtn = document.getElementById("calculateBtn");
  const resetBtn = document.getElementById("resetBtn");
  const results = document.getElementById("results");

  const bottlesInput = document.getElementById("bottles");
  const bagsInput = document.getElementById("bags");
  const cupsInput = document.getElementById("cups");
  const wrappersInput = document.getElementById("wrappers");

  const weeklyOutput = document.getElementById("weekly");
  const monthlyOutput = document.getElementById("monthly");
  const yearlyOutput = document.getElementById("yearly");

  const inputs = [
    bottlesInput,
    bagsInput,
    cupsInput,
    wrappersInput
  ];

  function getDailyUsage() {

    let total = 0;

    for (const input of inputs) {

      const value = input.value.trim();

      if (value === "") {
        return null;
      }

      const number = Number(value);

      if (
        !Number.isFinite(number) ||
        number < 0 ||
        number > 1000
      ) {
        return null;
      }

      total += number;
    }

    return total;
  }

  function calculateUsage() {

    const dailyUsage = getDailyUsage();

    if (dailyUsage === null) {

      alert(
        "Please enter valid numbers between 0 and 1000 in every field."
      );

      return;
    }

    const weekly = dailyUsage * 7;
    const monthly = dailyUsage * 30;
    const yearly = dailyUsage * 365;

    weeklyOutput.textContent =
      weekly.toLocaleString() + " items";

    monthlyOutput.textContent =
      monthly.toLocaleString() + " items";

    yearlyOutput.textContent =
      yearly.toLocaleString() + " items";

    results.classList.add("show");

  }

  calculateBtn.addEventListener("click", calculateUsage);

  resetBtn.addEventListener("click", () => {

    bottlesInput.value = 1;
    bagsInput.value = 1;
    cupsInput.value = 1;
    wrappersInput.value = 2;

    weeklyOutput.textContent = "0";
    monthlyOutput.textContent = "0";
    yearlyOutput.textContent = "0";

    results.classList.remove("show");

  });


  // ========================================
  // 6. FLOATING HERO PARTICLES
  // ========================================

  const particlesContainer =
    document.getElementById("particles");

  if (!prefersReducedMotion) {

    for (let i = 0; i < 35; i++) {

      const particle = document.createElement("span");

      particle.classList.add("particle");

      particle.style.left =
        Math.random() * 100 + "%";

      particle.style.animationDuration =
        (Math.random() * 12 + 8) + "s";

      particle.style.animationDelay =
        (Math.random() * 10) + "s";

      particle.style.opacity =
        Math.random() * 0.7;

      particle.style.width =
        (Math.random() * 4 + 2) + "px";

      particle.style.height =
        particle.style.width;

      particlesContainer.appendChild(particle);

    }

  }


  // ========================================
  // 7. ROTATING ENVIRONMENTAL QUOTES
  // ========================================

  const quotes = [
    "Protect what you love.",
    "Choose a reusable future.",
    "Be part of the solution.",
    "One planet. One responsibility.",
    "Small choices. Big impact.",
    "The future is in our hands."
  ];

  const quoteText = document.getElementById("quoteText");
  const quoteDots = document.getElementById("quoteDots");

  let currentQuote = 0;

  quotes.forEach((quote, index) => {

    const dot = document.createElement("button");

    dot.classList.add("quote-dot");

    dot.setAttribute("aria-label", "Show awareness message " + (index + 1));

    dot.addEventListener("click", () => {
      showQuote(index);
    });

    quoteDots.appendChild(dot);

  });

  function showQuote(index) {

    currentQuote = index;

    quoteText.style.opacity = "0";

    setTimeout(() => {

      quoteText.textContent = quotes[currentQuote];

      quoteText.style.opacity = "1";

    }, 200);

    document.querySelectorAll(".quote-dot").forEach(
      (dot, dotIndex) => {

        dot.classList.toggle(
          "active",
          dotIndex === currentQuote
        );

      }
    );

  }

  showQuote(0);

  if (!prefersReducedMotion) {

    setInterval(() => {

      currentQuote = (currentQuote + 1) % quotes.length;

      showQuote(currentQuote);

    }, 4000);

  }


  // ========================================
  // 8. ENVIRONMENTAL PLEDGE BUTTON
  // ========================================

  const pledgeBtn = document.getElementById("pledgeBtn");
  const pledgeMessage = document.getElementById("pledgeMessage");

  pledgeBtn.addEventListener("click", () => {

    pledgeMessage.textContent =
      "🌱 Thank you for choosing a plastic-reduced future!";

    pledgeBtn.textContent = "✓ PLEDGE MADE";

    pledgeBtn.disabled = true;

    pledgeBtn.style.opacity = "0.8";

    pledgeBtn.style.cursor = "default";

  });


  // ========================================
  // 9. ACTIVE NAVIGATION INDICATOR
  // ========================================

  const sections = document.querySelectorAll(
    "main section[id]"
  );

  if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            navLinks.forEach(link => {

              const isActive =
                link.getAttribute("href") ===
                "#" + entry.target.id;

              link.classList.toggle("active", isActive);

            });

          }

        });

      },
      {
        rootMargin: "-35% 0px -55% 0px"
      }
    );

    sections.forEach(section => {
      sectionObserver.observe(section);
    });

  }


  // ========================================
  // 10. CLOSE MOBILE MENU WITH ESCAPE
  // ========================================

  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

      navMenu.classList.remove("open");

      menuToggle.setAttribute("aria-expanded", "false");

      menuToggle.textContent = "☰";

    }

  });


  // ========================================
  // 11. IMAGE LOADING OPTIMIZATION
  // ========================================

  document.querySelectorAll(".impact-card").forEach(card => {

    card.style.backgroundRepeat = "no-repeat";

  });


  // ========================================
  // 12. CONSOLE MESSAGE
  // ========================================

  console.log(
    "%c SAY NO TO PLASTIC 🌍 ",
    "background:#062b3d;color:#65d294;font-size:20px;padding:12px;"
  );

  console.log(
    "Our Planet Is Not Disposable. Be part of the change!"
  );

});
