import { Component } from '@angular/core';
import { SharedService } from '../services/shared';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-component',
  styleUrl: './component.css',
  templateUrl: './component.html',
})
export class Component12 {
  constructor(private sharedService: SharedService) { };
  name = '';
  saveName(name: string) {
    this.sharedService.setUserName(name);
  }
}
