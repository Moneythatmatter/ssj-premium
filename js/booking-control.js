/**
 * Booking on/off switch — edit only the BOOKING_CONFIG object below.
 *
 * bookingEnabled: true  → "Book Now" links open the booking site as usual.
 * bookingEnabled: false → clicks show the modal message instead.
 */
var BOOKING_CONFIG = {
  bookingEnabled: false,
  bookingUrl: "https://www.booking.hotelssjpremium.in",

  modalTitle: "Online Booking Unavailable",
  modalMessage:
    "We are not accepting online bookings at the moment.",
  modalButtonText: "OK",
};

(function () {
  var MODAL_ID = "ssj-booking-unavailable-modal";

  function ensureModal() {
    if (document.getElementById(MODAL_ID)) {
      return document.getElementById(MODAL_ID);
    }

    var wrapper = document.createElement("div");
    wrapper.innerHTML =
      '<div class="modal fade" id="' +
      MODAL_ID +
      '" tabindex="-1" aria-labelledby="' +
      MODAL_ID +
      '-title" aria-hidden="true">' +
      '<div class="modal-dialog modal-dialog-centered">' +
      '<div class="modal-content">' +
      '<div class="modal-header">' +
      '<h5 class="modal-title" id="' +
      MODAL_ID +
      '-title"></h5>' +
      '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>' +
      "</div>" +
      '<div class="modal-body" id="' +
      MODAL_ID +
      '-body"></div>' +
      '<div class="modal-footer">' +
      '<button type="button" class="btn_1" data-bs-dismiss="modal" id="' +
      MODAL_ID +
      '-btn"></button>' +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>";

    var modal = wrapper.firstElementChild;
    document.body.appendChild(modal);
    return modal;
  }

  function showUnavailableModal() {
    var modalEl = ensureModal();
    modalEl.querySelector("#" + MODAL_ID + "-title").textContent =
      BOOKING_CONFIG.modalTitle;
    modalEl.querySelector("#" + MODAL_ID + "-body").textContent =
      BOOKING_CONFIG.modalMessage;
    modalEl.querySelector("#" + MODAL_ID + "-btn").textContent =
      BOOKING_CONFIG.modalButtonText;

    if (typeof bootstrap !== "undefined" && bootstrap.Modal) {
      bootstrap.Modal.getOrCreateInstance(modalEl).show();
    } else {
      alert(BOOKING_CONFIG.modalTitle + "\n\n" + BOOKING_CONFIG.modalMessage);
    }
  }

  function onDocumentClick(event) {
    if (BOOKING_CONFIG.bookingEnabled) {
      return;
    }

    var link = event.target.closest("a[href]");
    if (!link) {
      return;
    }

    var href = link.getAttribute("href") || "";
    if (href.indexOf("booking.hotelssjpremium.in") === -1) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();
    showUnavailableModal();
  }

  function init() {
    document.addEventListener("click", onDocumentClick, true);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();