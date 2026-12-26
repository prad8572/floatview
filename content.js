
(() => {
  // Avoid duplicate initialization.
  if (window.__floatViewLoaded) return;
  window.__floatViewLoaded = true;

  let autoPiP = false;
  let autoAttempted = false;

  // Load saved settings.
  chrome.storage.local.get(
    { autoPiP: false },
    (settings) => {
      autoPiP = settings.autoPiP;
    }
  );

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && changes.autoPiP) {
      autoPiP = changes.autoPiP.newValue;
    }
  });

  // Find the largest visible, currently playing video.
  function findBestVideo() {
    const videos = Array.from(
      document.querySelectorAll("video")
    );

    const candidates = videos.filter((video) => {
      const rect = video.getBoundingClientRect();

      return (
        !video.paused &&
        !video.ended &&
        video.readyState >= 2 &&
        rect.width > 0 &&
        rect.height > 0 &&
        video.disablePictureInPicture === false
      );
    });

    candidates.sort((a, b) => {
      const areaA =
        a.getBoundingClientRect().width *
        a.getBoundingClientRect().height;

      const areaB =
        b.getBoundingClientRect().width *
        b.getBoundingClientRect().height;

      return areaB - areaA;
    });

    return candidates[0] || null;
  }

  // Activate or exit native browser PiP.
  async function togglePiP() {
    try {
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();

        return {
          success: true,
          message: "Picture-in-Picture closed."
        };
      }

      const video = findBestVideo();

      if (!video) {
        return {
          success: false,
          message: "No playing video found on this page."
        };
      }

      if (!document.pictureInPictureEnabled) {
        return {
          success: false,
          message: "Picture-in-Picture is unavailable."
        };
      }

      await video.requestPictureInPicture();

      return {
        success: true,
        message: "FloatView activated!"
      };

    } catch (error) {
      return {
        success: false,
        message: error.message ||
          "Could not activate Picture-in-Picture."
      };
    }
  }

  // Receive commands from the popup/background.
  chrome.runtime.onMessage.addListener(
    (message, sender, sendResponse) => {
      if (message.action === "TOGGLE_PIP") {
        togglePiP().then(sendResponse);
        return true;
      }

      if (message.action === "GET_STATUS") {
        sendResponse({
          supported: document.pictureInPictureEnabled,
          active: Boolean(document.pictureInPictureElement),
          hasVideo: Boolean(findBestVideo())
        });
      }
    }
  );

  // Best-effort automatic PiP when leaving the page.
  document.addEventListener("visibilitychange", async () => {
    if (!autoPiP) return;

    if (document.hidden) {
      if (autoAttempted) return;

      const video = findBestVideo();

      if (!video || document.pictureInPictureElement) return;

      autoAttempted = true;

      try {
        await video.requestPictureInPicture();
      } catch (error) {
        // Browser may require direct user activation.
        console.debug("FloatView auto PiP was blocked:", error);
      }

    } else {
      autoAttempted = false;

      // Return to normal page playback when coming back.
      if (document.pictureInPictureElement) {
        try {
          await document.exitPictureInPicture();
        } catch (error) {
          console.debug("Could not close PiP:", error);
        }
      }
    }
  });

})();
