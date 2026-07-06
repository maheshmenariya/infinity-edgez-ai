from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker
from dotenv import load_dotenv
import os

# .env file load karo
load_dotenv()

# Database URL read karo
DATABASE_URL = os.getenv("DATABASE_URL")

# Engine create karo
engine = create_engine(DATABASE_URL)

# Session create karo
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

# Base class
Base = declarative_base()