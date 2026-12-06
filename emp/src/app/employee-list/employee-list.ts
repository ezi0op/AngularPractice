import { AsyncPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../shared/employee';
import { Employee } from '../models/employee';

@Component({
  standalone:true,
  imports: [AsyncPipe,FormsModule],
  selector: 'app-employee-list',
  styleUrl: './employee-list.css',
  templateUrl: './employee-list.html',
})
export class EmployeeListComponent {

  searchItem='';


  constructor(public empService:EmployeeService){}


  matches(employee:Employee):boolean{
    return employee.name.toLocaleLowerCase().includes(this.searchItem.trim().toLocaleLowerCase())
  }

  hasMatches(employees:Employee[]):boolean{
    return employees.some(a=>this.matches(a));
  }

  viewEmployee(employee:Employee):void{
    this.empService.selectEmp(employee);
  }
  editEmployee(employee:Employee):void{
    this.empService.selectEmp(employee);
  }
  deleteEmp(id:number):void{
    this.empService.deleteEmp(id);
  }


  


}
