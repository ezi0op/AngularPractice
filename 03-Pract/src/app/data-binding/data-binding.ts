import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-data-binding',
  styleUrl: './data-binding.css',
  templateUrl: './data-binding.html',
})
export class DataBinding {

  username:string ='anit';
  age:number=23;
  email:string="mit@gmail.com";

  nam="annasashr";
  // imageUrl="https://images.unsplash.com/photo-1795265376004-3ce74de34174?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";
  isDisabled:boolean=true;

  isVis:boolean=true;




    count=0;

    inc(){
      this.count++;
    }
    dec(){
      this.count--;
    }

    reset(){
      this.count=0;
    }

    nm="amit";



    n:string='name';
    a:number=33;
    b:boolean=true;
    skill:string[]=['ann','look','asas']
    mar:number[]=[10,302,32]
    data:any='jelo';



}
