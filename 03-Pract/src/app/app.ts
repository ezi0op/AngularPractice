import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DataBinding } from './data-binding/data-binding';
import { Employee } from './employee/employee';
import { Device } from './device/device';

@Component({
  imports: [RouterOutlet,DataBinding,Employee,Device],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

   


}
