import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../shared/employee';
import { Employee } from '../models/employee';



@Component({
  standalone:true,
  imports: [FormsModule],
  selector: 'app-add-employee',
  styleUrl: './add-employee.css',
  templateUrl: './add-employee.html',
})
export class AddEmployeeComponent implements OnInit {

  editingId:number|null=null;


  employee={
     name: '',
    age: 0,
    department: '',
    salary: 0,
    email: '' 
  };


  constructor(private employeeService:EmployeeService){}


  ngOnInit(): void {
    this.employeeService.selectEmp$.subscribe(selected =>{
      if (selected) {
        this.editingId=selected.id;
        this.employee={
          name:selected.name,
          age:selected.age,
          department:selected.department,
          salary:selected.salary,
          email:selected.email
        };
      }else{
        this.resetForm();
      }
    })
  }

  saveEmp():void{
    if (
      !this.employee.name.trim() ||
      !this.employee.department.trim() ||
      !this.employee.email.trim() ||
      this.employee.age <= 0 ||
      this.employee.salary < 0
    ) {
      return ;
      
    }
    if(this.editingId!==null){
      const  updatedEmp:Employee={
        id:this.editingId,
        ...this.employee
      };
      this.employeeService.updatedEmp(updatedEmp);
    }else{
      this.employeeService.addEmp({...this.employee});
    }
this.resetForm();
  }

  cancelEdit():void{
    this.employeeService.clearSelection();
  }

  private resetForm():void{
    this.editingId=null;

    this.employee={
       name: '',
      age: 0,
      department: '',
      salary: 0,
      email: ''
    }
  }





  
}
