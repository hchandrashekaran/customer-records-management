import axios from "axios";
import { type Customer } from "../types/Customer";

const API_URL = "http://localhost:8000/customers";

export const createCustomer = async (customer:Customer) => {
    let response = await axios.post(API_URL,customer);
    return response.data;
}

export const getCustomers = async (name?:string) => {
    let response = await axios.get(API_URL,{
        params: name ? { name } : {}
    })
    return response.data;
}