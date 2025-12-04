from pydantic import BaseModel, Field, EmailStr, validator
from typing import Optional
from datetime import date
from enum import Enum

class StatusEnum(str, Enum):
    NEW = "New"
    IN_FOLLOW_UP = "In Follow-up"
    PARTIALLY_PAID = "Partially Paid"
    CLOSED = "Closed"

# Client Schemas
class ClientBase(BaseModel):
    client_name: str = Field(..., min_length=1, max_length=100)
    company_name: Optional[str] = Field(None, max_length=100)
    city: Optional[str] = Field(None, max_length=50)
    contact_person: Optional[str] = Field(None, max_length=100)
    phone: Optional[str] = Field(None, max_length=20)
    email: Optional[EmailStr] = None

class ClientCreate(ClientBase):
    pass

class Client(ClientBase):
    id: int
    created_at: Optional[date] = None
    
    class Config:
        from_attributes = True

# Case Schemas
class CaseBase(BaseModel):
    client_id: int = Field(..., gt=0)
    invoice_number: str = Field(..., min_length=1, max_length=50)
    invoice_amount: float = Field(..., gt=0)
    invoice_date: date
    due_date: date
    status: StatusEnum = StatusEnum.NEW
    last_follow_up_notes: Optional[str] = None
    
    @validator('due_date')
    def due_date_after_invoice_date(cls, v, values):
        if 'invoice_date' in values and v < values['invoice_date']:
            raise ValueError('Due date must be after invoice date')
        return v

class CaseCreate(CaseBase):
    pass

class CaseUpdate(BaseModel):
    status: Optional[StatusEnum] = None
    last_follow_up_notes: Optional[str] = None

class Case(CaseBase):
    id: int
    created_at: Optional[date] = None
    updated_at: Optional[date] = None
    
    class Config:
        from_attributes = True

class CaseWithClient(Case):
    client: Optional[Client] = None