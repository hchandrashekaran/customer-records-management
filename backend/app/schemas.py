from datetime import date
from pydantic import BaseModel,Field

class CreateCustomer(BaseModel):
    first_name: str = Field(...,min_length=1)
    last_name: str = Field(...,min_length=1)
    date_of_birth : date

class ResponseCustomer(BaseModel):
    id: str
    first_name: str
    last_name: str
    date_of_birth:date


