import { type Customer } from "../types/Customer";

interface Props {
    customers : Customer[];
}

export default function CustomerList({customers}:Props){
    return(
        <div className="customer-list">
            <h2> Customer List</h2>

            <table>
                <thead>
                    <tr>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Date Of Birth</th>
                    </tr>                    
                </thead>
                <tbody>
                    {customers.map((customer) => (
                        <tr key={customer.id}>
                            <td>{customer.first_name}</td>
                            <td>{customer.last_name}</td>
                            <td>{customer.date_of_birth}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}