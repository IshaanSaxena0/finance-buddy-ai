# server/parser.py
import re

def parse_expense(text: str):
    """
    Analyzes text to find money and categories.
    Returns a dict with amount, category, and standard_text.
    """
    text = text.lower()
    
    # 1. Regex to find numbers (e.g., 150, 150.50, 150rs)
    # This looks for digits, optional decimals, allowing spaces before 'rs' or 'inr'
    amount_match = re.search(r'(\d+(\.\d+)?)', text)
    
    amount = 0.0
    if amount_match:
        try:
            amount = float(amount_match.group(1))
        except ValueError:
            amount = 0.0

    # 2. Simple Category Matching
    # We can expand this list later or use AI for it
    categories = {
        "food": ["lunch", "dinner", "breakfast", "snack", "coffee", "tea", "burger", "pizza", "zomato", "swiggy"],
        "travel": ["uber", "ola", "cab", "bus", "train", "flight", "fuel", "petrol", "diesel"],
        "shopping": ["amazon", "flipkart", "clothes", "shoes", "mall"],
        "bills": ["electricity", "water", "internet", "wifi", "recharge", "mobile"],
        "entertainment": ["movie", "netflix", "prime", "game"]
    }

    found_category = "General" # Default
    
    for category, keywords in categories.items():
        if any(keyword in text for keyword in keywords):
            found_category = category.capitalize()
            break

    # Return structured data
    if amount > 0:
        return {
            "action": "LOG_EXPENSE",
            "amount": amount,
            "category": found_category,
            "response_text": f"✅ Added ₹{amount} to {found_category}."
        }
    else:
        return {
            "action": "CHAT",
            "amount": 0,
            "category": None,
            "response_text": None # Let the AI handle the text response
        }