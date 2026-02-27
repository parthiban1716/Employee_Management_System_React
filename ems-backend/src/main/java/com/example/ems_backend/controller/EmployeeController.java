package com.example.ems_backend.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;

import com.example.ems_backend.dto.EmployeeDto;
import com.example.ems_backend.service.EmployeeService;

import lombok.AllArgsConstructor;
@CrossOrigin("*")
@AllArgsConstructor
@Controller
@RequestMapping("/api/employees")
public class EmployeeController {
	private EmployeeService employeeService;
	
	// Add Employee Rest API here
	//http://localhost:8080/api/employees 
//	{
//	    "firstName": "Adam",
//	    "lastName": "Smith",
//	    "email": "adam.smith@example.com"
//	}
	@PostMapping	
	public ResponseEntity<EmployeeDto> createEmployee(@RequestBody EmployeeDto employeeDto) {
		EmployeeDto createEmployee = employeeService.createEmployee(employeeDto);
		return new ResponseEntity<>(createEmployee, HttpStatus.CREATED);
	}
	
	// Get Employee by Id Rest API here
	//http://localhost:8080/api/employees/2
	@GetMapping("/{id}")
	public ResponseEntity<EmployeeDto> getEmployeeById(@PathVariable Long id) {
		EmployeeDto employeeDto = employeeService.getEmployeeById(id);
		return new ResponseEntity<>(employeeDto, HttpStatus.OK);
	}
	// Get All Employees Rest API here
	//http://localhost:8080/api/employees
	@GetMapping 
	public ResponseEntity<List<EmployeeDto>> getAllEmployees(){
		List<EmployeeDto> employees =employeeService.getAllEmployee();
		return new ResponseEntity<>(employees,HttpStatus.OK);
	}
	
	// build update employee rest API here
	//http://localhost:8080/api/employees/2
	@PutMapping("/{id}")
	public ResponseEntity<EmployeeDto> updateEmployee(@PathVariable("id") Long employeeId,@RequestBody EmployeeDto updatedEmployee){
		EmployeeDto employeeDto=employeeService.updateEmployee(employeeId, updatedEmployee);
		return new ResponseEntity<>(employeeDto,HttpStatus.OK);
	}
	// build delete employee rest API here
	//http://localhost:8080/api/employees/2
	@DeleteMapping("{id}")
	public ResponseEntity<String> deleteEmployee(@PathVariable("id") Long employeeId){
		employeeService.deleteEmployee(employeeId);
		return ResponseEntity.ok("Employee Deleted Successfully!");
	}
}
