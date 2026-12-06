import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-cond-rendering',
  styleUrl: './cond-rendering.css',
  templateUrl: './cond-rendering.html',
})
export class CondRendering {

  isTrue = false;

  toggleStatus() {
    this.isTrue = !this.isTrue;
  }
  isShow = false;
  isStatus() {
    this.isShow = !this.isShow;
  }

  isValid = false;

  isVal() {
    this.isValid = !this.isValid;
  }

  age = 0;

  students = [
    'Annasaheb',
    'Rahul',
    'Amit',
    'Priya',
    'Sneha'
  ]

  stud = [
    { id: 1, name: 'Annasaheb', age: 23 },
    { id: 2, name: 'Rahul', age: 25 },
    { id: 3, name: 'Amit', age: 22 }

  ]

  employees = [
  {
    id: 1,
    name: 'Rahul',
    age: 25,
    role: 'Developer'
  },
  {
    id: 2,
    name: 'Amit',
    age: 28,
    role: 'Tester'
  },
  {
    id: 3,
    name: 'Priya',
    age: 24,
    role: 'Designer'
  },{
    id: 1,
    name: 'Rahul',
    age: 25,
    role: 'Developer'
  },
  {
    id: 2,
    name: 'Amit',
    age: 28,
    role: 'Tester'
  },
  {
    id: 3,
    name: 'Priya',
    age: 24,
    role: 'Designer'
  }
];


dev:string[]=[];


  num=[10,20,30,40,40,40,50,30]

  showNum(){
    for( let i=0;i<this.num.length;i++){
      console.log(this.num[i]);
      
    }
  }


}
