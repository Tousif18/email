const emailForm = document.getElementById("emailForm");
const resultSection = document.getElementById("result");
const intentEl = document.getElementById("intent");
const escalationEl = document.getElementById("escalation");
const replyTextEl = document.getElementById("replyText");

emailForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const emailText = document.getElementById("emailText").value;

  try {
    const response = await fetch("/generate-reply", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email: emailText
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Failed to generate reply.");
    }

    intentEl.textContent = data.intent;
    escalationEl.textContent = "Not in current FastAPI MVP";
    replyTextEl.value = data.reply;
    resultSection.classList.remove("hidden");
  } catch (error) {
    alert(error.message);
  }
});
