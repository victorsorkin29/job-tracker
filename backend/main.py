from fastapi import FastAPI, Depends, HTTPException
from database import Base, engine, get_db
from models import Job
from sqlalchemy.orm import Session
from schemas import JobCreate, JobResponse
from fastapi.middleware.cors import CORSMiddleware

# --- App Setup ---
app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
Base.metadata.create_all(bind=engine)

# --- Endpoints ---
@app.post("/jobs", response_model=JobResponse)
def create_job(job: JobCreate, db: Session = Depends(get_db)):
    #converts data to dict then expands as keyword args to construct new Job row
    new_job = Job(**job.model_dump())
    db.add(new_job)
    db.commit()
    db.refresh(new_job)
    return new_job

@app.get("/jobs", response_model=list[JobResponse])
def get_jobs(db: Session = Depends(get_db)):
    jobs_result = db.query(Job).all()
    return jobs_result

@app.get("/jobs/{job_id}", response_model=JobResponse)
def get_job_by_id(job_id: int, db: Session = Depends(get_db)):
    #builds an SQL query to return the first instance where Job.id = job_id param
    job_result = db.query(Job).filter(Job.id == job_id).first()
    if job_result is None:
        raise HTTPException(status_code=404, detail="Job not found")
    return job_result

@app.put("/jobs/{job_id}", response_model=JobResponse)
def update_job(job_id: int, job: JobCreate, db: Session = Depends(get_db)):
    existing_job = db.query(Job).filter(Job.id == job_id).first()
    if existing_job is None:
        raise HTTPException(status_code=404, detail="Job not found")
    # copy each field from the incoming data onto the existing row, 
    # rather than creating a new row
    for key, value in job.model_dump().items():
        setattr(existing_job, key, value)
    db.commit()
    db.refresh(existing_job)
    return existing_job

@app.delete("/jobs/{job_id}")
def delete_job(job_id: int, db: Session = Depends(get_db)):
    existing_job = db.query(Job).filter(Job.id == job_id).first()
    if existing_job is None:
        raise HTTPException(status_code=404, detail="Job not found")
    db.delete(existing_job)
    db.commit()
    return {"message": "Job deleted"}