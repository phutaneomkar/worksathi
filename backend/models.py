import datetime
from sqlalchemy import Column, Integer, String, Float, DateTime, Text
from database import Base

class Category(Base):
    __tablename__ = "categories"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    icon_name = Column(String, nullable=False)
    count = Column(String, nullable=True)  # e.g. "4.85/5" or "10k+ skills" or custom badge info
    description = Column(String, nullable=True) # e.g. "1,853 skills" or "320 skills" or similar helper text

class Testimonial(Base):
    __tablename__ = "testimonials"

    id = Column(Integer, primary_key=True, index=True)
    quote = Column(Text, nullable=False)
    author = Column(String, nullable=False)
    role = Column(String, nullable=False)
    company_name = Column(String, nullable=True)
    image_url = Column(String, nullable=True)
    rating = Column(Float, default=5.0)

class PricingInsight(Base):
    __tablename__ = "pricing_insights"

    id = Column(Integer, primary_key=True, index=True)
    skill_name = Column(String, nullable=False, unique=True, index=True)
    hourly_low = Column(Float, nullable=False)
    hourly_mid = Column(Float, nullable=False)
    hourly_high = Column(Float, nullable=False)
    fixed_low = Column(Float, nullable=False)
    fixed_mid = Column(Float, nullable=False)
    fixed_high = Column(Float, nullable=False)
    description = Column(Text, nullable=True)

class LeadSignup(Base):
    __tablename__ = "lead_signups"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, nullable=False, index=True)
    plan_type = Column(String, nullable=False)  # 'Basic' or 'Business Plus'
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
