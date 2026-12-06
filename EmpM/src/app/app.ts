import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {  Component12 } from './component/component';
import { Component1 } from './component1/component1';

@Component({
  imports: [RouterOutlet,Component12,Component1],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('EmpM');
}
