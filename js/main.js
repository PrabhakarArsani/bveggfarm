(function () {
  "use strict";

  var SITE = {
    name: "B.V Egg Farms",
    address: "Jai Surya Patnam, Nadargul (V), Balapur (M), Telangana",
    phones: ["9848885645", "7075965645"],
    whatsapp: "919848885645",
  };

  function defaultWhatsAppText() {
    return (
      "Hello " +
      SITE.name +
      ",\n\nI would like to enquire about your eggs and poultry products.\n\nThank you."
    );
  }

  function whatsAppUrl(text) {
    return "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(text);
  }

  function openWhatsApp(text) {
    window.open(whatsAppUrl(text), "_blank", "noopener,noreferrer");
  }

  function buildEnquiryMessage(formEl) {
    var name = formEl.name.value.trim();
    var phone = formEl.phone.value.trim();
    var email = formEl.email.value.trim();
    var product = formEl.product.value;
    var message = formEl.message.value.trim();
    var lines = [
      "Hello " + SITE.name + ",",
      "",
      "New enquiry from your website:",
      "Name: " + name,
      "Phone: " + phone,
    ];
    if (email) lines.push("Email: " + email);
    if (product) lines.push("Product: " + product);
    if (message) lines.push("Message: " + message);
    lines.push("", "— Sent via website form");
    return lines.join("\n");
  }

  function injectWhatsAppFab() {
    if (document.querySelector(".fab-whatsapp")) return;
    var link = document.createElement("a");
    link.className = "fab-whatsapp";
    link.href = whatsAppUrl(defaultWhatsAppText());
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", "Chat on WhatsApp");
    link.innerHTML =
      '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false">' +
      '<path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>' +
      '</svg><span class="fab-whatsapp-label">WhatsApp</span>';
    document.body.appendChild(link);
  }

  injectWhatsAppFab();

  var modal = document.getElementById("inquiry-modal");
  var openButtons = document.querySelectorAll("[data-open-modal]");
  var closeButtons = document.querySelectorAll("[data-close-modal]");
  var form = document.getElementById("inquiry-form");
  var formSuccess = document.getElementById("form-success");

  function openModal() {
    if (!modal) return;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  openButtons.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      openModal();
    });
  });

  closeButtons.forEach(function (btn) {
    btn.addEventListener("click", closeModal);
  });

  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
  });

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var text = buildEnquiryMessage(form);
      openWhatsApp(text);
      form.hidden = true;
      if (formSuccess) {
        formSuccess.textContent =
          "Opening WhatsApp with your enquiry… If it did not open, use the green WhatsApp button below.";
        formSuccess.classList.add("show");
      }
      setTimeout(function () {
        closeModal();
        form.reset();
        form.hidden = false;
        if (formSuccess) {
          formSuccess.classList.remove("show");
          formSuccess.textContent = "Thank you! Redirecting to WhatsApp…";
        }
      }, 2500);
    });
  }

  document.querySelectorAll("[data-whatsapp-direct]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      openWhatsApp(defaultWhatsAppText());
    });
  });

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      nav.classList.toggle("is-open");
      var expanded = nav.classList.contains("is-open");
      toggle.setAttribute("aria-expanded", expanded);
    });
  }

  document.querySelectorAll(".faq-question").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".faq-item");
      var wasOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach(function (el) {
        el.classList.remove("open");
      });
      if (!wasOpen) item.classList.add("open");
    });
  });
})();