from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any
from ml_model.scheme_matcher import SchemeMatcher

app = FastAPI(title="Government Scheme Chatbot API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

scheme_matcher = SchemeMatcher()

class ChatMessage(BaseModel):
    message: str
    user_id: str = "anonymous"

class ChatResponse(BaseModel):
    response: str
    relevant_schemes: List[Dict[str, Any]]
    confidence: float

GOVERNMENT_SCHEMES = [
    {
        "id": 1,
        "name": "PM-Kisan Samman Nidhi",
        "description": "Income support scheme for farmers",
        "eligibility": "Small and marginal farmers with landholding",
        "benefits": "₹6000 per year in three installments",
        "category": "Agriculture",
        "website": "https://pmkisan.gov.in"
    },
    {
        "id": 2,
        "name": "Ayushman Bharat Yojana",
        "description": "Health insurance scheme for poor families",
        "eligibility": "Families in SEC categories, occupational criteria",
        "benefits": "Health cover of ₹5 lakh per family per year",
        "category": "Healthcare",
        "website": "https://pmjay.gov.in"
    },
    {
        "id": 3,
        "name": "Pradhan Mantri Awas Yojana",
        "description": "Housing for all scheme",
        "eligibility": "EWS/LIG families in urban areas",
        "benefits": "Financial assistance for house construction",
        "category": "Housing",
        "website": "https://pmaymis.gov.in"
    },
    {
        "id": 4,
        "name": "MGNREGA",
        "description": "Employment guarantee scheme",
        "eligibility": "Adult members of rural households",
        "benefits": "100 days of wage employment per year",
        "category": "Employment",
        "website": "https://nrega.nic.in"
    },
    {
        "id": 5,
        "name": "Startup India",
        "description": "Support for startups and entrepreneurs",
        "eligibility": "Registered startups and entrepreneurs",
        "benefits": "Tax benefits, funding, mentorship",
        "category": "Entrepreneurship",
        "website": "https://startupindia.gov.in"
    }
]

@app.get("/")
async def root():
    return {"message": "Government Scheme Chatbot API"}

@app.post("/chat", response_model=ChatResponse)
async def chat_endpoint(chat_message: ChatMessage):
    try:
        user_message = chat_message.message.lower()
        relevant_schemes = scheme_matcher.find_relevant_schemes(user_message, GOVERNMENT_SCHEMES)
        
        if relevant_schemes:
            response = f"I found {len(relevant_schemes)} relevant government schemes for you:\n\n"
            for scheme in relevant_schemes[:3]:
                response += f"**{scheme['name']}**\n"
                response += f"Description: {scheme['description']}\n"
                response += f"Benefits: {scheme['benefits']}\n"
                response += f"Eligibility: {scheme['eligibility']}\n"
                response += f"More info: {scheme['website']}\n\n"
        else:
            response = "I couldn't find specific schemes matching your query. Please try describing your needs in different words."
            relevant_schemes = []
        
        return ChatResponse(
            response=response,
            relevant_schemes=relevant_schemes[:3],
            confidence=0.85
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/schemes")
async def get_all_schemes():
    return GOVERNMENT_SCHEMES

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
