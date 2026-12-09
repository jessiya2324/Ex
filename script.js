const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.classList.add("js");

if (!reducedMotion) {
  const preloader = document.createElement("div");
  preloader.className = "page-preloader";
  preloader.setAttribute("role", "status");
  preloader.setAttribute("aria-label", "Loading 50 Bucks Cafe");

  const preloaderLogo = document.createElement("img");
  preloaderLogo.src = "./assets/images/logo.png";
  preloaderLogo.alt = "";
  preloader.append(preloaderLogo);
  document.body.prepend(preloader);
  document.documentElement.classList.add("is-loading");

  let preloaderFinished = false;
  const finishPreloader = () => {
    if (preloaderFinished) return;
    preloaderFinished = true;
    document.documentElement.classList.remove("is-loading");
    preloader.classList.add("is-done");
    window.setTimeout(() => preloader.remove(), 500);
  };

  if (document.readyState === "complete") {
    finishPreloader();
  } else {
    window.addEventListener("load", finishPreloader, { once: true });
    window.setTimeout(finishPreloader, 1400);
  }
}

const storyVideo = document.querySelector(".story-video");
if (storyVideo instanceof HTMLVideoElement && reducedMotion) {
  storyVideo.pause();
  storyVideo.removeAttribute("autoplay");
}

const menuToggle = document.querySelector(".nav-toggle");
const navigation = document.querySelector("#primary-nav");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    menuToggle.setAttribute("aria-label", expanded ? "Open mobile menu" : "Close mobile menu");
    navigation.classList.toggle("is-open", !expanded);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open mobile menu");
      navigation.classList.remove("is-open");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open mobile menu");
      navigation.classList.remove("is-open");
    }
  });
}

const revealCandidates = document.querySelectorAll(
  "main h1, main h2, main h3, main p, main img, main article, main figure, main button, " +
  "main .category-row, main .popular-row, main .popular-feature, main .experience-stat, main .contact-detail, " +
  "main .about-highlights > div, main .newsletter-form, .site-footer .footer-main > div"
);
revealCandidates.forEach((element) => {
  if (element.closest(".reveal, .reveal-image")) return;
  if (element instanceof HTMLImageElement) {
    element.classList.add("reveal-image");
  } else {
    element.classList.add("reveal");
    if (element.matches("h1, h2, h3")) element.classList.add("reveal-heading");
    if (element.matches("p")) element.classList.add("reveal-copy");
  }
});

document.querySelectorAll("main .popular-card, main .journal-card, main .related-article, main .gallery-item, main .popular-feature, main .category-row, main .popular-row")
  .forEach((card) => card.classList.add("reveal-card"));

document.querySelectorAll("main section").forEach((section) => {
  if (!section.matches(".reveal, .reveal-image") && !section.querySelector(".reveal, .reveal-image")) {
    section.classList.add("reveal");
  }
});

const revealElements = document.querySelectorAll(".reveal, .reveal-image");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

if (!reducedMotion && window.matchMedia("(min-width: 821px)").matches && document.querySelector(".story-video, .delivery-section")) {
  const loadScript = (source) => new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = source;
    script.async = true;
    script.onload = resolve;
    script.onerror = () => reject(new Error(`Unable to load animation library: ${source}`));
    document.head.append(script);
  });

  loadScript("https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js")
    .then(() => loadScript("https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"))
    .then(() => {
      if (!window.gsap || !window.ScrollTrigger) {
        throw new Error("GSAP ScrollTrigger did not initialize.");
      }

      window.gsap.registerPlugin(window.ScrollTrigger);
      document.querySelectorAll(".story-video").forEach((video) => {
        window.gsap.fromTo(video, { yPercent: 5 }, {
          yPercent: -5,
          ease: "none",
          scrollTrigger: {
            trigger: video.parentElement,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6
          }
        });
      });

      const deliverySection = document.querySelector(".delivery-section");
      if (deliverySection) {
        const phones = Array.from(deliverySection.querySelectorAll(".delivery-phone"));
        const phoneStage = deliverySection.querySelector(".delivery-phone-stage");
        const orbit = deliverySection.querySelector(".delivery-phone-orbit");
        const [leftPhone, rightPhone] = phones;

        document.documentElement.classList.add("gsap-ready");
        window.gsap.fromTo(phones, {
          autoAlpha: 0,
          y: 34,
          scale: .9
        }, {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 1.15,
          stagger: .16,
          ease: "power3.out",
          scrollTrigger: {
            trigger: deliverySection,
            start: "top 75%",
            once: true
          },
          onComplete: () => {
            window.gsap.to(leftPhone, {
              y: -10,
              rotationX: 1,
              rotationY: 3,
              rotationZ: 1.5,
              duration: 4.8,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut"
            });
            window.gsap.to(rightPhone, {
              y: -13,
              rotationX: -1,
              rotationY: -3,
              rotationZ: -1.5,
              duration: 5.4,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              delay: .35
            });
          }
        });

        if (phoneStage) {
          window.gsap.to(phoneStage, {
            yPercent: -3,
            ease: "none",
            scrollTrigger: {
              trigger: deliverySection,
              start: "top bottom",
              end: "bottom top",
              scrub: .7
            }
          });
        }

        if (orbit) {
          window.gsap.to(orbit, {
            rotation: 360,
            duration: 36,
            repeat: -1,
            ease: "none"
          });
        }
      }
    })
    .catch((error) => {
      console.warn("GSAP enhancement unavailable; CSS animations remain active.", error);
    });
}

const countElements = document.querySelectorAll("[data-count-target]");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const countObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const element = entry.target;
      const target = Number(element.dataset.countTarget);
      const suffix = element.dataset.countSuffix || "";
      const startTime = performance.now();
      const duration = 1500;
      observer.unobserve(element);
      element.textContent = `0${suffix}`;

      const updateCount = (currentTime) => {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        element.textContent = `${Math.round(target * easedProgress)}${suffix}`;
        if (progress < 1) window.requestAnimationFrame(updateCount);
      };

      window.requestAnimationFrame(updateCount);
    });
  }, { threshold: 0.6 });

  countElements.forEach((element) => countObserver.observe(element));
}

document.querySelectorAll("[data-review-carousel]").forEach((carousel) => {
  const slides = Array.from(carousel.querySelectorAll("[data-review-slide]"));
  const controls = carousel.nextElementSibling;
  const status = controls?.querySelector("[data-review-status]");
  const indicators = controls ? Array.from(controls.querySelectorAll("[data-review-goto]")) : [];
  if (slides.length < 2 || !controls) return;

  let activeIndex = Math.max(0, slides.findIndex((slide) => slide.hasAttribute("data-active")));

  const showSlide = (index) => {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const active = slideIndex === activeIndex;
      slide.hidden = !active;
      slide.setAttribute("aria-hidden", String(!active));
      slide.classList.toggle("is-active", active);
    });
    indicators.forEach((indicator, indicatorIndex) => {
      if (indicatorIndex === activeIndex) {
        indicator.setAttribute("aria-current", "true");
      } else {
        indicator.removeAttribute("aria-current");
      }
    });
    if (status) status.textContent = `${activeIndex + 1} / ${slides.length}`;
  };

  carousel.classList.add("is-ready");
  showSlide(activeIndex);
  controls.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest("[data-review-step]");
    if (button instanceof HTMLButtonElement) {
      showSlide(activeIndex + (button.dataset.reviewStep === "next" ? 1 : -1));
      return;
    }

    const indicator = event.target.closest("[data-review-goto]");
    if (!(indicator instanceof HTMLButtonElement)) return;
    const targetIndex = Number(indicator.dataset.reviewGoto);
    if (Number.isInteger(targetIndex) && targetIndex >= 0 && targetIndex < slides.length) {
      showSlide(targetIndex);
    }
  });
});

const blogArticlePage = document.querySelector("[data-blog-article]");
if (blogArticlePage instanceof HTMLElement) {
  const blogArticles = {
    pumpkin: {
      title: "Pumpkin-Flavored Item Coming to Trader Joe’s",
      excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus viverra orci sed…",
      image: "./assets/images/pasta.png",
      imageAlt: "Pasta With Tomato Sauce"
    },
    "taco-packets": {
      title: "You Can Finally Recycle Your Used Taco Bell Packets",
      excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      image: "./assets/images/chicken.png",
      imageAlt: "Pasta With Tomato Sauce"
    },
    "pasta-uk": {
      title: "Italy Alleges the U.S. Could Be Sending Pasta to U.K.",
      excerpt: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      image: "./assets/images/sandwich.png",
      imageAlt: ""
    }
  };
  const articleKey = new URLSearchParams(window.location.search).get("article");
  const article = articleKey && Object.prototype.hasOwnProperty.call(blogArticles, articleKey)
    ? blogArticles[articleKey]
    : undefined;
  const title = blogArticlePage.querySelector("[data-article-title]");
  const excerpt = blogArticlePage.querySelector("[data-article-excerpt]");
  const image = blogArticlePage.querySelector("[data-article-image]");
  const errorMessage = document.querySelector("[data-article-error]");
  const relatedArticles = document.querySelectorAll("[data-related-article]");

  if (article && title instanceof HTMLElement && excerpt instanceof HTMLElement && image instanceof HTMLImageElement) {
    title.textContent = article.title;
    excerpt.textContent = article.excerpt;
    image.src = article.image;
    image.alt = article.imageAlt;
    blogArticlePage.hidden = false;
    relatedArticles.forEach((relatedArticle) => {
      relatedArticle.hidden = relatedArticle.getAttribute("data-related-article") === articleKey;
    });
    document.title = `${article.title} | 50 Bucks Cafe`;
  } else if (errorMessage instanceof HTMLElement) {
    errorMessage.hidden = false;
  }
}

const lightbox = document.querySelector(".lightbox");
if (lightbox instanceof HTMLDialogElement) {
  const lightboxImage = lightbox.querySelector("img");
  document.querySelectorAll("[data-lightbox]").forEach((button) => {
    button.addEventListener("click", () => {
      const image = button.querySelector("img");
      if (image && lightboxImage) {
        lightboxImage.src = image.currentSrc || image.src;
        lightboxImage.alt = image.alt;
        lightbox.showModal();
      }
    });
  });

  lightbox.querySelector(".lightbox-close")?.addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("keydown", (event) => {
    if (event.key === "Escape") lightbox.close();
  });
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
}

const contactForm = document.querySelector(".contact-form");
if (contactForm instanceof HTMLFormElement) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    if (formData.get("honeypot-696")) return;

    const formStatus = contactForm.querySelector(".form-status");
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const siteHost = window.location.hostname === "50buckscafe.com" || window.location.hostname.endsWith(".50buckscafe.com");

    if (!siteHost) {
      const body = [
        `Name: ${formData.get("text-413") || ""}`,
        `Email: ${formData.get("email-762") || ""}`,
        `Phone: ${formData.get("tel-879") || ""}`,
        "",
        String(formData.get("textarea-38") || "")
      ].join("\n");
      window.location.href = `mailto:proprietor@50buckscafe.com?subject=${encodeURIComponent(String(formData.get("text-489") || ""))}&body=${encodeURIComponent(body)}`;
      return;
    }

    if (submitButton instanceof HTMLButtonElement) submitButton.disabled = true;
    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" }
      });
      const result = await response.json();
      if (!response.ok || !result || typeof result.message !== "string") {
        throw new Error(`Contact form request failed (${response.status}).`);
      }

      formStatus.textContent = result.message;
      if (result.status === "mail_sent") contactForm.reset();
    } catch (error) {
      console.error("Contact form submission failed:", error);
      formStatus.textContent = "Your message could not be sent. Please email proprietor@50buckscafe.com or try again.";
    } finally {
      if (submitButton instanceof HTMLButtonElement) submitButton.disabled = false;
    }
  });
}
