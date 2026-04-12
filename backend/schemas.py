from pydantic import BaseModel
from datetime import datetime
from typing import Optional


class JobCreate(BaseModel):
    company: str
    role: str
    url: str = ""
    salary: str = ""
    location: str = ""
    status: str = "applied"
    notes: str = ""
    deadline: Optional[datetime] = None


class JobResponse(JobCreate):
    id: int
    created_at: datetime
    updated_at: datetime
    model_config = {"from_attributes": True}
