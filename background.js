
chrome.commands.onCommand.addListener(async (command) => {
  if (command !== "toggle-pip") return;

  const [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });

  if (!tab || !tab.id) return;

  try {
    await chrome.tabs.sendMessage(tab.id, {
      action: "TOGGLE_PIP"
    });
  } catch (error) {
    console.warn("FloatView: Could not reach this tab.", error);
  }
});
