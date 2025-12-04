from sqlalchemy import Column, Integer, String, Date, Float, Text, ForeignKey, Enum, TIMESTAMP
from sqlalchemy.sql import func
from database import Base

class Client(Base):
    __tablename__ = "clients"
    
    id = Column(Integer, primary_key=True, index=True)
    client_name = Column(String(100), nullable=False)
    company_name = Column(String(100))
    city = Column(String(50))
    contact_person = Column(String(100))
    phone = Column(String(20))
    email = Column(String(100), unique=True)
    created_at = Column(TIMESTAMP, server_default=func.now())

class Case(Base):
    __tablename__ = "cases"
    
    id = Column(Integer, primary_key=True, index=True)
    client_id = Column(Integer, ForeignKey("clients.id", ondelete="CASCADE"), nullable=False)
    invoice_number = Column(String(50), unique=True, nullable=False)
    invoice_amount = Column(Float, nullable=False)
    invoice_date = Column(Date, nullable=False)
    due_date = Column(Date, nullable=False)
    status = Column(
        Enum('New', 'In Follow-up', 'Partially Paid', 'Closed'),
        default='New',
        nullable=False
    )
    last_follow_up_notes = Column(Text)
    created_at = Column(TIMESTAMP, server_default=func.now())
    updated_at = Column(TIMESTAMP, server_default=func.now(), onupdate=func.now())