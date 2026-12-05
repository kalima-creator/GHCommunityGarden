/*
  JOIN FORM -> GOOGLE FORM

  The Join page keeps the site's own look, and each application is sent to the
  garden's Google Form ("Member Join Form"), so answers land in its Responses tab
  and linked Sheet.

  ENTRY IDs: each Google Form question has a hidden ID like "entry.123456789".
  To find them: open the form in Google Forms (edit mode) > three-dot menu >
  "Get pre-filled link", type any answer in every question, click "Get link",
  and copy it. The link contains entry.NNNN=answer for every question.
  Paste each number below. Until all are filled in, the Join button sends
  people to the Google Form itself so no application is lost.
*/
var GOOGLE_FORM = {
  viewUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdGwLgZEXW3Vk7sFMm7_2ZGXoKtNq4Qxf6NlqlzBveOIGQ-Kg/viewform",
  postUrl: "https://docs.google.com/forms/d/e/1FAIpQLSdGwLgZEXW3Vk7sFMm7_2ZGXoKtNq4Qxf6NlqlzBveOIGQ-Kg/formResponse",
  fields: {
    name: "1332843966",        // Full Name
    cell: "1323389983",        // Cell Phone
    email: "512525070",       // Email Address
    notes: "1299144613",       // Anything else?
    membership: "1691616863",  // How would you like to take part?
    experience: "1293738270",  // Gardening experience
    interests: "932324107",   // I'm also interested in
    heard: "1670245096"        // How did you hear about us?
  },
  // Set to true if "Other" on "How did you hear about us?" is Google's built-in
  // "Other" choice (the pre-filled link then shows __other_option__).
  heardOtherIsBuiltIn: false
};

(function () {
  "use strict";
  var form = document.getElementById("join-form");
  if (!form) return;
  var errorBox = form.querySelector(".form-error");
  var thanks = form.querySelector(".form-result");
  var button = form.querySelector("button[type=submit]");

  function ready() {
    return Object.keys(GOOGLE_FORM.fields).every(function (k) { return /^\d+$/.test(GOOGLE_FORM.fields[k]); });
  }

  function showError(msg, field) {
    errorBox.textContent = msg;
    errorBox.hidden = false;
    if (field) field.focus();
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    errorBox.hidden = true;

    var name = form.elements.name, email = form.elements.email, cell = form.elements.cell;
    if (!name.value.trim()) return showError("Please enter your full name.", name);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) return showError("Please enter a valid email address.", email);
    if (cell.value.replace(/\D/g, "").length < 10) return showError("Please enter your cell number, including area code.", cell);

    if (!ready()) {
      // Field IDs not set yet: send people to the Google Form directly.
      window.open(GOOGLE_FORM.viewUrl, "_blank", "noopener");
      showError("Please complete your application on our Google Form, which just opened in a new tab.");
      return;
    }

    var f = GOOGLE_FORM.fields, data = new FormData();
    var add = function (id, value) { if (value) data.append("entry." + id, value); };
    add(f.name, name.value.trim());
    add(f.cell, cell.value.trim());
    add(f.email, email.value.trim());
    add(f.notes, form.elements.notes.value.trim());
    var m = form.querySelector("input[name=membership]:checked"); add(f.membership, m && m.value);
    var x = form.querySelector("input[name=experience]:checked"); add(f.experience, x && x.value);
    form.querySelectorAll("input[name=interests]:checked").forEach(function (c) { add(f.interests, c.value); });
    var heard = form.elements.heard.value;
    if (heard === "Other" && GOOGLE_FORM.heardOtherIsBuiltIn) {
      add(f.heard, "__other_option__");
      data.append("entry." + f.heard + ".other_option_response", "Other");
    } else {
      add(f.heard, heard);
    }

    button.disabled = true;
    button.textContent = "Sending...";
    // Google doesn't let other sites read its reply, so "no-cors" sends it blind.
    fetch(GOOGLE_FORM.postUrl, { method: "POST", mode: "no-cors", body: data })
      .then(function () {
        form.querySelectorAll(".field, fieldset, button[type=submit]").forEach(function (el) { el.hidden = true; });
        thanks.hidden = false;
        thanks.focus();
      })
      .catch(function () {
        button.disabled = false;
        button.textContent = "Send my application";
        showError("Sorry, that didn't go through. Please try again, or email ghcommunitygardens@gmail.com.");
      });
  });
})();
