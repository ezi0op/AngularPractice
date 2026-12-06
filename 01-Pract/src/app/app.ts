import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Employee } from './employee/employee';
import { Student } from './student/student';
import { DbBinding } from './db-binding/db-binding';
import { CondRendering } from './cond-rendering/cond-rendering';

@Component({
 selector:'app-root',
 standalone:true,
 imports:[Employee,Student,DbBinding,CondRendering],
 template:
  `
  <h2> Hello Employee </h2>

  <app-employee></app-employee>

  <hr>

  <app-student></app-student>

  <hr>
  <app-db-binding></app-db-binding>

  <hr>
  <app-cond-rendering></app-cond-rendering>

  `
})
export class App {

}
