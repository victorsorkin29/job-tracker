from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, DeclarativeBase

DATABASE_URL = 'sqlite:///./job_tracker.db'
# Opens a live connection to the SQLite database.
# check_same_thread=False is a SQLite-specific workaround so FastAPI
# can use the engine across multiple threads.
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
# Factory that produces new database sessions on demand.
SessionLocal = sessionmaker(bind=engine)


class Base(DeclarativeBase):
    pass

# FastAPI dependency: creates a session for each request and closes it
# when the request finishes, even if an error occurs.
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()