# backend/db.py
from sqlalchemy import Column, String, Text, DateTime, create_engine
from sqlalchemy.orm import declarative_base
from datetime import datetime
import os

Base = declarative_base()

class SignalHistory(Base):
    __tablename__ = "signal_history"
    id         = Column(String, primary_key=True)
    query      = Column(Text)
    response   = Column(Text)
    sector     = Column(String(100))
    sentiment  = Column(String(20))  # bullish/bearish/neutral/watch
    timestamp  = Column(DateTime, default=datetime.utcnow)
    confidence = Column(String(10))  # HIGH/MEDIUM/LOW