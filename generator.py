INTENT_TEMPLATES = {
    "refund_request": (
        "I understand your concern regarding the charge. "
        "I have forwarded your request to our billing team, and we will share an update shortly."
    ),
    "delivery_delay": (
        "I am sorry for the delay in delivery. "
        "Our logistics team is checking the shipment status and will update you soon."
    ),
    "technical_issue": (
        "I understand that you are facing a technical issue. "
        "Our support team is investigating this and will share clear next steps."
    ),
    "account_help": (
        "I understand you need help with account access. "
        "We are reviewing your request and will guide you through secure recovery steps."
    ),
    "general_inquiry": (
        "Thank you for contacting us. "
        "We are reviewing your message and will respond with the required details shortly."
    ),
}


def generate_response(email: str, intent: str) -> str:
    body = INTENT_TEMPLATES.get(intent, INTENT_TEMPLATES["general_inquiry"])
    return (
        "Hello,\n\n"
        "Thank you for reaching out.\n"
        f"{body}\n"
        "Please let us know if you have any additional details to share.\n\n"
        "Best regards,\n"
        "Support Team"
    )
