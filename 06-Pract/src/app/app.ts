import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LoginComp } from './login/login-comp/login-comp';
import { RegComp } from './register/reg-comp/reg-comp';

@Component({
  imports: [RouterOutlet,LoginComp,RegComp],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('06-Pract');
}
