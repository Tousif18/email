const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const intents = [
  { name: "refund_request", keywords: ["refund", "money back", "charge", "billing issue"] },
  { name: "delivery_delay", keywords: ["late", "delay", "not delivered", "shipment"] },
  { name: "technical_issue", keywords: ["error", "bug", "not working", "issue", "failed"] },
  { name: "account_help", keywords: ["login", "password", "account", "access"] },
  { name: "general_inquiry", keywords: [] }
];

function detectIntent(emailText) {
  const lowered = emailText.toLowerCase();

  for (const intent of intents) {
    if (intent.keywords.some((word) => lowered.includes(word))) {
      return intent.name;
    }
  }
  return "general_inquiry";
}

function needsEscalation(emailText) {
  const riskTerms = ["legal", "lawsuit", "angry", "complaint", "urgent", "fraud"];
  const lowered = emailText.toLowerCase();
  return riskTerms.some((term) => lowered.includes(term));
}

function buildReply({ senderName, tone, intent, originalEmail }) {
  const toneMap = {
    professional: "Thank you for reaching out.",
    friendly: "Thanks so much for your email.",
    empathetic: "I am sorry for the inconvenience, and I appreciate you contacting us."
  };

  const intentResponse = {
    refund_request:
      "I understand your concern regarding the charge. I have shared this with our billing team and we will provide the next update shortly.",
    delivery_delay:
      "I checked your concern about delivery delays. Our logistics team is reviewing the shipment and we will send you a status update soon.",
    technical_issue:
      "I understand you are facing a technical issue. Our support team is investigating and will guide you through the resolution steps.",
    account_help:
      "I understand you need help with your account access. We are verifying your request and will share secure next steps.",
    general_inquiry:
      "Thank you for your question. We are reviewing your message and will respond with the required details as soon as possible."
  };

  const greeting = senderName ? `Hi ${senderName},` : "Hello,";
  const body = intentResponse[intent] || intentResponse.general_inquiry;
  const close = "Please let us know if there is any additional information you would like to share.";

  return `${greeting}

${toneMap[tone] || toneMap.professional}
${body}
${close}

Best regards,
Support Team`;
}

app.post("/api/generate-reply", (req, res) => {
  const { emailText, senderName = "", tone = "professional" } = req.body;

  if (!emailText || typeof emailText !== "string" || !emailText.trim()) {
    return res.status(400).json({ error: "emailText is required." });
  }

  const intent = detectIntent(emailText);
  const escalation = needsEscalation(emailText);
  const reply = buildReply({
    senderName: senderName.trim(),
    tone,
    intent,
    originalEmail: emailText
  });

  return res.json({
    intent,
    escalation,
    suggestedReply: reply
  });
});

app.listen(PORT, () => {
  console.log(`Email Automation MVP running on http://localhost:${PORT}`);
});
