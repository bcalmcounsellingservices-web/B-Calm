// B Calm Counselling Services - site interactions
document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const founderPhoto = document.querySelector(".founder-photo img");
  if (founderPhoto) {
    const showFounderPhoto = () => founderPhoto.closest(".founder-photo").classList.add("has-photo");
    if (founderPhoto.complete && founderPhoto.naturalWidth > 0) {
      showFounderPhoto();
    } else {
      founderPhoto.addEventListener("load", showFounderPhoto, { once: true });
    }
  }

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }));
  }

  // WhatsApp requires the visitor to review and send the prepared message.
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const status = document.getElementById("formStatus");
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const message = encodeURIComponent(
        "Website enquiry - B Calm Counselling Services\n\n" +
        `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone") || "Not provided"}\nEnquiry: ${data.get("topic")}\n\nMessage:\n${data.get("message")}`
      );
      status.textContent = "Opening WhatsApp with your enquiry. Please review the message and press Send there.";
      status.className = "form-status success";
      window.location.href = `https://wa.me/919606626204?text=${message}`;
    });
  }
});