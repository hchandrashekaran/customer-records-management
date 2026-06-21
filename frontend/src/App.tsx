import { useState,useEffect } from "react";
import CustomerForm from "./components/CustomerForm";
import CustomerList from "./components/CustomerList";
import { getCustomers } from "./api/customerApi";
import { type Customer } from "./types/Customer";

function App() {
  const [customers,setCustomers] = useState<Customer[]>([])

  const [search,setSearch] = useState("");

  const loadCustomers = async () => {
    let data = await getCustomers(search);
    setCustomers(data)
  }

  useEffect(() => {
    loadCustomers();
  },[])

  return(
    <div className="app-container">
      <h1>Customer Records Management</h1>

      <CustomerForm onCustomerCreated={loadCustomers} />

      <div className="search-container">
        <input type="text"
          placeholder="Search customer by name"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <button onClick={loadCustomers}>Search</button>        
      </div>
      <CustomerList customers={customers} />
    </div>
  )
}

export default App
