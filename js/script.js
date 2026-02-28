document.addEventListener("DOMContentLoaded", () => {

  /* ===================================
      COUNTER ANIMATION
  =================================== */
  const counters = document.querySelectorAll(".counter");

  const startCounter = (counter) => {
    const target = +counter.getAttribute("data-target");
    let count = 0;

    const updateCount = () => {
      const increment = target / 120;
      if (count < target) {
        count += increment;
        counter.innerText = Math.ceil(count) + "+";
        requestAnimationFrame(updateCount);
      } else {
        counter.innerText = target + "+";
      }
    };
    updateCount();
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        startCounter(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  counters.forEach(counter => observer.observe(counter));

  /* ===================================
      MOBILE MENU
  =================================== */
  const menuToggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("nav");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      nav.classList.toggle("active");
    });
  }

  /* ===================================
      STICKY HEADER
  =================================== */
  const header = document.querySelector(".header");

  window.addEventListener("scroll", () => {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 50);
    }
  });

  /* ===================================
      WORK FILTER
  =================================== */
  const filterButtons = document.querySelectorAll(".filter-buttons button");
  const workItems = document.querySelectorAll(".work-item");

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.getAttribute("data-filter");
      workItems.forEach(item => {
        item.style.display = (filter === "all" || item.classList.contains(filter)) ? "block" : "none";
      });
    });
  });

  /* ===================================
      SCROLL REVEAL
  =================================== */
  const revealElements = document.querySelectorAll(".section, .card, .service-card, .stats-card, .client-card, .section-title");

  const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.85;
    revealElements.forEach(el => {
      const boxTop = el.getBoundingClientRect().top;
      if (boxTop < triggerBottom) {
        el.classList.add("show");
      }
    });
  };

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();

  /* ===================================
      FABRIC JS
  =================================== */
  const canvasElement = document.getElementById("designCanvas");
  if (canvasElement && typeof fabric !== "undefined") {
    const canvas = new fabric.Canvas("designCanvas");
    window.addText = function () {
      const text = new fabric.Textbox("Your Text Here", {
        left: 50, top: 50, fill: "#000", fontSize: 24
      });
      canvas.add(text);
    };
  }

  /* ===================================
      CYLINDER ROTATION
  =================================== */
  const cylinder = document.getElementById("cylinder");
  if (cylinder) {
    const panels = document.querySelectorAll(".panel");
    const radius = 400;
    const angle = 360 / panels.length;

    panels.forEach((panel, i) => {
      panel.style.transform = `rotateY(${angle * i}deg) translateZ(${radius}px)`;
    });

    let rotation = 0;
    let speed = 0.4;
    let animationFrame;

    function animate() {
      rotation += speed;
      cylinder.style.transform = `rotateY(${rotation}deg)`;
      animationFrame = requestAnimationFrame(animate);
    }
    animate();

    cylinder.addEventListener("mouseenter", () => speed = 0.05);
    cylinder.addEventListener("mouseleave", () => speed = 0.4);

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) cancelAnimationFrame(animationFrame);
      else animate();
    });
  }

  /* ===================================
     UNIVERSAL FORM HANDLER (Master JS)
  =================================== */
  // 1. Define all your 11 Form IDs
  const nexroraForms = [
    'contactForm', 'ledForm', 'digitalForm', 'seoForm', 'hoardingForm',
    'printingForm', 'designForm', 'ecommerceForm', 'eventForm', 'uiuxForm',
    'webDesignForm' 
  ];

  // 2. Loop through the list and attach the logic
  nexroraForms.forEach(id => {
    const form = document.getElementById(id);

    if (form) {
      form.addEventListener("submit", async function (e) {
        e.preventDefault(); // Stop page reload

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerText;
        submitBtn.innerText = "Processing...";
        submitBtn.disabled = true;

        // Collect all data automatically
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        try {
          // --- STEP 1: SEND TO BACKEND DATABASE ---
          const response = await fetch('http://localhost:5000/api/enquiry', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
          });

          if (response.ok) {
            console.log("Success: Data saved to Admin Panel.");
            
            // --- STEP 2: OPEN WHATSAPP REDIRECT ---
            // Flexibly find name and message regardless of exact field name
            let name = data['fullName'] || data['Full Name'] || "New Lead";
            let source = data['sourcePage'] || "Website Inquiry";
            let msg = data['message'] || data['Message'] || "No message provided.";
            
            let whatsappText = `*Nexrora Media Lead*\nSource: ${source}\nName: ${name}\nMessage: ${msg}`;
            window.open(`https://wa.me/918007392979?text=${encodeURIComponent(whatsappText)}`, "_blank");

            alert("Your enquiry has been sent successfully!");
            form.reset();
          } else {
            throw new Error("Server Error");
          }
        } catch (err) {
          console.error("Submission Error:", err);
          alert("Connection Error. Your request could not reach the server, but you can message us directly on WhatsApp.");
        } finally {
          submitBtn.innerText = originalBtnText;
          submitBtn.disabled = false;
        }
      });
    }
  });

});