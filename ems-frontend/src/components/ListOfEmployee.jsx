import { useEffect, useState } from "react"
import React from 'react'
import { deleteEmployee, listEmployees } from "../services/EmployeeService"
import { useNavigate } from "react-router-dom"

const ListOfEmployee = () => {

    const [employees, setEmployees] = useState([])

    const navigator = useNavigate();

    useEffect(() => {
       getallEmployees();
    }, [])

    function getallEmployees(){
         listEmployees().then((response) => {
            setEmployees(response.data);
        }).catch(error => {
            console.log(error);
        })
    }

    function addNewEmployee() {
        navigator('/add-employee')
    }

    function updateEmployee(id){
        navigator(`/update-employee/${id}`)
    }
    
    function removeEmployee(id){
        console.log(id);
        deleteEmployee(id).then((response)=>{
            getallEmployees();
        }).catch(error => {
            console.error(error);
        })
    }

    return (
        <div className='container'>
            <h2>List Of Employees</h2>
            <button className="btn btn-primary mb-2" onClick={addNewEmployee}>Add Employee</button>
            <table className='table table-striped table-bordered'>
                <thead>
                    <tr style={{textAlign:'center'}}>
                        <th>EmployeeId</th>
                        <th>Employee FirstNmae</th>
                        <th>Employee LastName</th>
                        <th>Employee Email</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        employees.map(employee =>
                            <tr key={employee.id}>
                                <td>{employee.id}</td>
                                <td>{employee.firstName}</td>
                                <td>{employee.lastName}</td>
                                <td>{employee.email}</td>
                                <td><button className='btn btn-info' onClick={()=> updateEmployee(employee.id)} >Update</button>
                                <button className='btn btn-danger' onClick={()=> removeEmployee(employee.id)} style={{marginLeft:'10px'}} >Delete</button>
                                </td>
                            </tr>
                        )
                    }
                </tbody>
            </table>
        </div>
    )
}

export default ListOfEmployee
