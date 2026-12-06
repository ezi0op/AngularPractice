import { Component } from '@angular/core';

export interface Emp {

    id:number,
    name:string,
    email:string,
    salary:number,
    department:string


}


export interface User{
  id:number,
  name:string,
  email:string,
  salary:number,
  age:number,
  youtubeid?:number
}


@Component({
  imports: [],
  selector: 'app-employee',
  styleUrl: './employee.css',
  templateUrl: './employee.html',
})
export class Employee {

      emp:Emp={
        id:1,
        name:"Amit",
        email:"amit@gami.l.com",
        salary:33434,
        department:'IT'
          

      }

      user:User={
        id:23,
        name:'Ananshe',
        email:"asad",
        salary:3424,
        age:34,
        // youtubeid:342234
      }





}


