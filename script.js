document.addEventListener("DOMContentLoaded", () => {
  const mobileMenu = document.getElementById("mobileMenu");
  const hamburger = document.getElementById("hamburger");
  const closeBtn = document.getElementById("closeMenu");
  const mobileLinks = document.querySelectorAll(".mobile-link");
  const header = document.querySelector("header");
  const mobileInner = document.querySelector(".mobile-inner");
  const logo = document.querySelector(".mobile-inner .logo");
  const closeIcon = document.querySelector(".close-btn");
  const menuItems = document.querySelectorAll(".mobile-link");
  const hr = document.querySelector(".mobile-inner hr");
  const socialIcons = document.querySelector(".mobile-inner .d-flex");
  const connectBtn = document.querySelector(".mobile-inner .btn-primary");

  let isMenuOpen = false;

  function openMenu() {
    mobileMenu.classList.add("active");
    hamburger.classList.add("active");
    header.style.display = "none"; // Hide the header to prevent double display
    isMenuOpen = true;

    // GSAP animation for drawer slide up
    gsap.to(mobileInner, {
      duration: 1.5,
      y: 0,
      ease: "power2.out",
      onComplete: () => {
        // Animate elements with staggered delay
        gsap.to([logo, closeIcon], {
          duration: 0.5,
          opacity: 1,
          y: 0,
          ease: "power2.out"
        });

        gsap.to(menuItems, {
          duration: 0.5,
          opacity: 1,
          y: 0,
          ease: "power2.out",
          stagger: 0.1
        });

        gsap.to(hr, {
          duration: 0.5,
          scaleX: 1,
          ease: "power2.out",
          delay: 0.3
        });

        gsap.to(socialIcons, {
          duration: 0.5,
          opacity: 1,
          y: 0,
          ease: "power2.out",
          delay: 0.5
        });

        gsap.to(connectBtn, {
          duration: 0.5,
          opacity: 1,
          y: 0,
          ease: "power2.out",
          delay: 0.6
        });
      }
    });
  }

  function closeMenu() {
    isMenuOpen = false;

    // Reverse animations
    gsap.to([connectBtn, socialIcons, hr, ...menuItems, logo, closeBtn], {
      duration: 0.3,
      opacity: 0,
      y: 20,
      ease: "power2.in",
      stagger: 0.05
    });

    gsap.to(hr, {
      duration: 0.3,
      scaleX: 0,
      ease: "power2.in"
    });

    gsap.to(mobileInner, {
      duration: 0.8,
      y: "100%",
      ease: "power2.in",
      delay: 0.2,
      onComplete: () => {
        mobileMenu.classList.remove("active");
        hamburger.classList.remove("active");
        header.classList.remove("mobile-menu-active");
        header.style.display = "block"; // Show the header back when menu closes
      }
    });
  }

  hamburger.addEventListener("click", () => {
    console.log("Hamburger clicked");
    if (isMenuOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  closeBtn.addEventListener("click", () => {
    closeMenu();
  });

  mobileMenu.addEventListener("click", (e) => {
    if (e.target === mobileMenu) {
      closeMenu();
    }
  });

  mobileLinks.forEach(link => {
    link.addEventListener("click", () => {
      closeMenu();
    });
  });
});
