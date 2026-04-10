// ==========================================
// 1. CINEMATIC PRELOADER
// ==========================================
window.addEventListener("load", () => {
  setTimeout(() => {
    const preloader = document.getElementById("preloader");
    if (preloader) {
      preloader.style.opacity = "0";
      preloader.style.visibility = "hidden";
    }
    // Force scroll to top so animations trigger correctly
    window.scrollTo(0, 0);
  }, 2200);
});

// ==========================================
// 2. GLOBAL MOUSE EVENTS (Cursor, Glow, Parallax)
// ==========================================
const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");
const ambientGlow = document.querySelector(".ambient-glow");
const heroBgText = document.querySelector(".parallax-bg");

window.addEventListener("mousemove", (e) => {
  const posX = e.clientX;
  const posY = e.clientY;

  // A. Custom Magnetic Cursor
  if (cursorDot) {
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;
  }
  if (cursorOutline) {
    cursorOutline.animate(
      {
        left: `${posX}px`,
        top: `${posY}px`,
      },
      { duration: 150, fill: "forwards" },
    );
  }

  // B. Ambient Flashlight Glow
  if (ambientGlow) {
    ambientGlow.style.left = `${posX}px`;
    ambientGlow.style.top = `${posY}px`;
  }

  // C. Hero Text Parallax Effect
  if (heroBgText) {
    const x = (window.innerWidth - e.pageX * 2) / 90;
    const y = (window.innerHeight - e.pageY * 2) / 90;
    heroBgText.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
  }
});

// ==========================================
// 3. MAGNETIC HOVER STATES
// ==========================================
// Expands the custom cursor when hovering over clickable items
const magneticElements = document.querySelectorAll(
  "a, button, .magnetic, .card, .grid-card, .hotspot",
);

magneticElements.forEach((el) => {
  el.addEventListener("mouseenter", () =>
    document.body.classList.add("cursor-hover"),
  );
  el.addEventListener("mouseleave", () =>
    document.body.classList.remove("cursor-hover"),
  );
});

// ==========================================
// 4. LIVE MECHANICAL UI CLOCK
// ==========================================
const hourHand = document.querySelector(".hour-hand");
const minHand = document.querySelector(".min-hand");
const secondHand = document.querySelector(".second-hand");

function setTime() {
  if (!hourHand || !minHand || !secondHand) return;

  const now = new Date();

  const seconds = now.getSeconds();
  const secondsDegrees = (seconds / 60) * 360;
  secondHand.style.transform = `translateX(-50%) rotate(${secondsDegrees}deg)`;

  const mins = now.getMinutes();
  const minsDegrees = (mins / 60) * 360 + (seconds / 60) * 6;
  minHand.style.transform = `translateX(-50%) rotate(${minsDegrees}deg)`;

  const hours = now.getHours();
  const hoursDegrees = (hours / 12) * 360 + (mins / 60) * 30;
  hourHand.style.transform = `translateX(-50%) rotate(${hoursDegrees}deg)`;
}

setInterval(setTime, 1000);
setTime(); // Run immediately on load

// ==========================================
// 5. SMART NAVBAR & SCROLL PROGRESS
// ==========================================
const navbar = document.getElementById("navbar");
const progressBar = document.querySelector(".scroll-progress");
let lastScrollTop = 0;

window.addEventListener(
  "scroll",
  () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // Calculate Scroll Progress
    let scrollHeight =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;
    let progress = (scrollTop / scrollHeight) * 100;
    if (progressBar) progressBar.style.width = progress + "%";

    // Smart Hide/Show Logic
    if (scrollTop > 80) {
      navbar.classList.add("scrolled");

      if (scrollTop > lastScrollTop) {
        // Scrolling down - hide navbar
        navbar.style.transform = "translateY(-100%)";
      } else {
        // Scrolling up - show navbar
        navbar.style.transform = "translateY(0)";
      }
    } else {
      // At the absolute top
      navbar.classList.remove("scrolled");
      navbar.style.transform = "translateY(0)";
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
  },
  { passive: true },
);

// ==========================================
// 6. MOBILE HAMBURGER MENU
// ==========================================
const hamburger = document.getElementById("hamburger");
const navlinks = document.getElementById("navlinks");
const links = document.querySelectorAll(".navlinks li a");

if (hamburger && navlinks) {
  hamburger.addEventListener("click", () => {
    navlinks.classList.toggle("navlinks-active");
    hamburger.classList.toggle("toggle");
  });
}

links.forEach((link) => {
  link.addEventListener("click", () => {
    navlinks.classList.remove("navlinks-active");
    hamburger.classList.remove("toggle");
  });
});

// ==========================================
// 7. 3D TILT CARDS
// ==========================================
const tiltCards = document.querySelectorAll(".tilt-card");

tiltCards.forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Limits rotation to 15 degrees max
    const rotateX = ((y - centerY) / centerY) * -15;
    const rotateY = ((x - centerX) / centerX) * 15;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  });

  card.addEventListener("mouseleave", () => {
    // Reset smoothly
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  });
});

// ==========================================
// 8. SCROLL REVEAL ANIMATIONS (Intersection Observer)
// ==========================================
const revealElements = document.querySelectorAll(".reveal");

const revealOptions = {
  threshold: 0.15, // Triggers when 15% of the element is visible
  rootMargin: "0px 0px -50px 0px", // Triggers slightly before it enters the viewport
};

const revealOnScroll = new IntersectionObserver(function (entries, observer) {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;

    entry.target.classList.add("active");
    observer.unobserve(entry.target); // Stop observing once it has animated
  });
}, revealOptions);

revealElements.forEach((el) => revealOnScroll.observe(el));

// ==========================================
// 9. HORIZONTAL SCROLL GALLERY (The Vault)
// ==========================================
const scrollSection = document.querySelector(".section-horizontal");
const track = document.querySelector(".horizontal-track");
const vaultIntro = document.querySelector(".vault-intro");

if (scrollSection && track) {
  window.addEventListener(
    "scroll",
    () => {
      const rect = scrollSection.getBoundingClientRect();
      const maxTranslate = track.scrollWidth - window.innerWidth;

      // 1. If we are currently scrolling INSIDE the pinned section
      if (rect.top <= 0 && rect.bottom >= window.innerHeight) {
        const scrollProgress =
          Math.abs(rect.top) / (rect.height - window.innerHeight);
        track.style.transform = `translateX(-${scrollProgress * maxTranslate}px)`;

        if (vaultIntro) {
          vaultIntro.style.opacity = 1 - scrollProgress * 4;
        }
      }
      // 2. If we scrolled completely ABOVE the section
      else if (rect.top > 0) {
        track.style.transform = `translateX(0px)`;
        if (vaultIntro) vaultIntro.style.opacity = 1;
      }
      // 3. If we scrolled completely PAST the section
      else if (rect.bottom < window.innerHeight) {
        track.style.transform = `translateX(-${maxTranslate}px)`;
        if (vaultIntro) vaultIntro.style.opacity = 0;
      }
    },
    { passive: true },
  );
}

// ==========================================
// 10. EDITORIAL SPLIT-SCROLL (Heritage Text Swap)
// ==========================================
const heritageCards = document.querySelectorAll(".heritage-card");
const stickyContent = document.querySelector(".sticky-content");
const heritageSubtitle = document.getElementById("heritage-subtitle");
const heritageTitle = document.getElementById("heritage-title");
const heritageDesc = document.getElementById("heritage-desc");

if (heritageCards.length > 0 && stickyContent) {
  // Configure observer to trigger when a card reaches the middle 40% of the screen
  const heritageOptions = {
    root: null,
    rootMargin: "-40% 0px -40% 0px",
    threshold: 0,
  };

  const heritageObserver = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // 1. Get the data from the image card that just scrolled into view
        const newSubtitle = entry.target.getAttribute("data-subtitle");
        const newTitle = entry.target.getAttribute("data-title");
        const newDesc = entry.target.getAttribute("data-desc");

        // 2. Add fade-out class to hide current text
        stickyContent.classList.add("fade-out");

        // 3. Wait for the fade-out transition, then swap text and fade back in
        setTimeout(() => {
          heritageSubtitle.textContent = newSubtitle;
          heritageTitle.textContent = newTitle;
          heritageDesc.textContent = newDesc;

          stickyContent.classList.remove("fade-out");
        }, 400); // 400ms matches the CSS transition time
      }
    });
  }, heritageOptions);

  heritageCards.forEach((card) => {
    heritageObserver.observe(card);
  });
}

// ==========================================
// 11. THE MASTER'S LOUPE (Interactive Magnifier)
// ==========================================
const loupeWrapper = document.querySelector(".loupe-image-wrapper");
const loupeLens = document.getElementById("loupe-lens");
const loupeTarget = document.getElementById("loupe-target");

if (loupeWrapper && loupeLens && loupeTarget) {
  // How much to magnify the image (2.5x zoom)
  const zoomLevel = 2.5;

  loupeWrapper.addEventListener("mousemove", (e) => {
    // Get the exact dimensions and position of the image wrapper
    const rect = loupeWrapper.getBoundingClientRect();

    // Calculate mouse X and Y relative to the top-left of the wrapper
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // 1. Move the lens to follow the mouse (centered on the cursor)
    loupeLens.style.left = `${x - loupeLens.offsetWidth / 2}px`;
    loupeLens.style.top = `${y - loupeLens.offsetHeight / 2}px`;

    // 2. Set the background image of the lens to match the target image
    loupeLens.style.backgroundImage = `url('${loupeTarget.src}')`;

    // 3. Scale up the background image inside the lens by the zoom level
    loupeLens.style.backgroundSize = `${loupeTarget.width * zoomLevel}px ${loupeTarget.height * zoomLevel}px`;

    // 4. Shift the background image position so the center of the lens
    // matches the exact spot the mouse is hovering over
    const bgX = x * zoomLevel - loupeLens.offsetWidth / 2;
    const bgY = y * zoomLevel - loupeLens.offsetHeight / 2;

    loupeLens.style.backgroundPosition = `-${bgX}px -${bgY}px`;
  });

  // Hide our global custom cursor when using the loupe
  loupeWrapper.addEventListener("mouseenter", () => {
    if (document.querySelector(".cursor-dot"))
      document.querySelector(".cursor-dot").style.opacity = "0";
    if (document.querySelector(".cursor-outline"))
      document.querySelector(".cursor-outline").style.opacity = "0";
  });

  loupeWrapper.addEventListener("mouseleave", () => {
    if (document.querySelector(".cursor-dot"))
      document.querySelector(".cursor-dot").style.opacity = "1";
    if (document.querySelector(".cursor-outline"))
      document.querySelector(".cursor-outline").style.opacity = "1";
  });
}

// ==========================================
// 12. LUMINESCENCE REVEAL (Image Compare Slider)
// ==========================================
const lumeWrapper = document.querySelector('.lume-slider-wrapper');

if (lumeWrapper) {
    let isDragging = false;

    // Helper function to update the slider position
    const updateSlider = (e) => {
        if (!isDragging) return;
        
        const rect = lumeWrapper.getBoundingClientRect();
        // Support for both mouse and touch events
        const clientX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
        
        // Calculate percentage (0 to 100)
        let xPos = ((clientX - rect.left) / rect.width) * 100;
        
        // Clamp the values so the handle doesn't go off screen
        if (xPos < 0) xPos = 0;
        if (xPos > 100) xPos = 100;

        // Update the CSS variable that controls the clip-path and handle position
        lumeWrapper.style.setProperty('--exposure', `${xPos}%`);
    };

    // Mouse Events
    lumeWrapper.addEventListener('mousedown', () => isDragging = true);
    window.addEventListener('mouseup', () => isDragging = false);
    window.addEventListener('mousemove', updateSlider);

    // Touch Events (for mobile)
    lumeWrapper.addEventListener('touchstart', () => isDragging = true);
    window.addEventListener('touchend', () => isDragging = false);
    window.addEventListener('touchmove', updateSlider);

    // Hide the custom global cursor when dragging this slider for better UX
    lumeWrapper.addEventListener('mouseenter', () => {
        if(document.querySelector('.cursor-dot')) document.querySelector('.cursor-dot').style.opacity = '0';
        if(document.querySelector('.cursor-outline')) document.querySelector('.cursor-outline').style.opacity = '0';
    });
    
    lumeWrapper.addEventListener('mouseleave', () => {
        if(document.querySelector('.cursor-dot')) document.querySelector('.cursor-dot').style.opacity = '1';
        if(document.querySelector('.cursor-outline')) document.querySelector('.cursor-outline').style.opacity = '1';
        isDragging = false;
    });
}