// content.js
// This file runs inside Claude.ai and ChatGPT whenever you visit those websites.
// Its job: watch the prompt box where you type, and send that text back to the extension.

// Just to confirm it’s running
console.log("✅ Prompt2JSON content script is active on:", window.location.hostname);

// --- STEP 1: Find the prompt input box depending on the website ---
function getPromptBox() {
  if (window.location.hostname.includes("chat.openai.com")) {
    // If we are on ChatGPT
    return document.querySelector("textarea"); // main typing box
  } else if (window.location.hostname.includes("claude.ai")) {
    // If we are on Claude
    return document.querySelector("textarea"); // Claude also uses a textarea
  }
  return null; // If neither, return nothing
}

// --- STEP 2: Watch the prompt box for typing ---
function watchPromptBox() {
  const box = getPromptBox();

  if (!box) {
    // If we can’t find the prompt box yet, try again after 2 seconds
    console.log("⚠️ Prompt box not found, retrying...");
    setTimeout(watchPromptBox, 2000);
    return;
  }

  console.log("✨ Found the prompt box!");

  // Whenever the user types inside the box
  box.addEventListener("input", () => {
    const text = box.value.trim();

    if (text) {
      console.log("📝 Captured prompt:", text);

      // --- STEP 3: Send the captured text to our extension ---
      chrome.runtime.sendMessage({
        type: "promptCaptured",       // message type
        site: window.location.hostname, // which site (ChatGPT or Claude)
        prompt: text                  // the actual text user typed
      });
    }
  });
}

// --- STEP 4: Start watching ---
watchPromptBox();
