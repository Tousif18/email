INTENT_KEYWORDS = {
    "refund_request": ["refund", "money back", "charged", "billing", "invoice"],
    "delivery_delay": ["late", "delay", "not delivered", "shipment", "courier"],
    "technical_issue": ["error", "bug", "not working", "failed", "issue"],
    "account_help": ["login", "password", "account", "access", "reset"],
}


def predict_intent(email: str) -> str:
    lowered = email.lower()

    for intent, keywords in INTENT_KEYWORDS.items():
        if any(keyword in lowered for keyword in keywords):
            return intent

    return "general_inquiry"
