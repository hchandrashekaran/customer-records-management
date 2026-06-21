from typing import List
from app.models import Customer

class InMemoryDatabase:
    def __init__(self):
        self.customers: List[Customer] = []

    def add_customer(self,customer:Customer):
        self.customers.append(customer)

    def get_all_customers(self):
        return self.customers

    def search_customer(self,name:str):
        return[
            customer
            for customer in self.customers
            if name.lower() in customer.first_name.lower()
            or name.lower() in customer.last_name.lower()
        ]
        
_db_instance = InMemoryDatabase()

def get_database():
    return _db_instance