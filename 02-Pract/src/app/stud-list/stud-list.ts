import { Component,OnInit } from '@angular/core';
import { Stud } from '../stud';


@Component({
  imports: [],
  selector: 'app-stud-list',
  styleUrl: './stud-list.css',
  templateUrl: './stud-list.html',
})
export class StudList {

  stud:string[]=[];

  constructor(private studServ:Stud){}


  ngOnInit():void{
this.stud=this.studServ.getStud()
  }

}
