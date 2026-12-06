import { Component } from '@angular/core';
import { SharedService } from '../services/shared';

@Component({
  imports: [],
  selector: 'app-component1',
  styleUrl: './component1.css',
  templateUrl: './component1.html',
})
export class Component1 {

  name='';

  constructor(private  sharedService:SharedService){}

  getName(){
    this.name=this.sharedService.getUserName();
  }


}
