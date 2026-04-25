def clean_email(text: str) -> str:
    # Normalize whitespace for consistent intent matching.
    return " ".join(text.strip().split())
