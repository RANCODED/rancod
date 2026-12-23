(function () {
  var EMAILJS_URL = "https://api.emailjs.com/api/v1.0/email/send";
  var SERVICE_ID = "service_7ilzpz7";
  var TEMPLATE_ID = "template_fh0aerp";
  var PUBLIC_KEY = "2oWYMZBv6nuDrVyRb";
  var TO_EMAIL = "contact@rancod.com";
  var isSubmitting = false;
  var toastTimer;

  function getField(form, name) {
    return form.querySelector('[name="' + name + '"]');
  }

  function getForm() {
    var form = document.querySelector("form[data-framer-form]");
    if (!form) return null;
    if (!form.querySelector('input[name="Email"]')) return null;
    if (!form.querySelector("textarea")) return null;
    return form;
  }

  function getButton(form) {
    return form.querySelector('button[type="submit"]');
  }

  function getToast() {
    var toast = document.querySelector("[data-rancod-form-toast]");
    if (toast) return toast;

    toast = document.createElement("div");
    toast.className = "rancod-form-toast";
    toast.setAttribute("data-rancod-form-toast", "");
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    toast.hidden = true;

    var label = document.createElement("span");
    label.className = "rancod-form-toast__label";

    var message = document.createElement("span");
    message.className = "rancod-form-toast__message";

    toast.appendChild(label);
    toast.appendChild(message);
    document.body.appendChild(toast);
    return toast;
  }

  function showToast(type, message) {
    var toast = getToast();
    var labels = { success: "Success", error: "Failed", loading: "Sending" };

    window.clearTimeout(toastTimer);
    toast.hidden = false;
    toast.setAttribute("data-state", type);
    toast.querySelector(".rancod-form-toast__label").textContent =
      labels[type] || "Notice";
    toast.querySelector(".rancod-form-toast__message").textContent = message;

    if (type !== "loading") {
      toastTimer = window.setTimeout(function () {
        toast.hidden = true;
      }, 5000);
    }
  }

  function setLoading(button, isLoading) {
    if (!button) return;
    button.disabled = isLoading;
    button.classList.toggle("rancod-form-loading", isLoading);
    button.setAttribute("aria-busy", isLoading ? "true" : "false");
  }

  function clearField(field) {
    if (!field) return;
    var prototype =
      field.tagName === "TEXTAREA"
        ? HTMLTextAreaElement.prototype
        : HTMLInputElement.prototype;
    var setter = Object.getOwnPropertyDescriptor(prototype, "value").set;
    setter.call(field, "");
    field.dispatchEvent(new Event("input", { bubbles: true }));
    field.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function clearForm(form) {
    clearField(form.querySelector('[name="Name"]'));
    clearField(form.querySelector('[name="Phone"]'));
    clearField(form.querySelector('[name="Email"]'));
    clearField(form.querySelector('input[name="Subject"]'));
    clearField(form.querySelector("textarea"));
  }

  window.addEventListener(
    "submit",
    async function (event) {
      var form = event.target;
      if (!(form instanceof HTMLFormElement)) return;
      if (form !== getForm()) return;

      event.preventDefault();
      event.stopImmediatePropagation();

      if (isSubmitting) return;

      var name = (getField(form, "Name")?.value || "").trim();
      var phone = (getField(form, "Phone")?.value || "").trim();
      var email = (getField(form, "Email")?.value || "").trim();
      var subject = (getField(form, "Subject")?.value || "").trim();
      var message = (form.querySelector("textarea")?.value || "").trim();

      if (!name || !phone || !email || !subject || !message) {
        showToast("error", "Please fill in all required fields.");
        return;
      }

      var button = getButton(form);
      var messageBody = [
        "Phone: " + phone,
        "Subject: " + subject,
        "",
        message,
      ].join("\n");

      isSubmitting = true;
      setLoading(button, true);
      showToast("loading", "Sending your message...");

      try {
        var response = await fetch(EMAILJS_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            lib_version: "4.4.1",
            user_id: PUBLIC_KEY,
            service_id: SERVICE_ID,
            template_id: TEMPLATE_ID,
            template_params: {
              from_name: name,
              to_name: "Rancod",
              from_email: email,
              to_email: TO_EMAIL,
              phone: phone,
              subject: subject,
              message: messageBody,
            },
          }),
        });

        if (!response.ok) {
          throw new Error(
            "EmailJS request failed with status " + response.status
          );
        }

        clearForm(form);
        showToast("success", "Your message has been sent successfully!");
      } catch (error) {
        console.error("Rancod contact form error:", error);
        showToast(
          "error",
          "Something went wrong! Please email directly at contact@rancod.com"
        );
      } finally {
        isSubmitting = false;
        setLoading(button, false);
      }
    },
    true
  );
})();
