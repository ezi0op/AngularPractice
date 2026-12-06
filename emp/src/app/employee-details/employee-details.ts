import { AsyncPipe } from '@angular/common';
import { Component } from '@angular/core';
import { EmployeeService } from '../shared/employee';

@Component({
  standalone:true,
  imports: [AsyncPipe],
  selector: 'app-employee-details',
  styleUrl: './employee-details.css',
  templateUrl: './employee-details.html',
})
export class EmployeeDetails {

  constructor(public empService:EmployeeService){}

}
