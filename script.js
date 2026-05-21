const GOOGLE_SHEETS_WEB_APP_URL = "";

const form = document.querySelector("#registrationForm");
const statusNode = document.querySelector("#formStatus");

function setStatus(message, tone = "neutral") {
  statusNode.textContent = message;
  statusNode.dataset.tone = tone;
}

function buildPayload(formElement) {
  const formData = new FormData(formElement);
  formData.append("submittedAt", new Date().toISOString());
  return formData;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const submitButton = form.querySelector("button[type='submit']");
  const payload = buildPayload(form);

  if (!GOOGLE_SHEETS_WEB_APP_URL) {
    console.info("Registration payload ready for Google Sheets:", Object.fromEntries(payload.entries()));
    setStatus("Form is ready. Google Sheets connection will be added next.");
    form.reset();
    return;
  }

  submitButton.disabled = true;
  setStatus("Sending...");

  try {
    await fetch(GOOGLE_SHEETS_WEB_APP_URL, {
      method: "POST",
      mode: "no-cors",
      body: payload
    });

    setStatus("Thank you. Your registration has been sent.", "success");
    form.reset();
  } catch (error) {
    console.error(error);
    setStatus("Something went wrong. Please try again.", "error");
  } finally {
    submitButton.disabled = false;
  }
});
