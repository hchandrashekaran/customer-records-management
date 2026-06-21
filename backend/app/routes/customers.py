from fastapi import APIRouter, Query
from app.schemas import ResponseCustomer,CreateCustomer
from app.database import get_database
from app.models import Customer
from typing import Optional


router = APIRouter(prefix="/customers",tags=["Customers"])


@router.post("",response_model=ResponseCustomer, status_code=201)
def create_customer(customer_request: CreateCustomer):
    db = get_database()

    customer = Customer.create(
        first_name= customer_request.first_name,
        last_name= customer_request.last_name,
        date_of_birth= customer_request.date_of_birth)

    db.add_customer(customer)

    return customer

@router.get("",response_model=list[ResponseCustomer])
def get_customers(name: Optional[str] = Query(default=None)):
    db = get_database()

    if name:
        return db.search_customer(name)

    return db.get_all_customers()

