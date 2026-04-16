from pydantic import BaseModel
from datetime import datetime
from typing import Optional


class JobCreate(BaseModel):
    company: str
    role: str
    url: str = ""
    salary: Optional[float] = None
    salary_type: str = "yearly"
    location: str = ""
    status: str = "applied"
    notes: str = ""
    deadline: Optional[datetime] = None


class JobResponse(JobCreate):
    id: int
    created_at: datetime
    updated_at: datetime
    # Allow Pydantic to read from SQLAlchemy object attributes, not just dicts.
    model_config = {"from_attributes": True}
