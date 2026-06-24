from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from pydantic import BaseModel, EmailStr
from typing import List, Optional
import os

from database import get_db, engine, Base
import models

app = FastAPI(title="Upwork Clone Backend API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For simplicity, allow all. In production restrict to http://localhost:5173 or similar
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Schema definitions
class CategorySchema(BaseModel):
    id: int
    title: str
    icon_name: str
    count: Optional[str]
    description: Optional[str]

    class Config:
        from_attributes = True

class TestimonialSchema(BaseModel):
    id: int
    quote: str
    author: str
    role: str
    company_name: Optional[str]
    image_url: Optional[str]
    rating: float

    class Config:
        from_attributes = True

class PricingInsightSchema(BaseModel):
    id: int
    skill_name: str
    hourly_low: float
    hourly_mid: float
    hourly_high: float
    fixed_low: float
    fixed_mid: float
    fixed_high: float
    description: Optional[str]

    class Config:
        from_attributes = True

class LeadCreateSchema(BaseModel):
    email: EmailStr
    plan_type: str

class LeadResponseSchema(BaseModel):
    id: int
    email: str
    plan_type: str
    created_at: str

# API Routes
@app.get("/api/categories", response_model=List[CategorySchema])
def get_categories(db: Session = Depends(get_db)):
    return db.query(models.Category).all()

@app.get("/api/testimonials", response_model=List[TestimonialSchema])
def get_testimonials(db: Session = Depends(get_db)):
    return db.query(models.Testimonial).all()

@app.get("/api/pricing-insights", response_model=List[str])
def get_pricing_insight_skills(db: Session = Depends(get_db)):
    skills = db.query(models.PricingInsight.skill_name).all()
    return [skill[0] for skill in skills]

@app.get("/api/pricing-insights/{skill_name}", response_model=PricingInsightSchema)
def get_pricing_insight(skill_name: str, db: Session = Depends(get_db)):
    insight = db.query(models.PricingInsight).filter(models.PricingInsight.skill_name.ilike(skill_name)).first()
    if not insight:
        raise HTTPException(status_code=404, detail=f"Skill insight for '{skill_name}' not found.")
    return insight

@app.post("/api/leads", status_code=201)
def create_lead(lead: LeadCreateSchema, db: Session = Depends(get_db)):
    if lead.plan_type not in ["Basic", "Business Plus"]:
        raise HTTPException(status_code=400, detail="Invalid plan type. Must be 'Basic' or 'Business Plus'")
    
    new_lead = models.LeadSignup(email=lead.email, plan_type=lead.plan_type)
    db.add(new_lead)
    db.commit()
    db.refresh(new_lead)
    return {"message": "Success", "id": new_lead.id, "email": new_lead.email}

@app.get("/api/health")
def health_check():
    return {"status": "healthy"}
