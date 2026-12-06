import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AddStud } from './add-stud/add-stud';
import { StudList } from './stud-list/stud-list';

@Component({
  imports: [AddStud,StudList],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('02-Pract');
}
