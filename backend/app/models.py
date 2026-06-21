from dataclasses import dataclass
from datetime import date 
from uuid import uuid4

@dataclass
class Customer:
    id: str
    first_name: str
    last_name: str
    date_of_birth: date

    @staticmethod
    def create(first_name:str,last_name:str,date_of_birth:date):
        return Customer(
            id=str(uuid4()),
            first_name=first_name,
            last_name=last_name,
            date_of_birth=date_of_birth
        )