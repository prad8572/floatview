
const activateBtn = document.getElementById("activateBtn");
const autoPiP = document.getElementById("autoPiP");
const message = document.getElementById("message");

// Load saved settings.
chrome.storage.local.get(
  { autoPiP: false },
  (settings) => {
    autoPiP.checked = settings.autoPiP;
  }
);

// Save Auto PiP preference.
autoPiP.addEventListener("change", () => {
  chrome.storage.local.set({
    autoPiP: autoPiP.checked
  });

  message.textContent = autoPiP.checked
    ? "Auto PiP enabled"
    : "Auto PiP disabled";
});

// Activate PiP in the active tab.
activateBtn.addEventListener("click", async () => {
  activateBtn.disabled = true;
  activateBtn.innerHTML = "Activating...";

  try {
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true
    });

    if (!tab || !tab.id) {
      throw new Error("No active tab found.");
    }

    const result = await chrome.tabs.sendMessage(
      tab.id,
      { action: "TOGGLE_PIP" }
    );

    message.textContent = result.message;

    if (result.success) {
      activateBtn.textContent = "PiP Activated";
    } else {
      activateBtn.textContent = "Activate PiP";
    }

  } catch (error) {
    message.textContent =
      "Cannot activate PiP on this page.";

    activateBtn.textContent = "Activate PiP";

  } finally {
    activateBtn.disabled = false;
  }
});
