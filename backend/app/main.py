from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Dict
from uuid import uuid4

app = FastAPI(title="FerroLab AI")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

ELEMENTS = [
    "Fe", "C", "Si", "Co", "Ni",
    "Al", "Cr", "Mo", "B", "Cu"
]

experiments = {}

class Alloy(BaseModel):
    name: str
    composition: Dict[str, float]

@app.get("/")
def home():
    return {"message": "FerroLab AI is running"}

@app.get("/api/elements")
def elements():
    return ELEMENTS

@app.post("/api/alloys")
def create_alloy(alloy: Alloy):
    if "Fe" not in alloy.composition:
        raise HTTPException(400, "Iron (Fe) is required")

    if any(e not in ELEMENTS for e in alloy.composition):
        raise HTTPException(400, "Unsupported element")

    values = list(alloy.composition.values())

    if any(v < 0 or v > 100 for v in values):
        raise HTTPException(400, "Invalid percentage")

    if abs(sum(values) - 100) > 0.01:
        raise HTTPException(400, "Total must equal 100%")

    experiment_id = str(uuid4())

    experiments[experiment_id] = {
        "id": experiment_id,
        "name": alloy.name,
        "composition": alloy.composition,
        "status": "Composition validated"
    }

    return experiments[experiment_id]

@app.get("/api/experiments/{experiment_id}")
def get_experiment(experiment_id: str):
    if experiment_id not in experiments:
        raise HTTPException(404, "Experiment not found")

    return experiments[experiment_id]
