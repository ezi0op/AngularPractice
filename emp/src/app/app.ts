import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AddEmployeeComponent } from './add-employee/add-employee';
import { EmployeeListComponent } from './employee-list/employee-list';
import { EmployeeDetails } from './employee-details/employee-details';

@Component({
  imports: [AddEmployeeComponent,EmployeeListComponent,EmployeeDetails],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

}
