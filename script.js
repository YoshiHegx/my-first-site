"use strict";

console.log("Furniture Website: JavaScript connected");

const services = document.querySelector(".services");
const servicesButton = document.querySelector("[data-services-button]");
const servicesMenu = document.querySelector("[data-services-menu]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const navigation = document.querySelector(".navigation");
const galleryImages = document.querySelectorAll(".inspiration__image");
const galleryPrevButton = document.querySelector("[data-gallery-prev]");
const galleryNextButton = document.querySelector("[data-gallery-next]");
const rangeTabs = document.querySelectorAll("[data-range-tab]");
const rangeCards = document.querySelectorAll("[data-range-card]");
const faqButtons = document.querySelectorAll("[data-faq-button]");
const cookieOverlay = document.querySelector("[data-cookie-overlay]");
const cookieButtons = document.querySelectorAll("[data-cookie-accept], [data-cookie-decline]");
const signupModal = document.querySelector("[data-signup-modal]");
const signupOpenButtons = document.querySelectorAll("[data-signup-open]");
const signupCloseButtons = document.querySelectorAll("[data-signup-close]");
const signupForm = document.querySelector("[data-signup-form]");
const signupMessage = document.querySelector("[data-signup-message]");

servicesButton.addEventListener("click", () => {
  const willOpen = servicesMenu.hidden;
  servicesMenu.hidden = !willOpen;
  servicesButton.setAttribute("aria-expanded", String(willOpen));
});

document.addEventListener("click", (event) => {
  if (!services.contains(event.target)) {
    servicesMenu.hidden = true;
    servicesButton.setAttribute("aria-expanded", "false");
  }
});

servicesMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    servicesMenu.hidden = true;
    servicesButton.setAttribute("aria-expanded", "false");
  });
});

menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

let galleryIndex = 0;
const galleryTrack = document.querySelector("[data-gallery-track]");
const galleryViewport = document.querySelector(".inspiration__viewport");

function updateGallery() {
  const activeImage = galleryImages[galleryIndex];
  const slideOffset = activeImage.offsetLeft - galleryImages[0].offsetLeft;
  galleryTrack.style.transform = `translateX(-${slideOffset}px)`;
}

updateGallery();
window.addEventListener("resize", updateGallery);

galleryPrevButton.addEventListener("click", () => {
  galleryIndex = (galleryIndex - 1 + galleryImages.length) % galleryImages.length;
  updateGallery();
});

galleryNextButton.addEventListener("click", () => {
  galleryIndex = (galleryIndex + 1) % galleryImages.length;
  updateGallery();
});

const rangeImageSets = {
  dining: [
    ["assets/range-dining-01.jpg", "Dining room with a white table and soft textiles"],
    ["assets/range-dining-02.jpg", "Dining area with decorative shelving"],
    ["assets/range-dining-03.jpg", "Bright kitchen and dining interior"]
  ],
  living: [
    ["assets/range-living-01.jpg", "Neutral living room"],
    ["assets/range-living-02.jpg", "Bright living room with a sofa"],
    ["assets/range-living-03.jpg", "Living room with home accessories"]
  ],
  bedroom: [
    ["assets/range-bedroom-01.jpg", "Warm bedroom corner with natural textures"],
    ["assets/range-bedroom-02.jpg", "Soft neutral bedroom decor"],
    ["assets/range-bedroom-03.jpg", "Bedroom textile decoration"]
  ]
};
const rangeImages = document.querySelectorAll("[data-range-image]");

function updateRange(selectedRoom) {
  const selectedImages = rangeImageSets[selectedRoom];

  rangeImages.forEach((image, index) => {
    image.src = selectedImages[index][0];
    image.alt = selectedImages[index][1];
  });
}

rangeTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const selectedRoom = tab.dataset.rangeTab;

    rangeTabs.forEach((item) => {
      const isActive = item === tab;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });

    updateRange(selectedRoom);
  });
});

faqButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const answer = button.nextElementSibling;
    const willOpen = answer.hidden;

    faqButtons.forEach((otherButton) => {
      if (otherButton === button) return;

      const otherAnswer = otherButton.nextElementSibling;
      if (otherAnswer) {
        otherAnswer.hidden = true;
      }
      otherButton.setAttribute("aria-expanded", "false");

      const otherIcon = otherButton.querySelector("span");
      if (otherIcon) {
        otherIcon.textContent = "+";
      }
    });
    answer.hidden = !willOpen;
    button.setAttribute("aria-expanded", String(willOpen));
    button.querySelector("span").textContent = willOpen ? "−" : "+";
  });
});

let cookieChoice = "";

cookieOverlay.hidden = Boolean(cookieChoice);

cookieButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const choice = button.hasAttribute("data-cookie-accept") ? "accepted" : "declined";
    cookieOverlay.hidden = true;
  });
});

function openSignupModal() {
  signupModal.hidden = false;
  signupMessage.textContent = "";
  signupMessage.classList.remove("is-error", "is-success");
  document.body.classList.add("page--modal-open");
}

function closeSignupModal() {
  signupModal.hidden = true;
  document.body.classList.remove("page--modal-open");
}

signupOpenButtons.forEach((button) => {
  button.addEventListener("click", openSignupModal);
});

signupCloseButtons.forEach((button) => {
  button.addEventListener("click", closeSignupModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !signupModal.hidden) {
    closeSignupModal();
  }

  if (event.key === "Escape" && !servicesMenu.hidden) {
    servicesMenu.hidden = true;
    servicesButton.setAttribute("aria-expanded", "false");
  }
});

signupForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const email = signupForm.elements.email.value.trim();
  const password = signupForm.elements.password.value.trim();
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isPasswordValid = password.length >= 6;

  signupMessage.classList.remove("is-error", "is-success");

  if (!email || !password) {
    signupMessage.textContent = "Please fill in both fields.";
    signupMessage.classList.add("is-error");
    return;
  }

  if (!isEmailValid) {
    signupMessage.textContent = "Please enter a valid email address.";
    signupMessage.classList.add("is-error");
    return;
  }

  if (!isPasswordValid) {
    signupMessage.textContent = "Password must contain at least 6 characters.";
    signupMessage.classList.add("is-error");
    return;
  }

  signupMessage.textContent = "Thank you for signing up!";
  signupMessage.classList.add("is-success");
  signupForm.reset();
});
