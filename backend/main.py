from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Fake DB
interactions = []

class Interaction(BaseModel):
    doctor_name: str
    notes: str

@app.get("/")
def home():
    return {"message": "AI CRM Backend Running"}

# Tool 1: Log Interaction
@app.post("/log")
def log_interaction(data: Interaction):
    interactions.append(data.dict())
    print(interactions)  # ✅ yaha sahi jagah
    return {"message": "Interaction logged", "data": data}

# Tool 2: Edit Interaction
@app.put("/edit/{index}")
def edit_interaction(index: int, data: Interaction):
    if index < len(interactions):
        interactions[index] = data.dict()
        return {"message": "Updated"}
    return {"error": "Not found"}

# Tool 3: Get All
@app.get("/all")
def get_all():
    return interactions

# Tool 4: Summary
@app.get("/summary")
def summary():
    return {"summary": f"{len(interactions)} interactions recorded"}

# Tool 5: Suggest
@app.get("/suggest")
def suggest():
    return {"suggestion": "Follow up with doctor in 2 days"}