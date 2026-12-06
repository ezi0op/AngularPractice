import { Component } from '@angular/core';
import { Stud } from '../stud';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-add-stud',
  styleUrl: './add-stud.css',
  templateUrl: './add-stud.html',
})
export class AddStud {

  studName='';

    constructor(private studSer:Stud){}

    addStud(){

      if(this.studName.trim()){
        this.studSer.addStud(this.studName);
        this.studName='';
            }

    }



}
