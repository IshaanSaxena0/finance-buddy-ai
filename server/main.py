# server/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from parser import parse_expense

app = FastAPI()

# --- Temporary Database ---
expenses_db = [] 
# --------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"status": "online"}

@app.post("/chat/test")
def chat_test(user_input: str):
    parsed_data = parse_expense(user_input)
    
    if parsed_data["action"] == "LOG_EXPENSE":
        # SAVE THE DATA!
        expenses_db.append(parsed_data)
        
        return {
            "response": parsed_data["response_text"],
            "action": "LOG_EXPENSE"
        }
    
    return {
        "response": f"I heard: '{user_input}'. (No expense detected)",
        "action": "CHAT"
    }

# --- NEW ENDPOINT FOR DASHBOARD ---
@app.get("/analytics")
def get_analytics():
    total_spent = sum(item['amount'] for item in expenses_db)
    
    # Group by category
    breakdown = {}
    for item in expenses_db:
        cat = item['category']
        breakdown[cat] = breakdown.get(cat, 0) + item['amount']
        
    return {
        "total": total_spent,
        "breakdown": breakdown,
        "budget_limit": 5000  # Hardcoded budget for now
    }