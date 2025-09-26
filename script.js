function convertToJSON() {
  const prompt = document.getElementById("promptInput").value.trim();

  if (!prompt) {
    document.getElementById("jsonOutput").textContent =
      "⚠️ Please enter a prompt first.";
    return;
  }

  // Simple rule-based context detection
  let context = "General";
  if (prompt.toLowerCase().includes("photosynthesis")) context = "Biology";
  else if (prompt.toLowerCase().includes("war")) context = "History";
  else if (
    prompt.toLowerCase().includes("python") ||
    prompt.toLowerCase().includes("code")
  )
    context = "Programming";

  const jsonOutput = {
    context: context,
    problem: prompt,
    audience: "general",
    expected_solution: "AI-generated response",
    format: "plain text",
  };

  document.getElementById("jsonOutput").textContent = JSON.stringify(
    jsonOutput,
    null,
    2
  );
}

// ✅ Attach event listener instead of inline onclick
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("convertBtn");
  if (btn) {
    btn.addEventListener("click", convertToJSON);
  }
});
