import { Component } from '@angular/core';
import { NgIf } from '../../../node_modules/@angular/common/types/_common_module-chunk';

@Component({
  imports: [],
  selector: 'app-device',
  styleUrl: './device.css',
  templateUrl: './device.html',
})
export class Device {

    isLoggedIn:boolean=true;

    isVis:boolean=true;

    employee=[
      {id:1,name:'Rahul',salary:4000},
        {id:1,name:'Rahul',salary:4000},
          {id:1,name:'Rahul',salary:4000},

            {id:1,name:'Rahul',salary:4000},
              {id:1,name:'Rahul',salary:4000}
    ]

}
