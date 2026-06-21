import React, { useState } from "react";
import { createCustomer } from "../api/customerApi";

interface Props {
    onCustomerCreated: () => void;
}

export default function CustomerForm({onCustomerCreated}:Props) {
    const [firstName,setFirstName] = useState("");
    const [lastName,setLastName] = useState("");
    const [dateOfBirth,setDateOfBirth] = useState("");

    const handleSubmit = async (event: React.ChangeEvent) => {
        event.preventDefault();

        await createCustomer({
            first_name:firstName,
            last_name:lastName,
            date_of_birth:dateOfBirth
        })

        setFirstName("");
        setLastName("");
        setDateOfBirth("");

        onCustomerCreated();
    }

    return(
        <form onSubmit={handleSubmit} className="form-container">
            <h2>Create Customer</h2>
            <input type="text"
             placeholder="First Name"
             value={firstName}
             onChange={(event) => setFirstName(event.target.value)}
             required
             />

             <input type="text"
             placeholder="Last Name"
             value={lastName}
             onChange={(event) => setLastName(event.target.value)}
             required
             />

             <input type="date"
             value={dateOfBirth}
             onChange={(event) => setDateOfBirth(event.target.value)}
             />

             <button type="submit">Add customer</button>
        </form>
    )
}