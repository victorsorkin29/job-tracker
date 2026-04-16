from sqlalchemy import Column, Integer, String, Text, DateTime, Float
from database import Base
from datetime import datetime, timezone


class Job(Base):
    __tablename__ = "jobs"
    id = Column(Integer, primary_key=True, index=True)
    company = Column(String, nullable=False)
    role = Column(String, nullable=False)
    url = Column(String, default="")
    salary = Column(Float, nullable=True)
    salary_type = Column(String, default="yearly")
    location = Column(String, default="")
    status = Column(String, default="applied")
    notes = Column(Text, default="")
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    updated_at = Column(DateTime, default=lambda: datetime.now(timezone.utc), onupdate=lambda: datetime.now(timezone.utc))
    deadline = Column(DateTime)