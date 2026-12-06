import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ReceiverComponent } from './receiver.component';
import { SenderComponent } from './sender.component';
import { SenderCount } from './CComp.component';
import { ReceiverCounter } from './RComp.component';
import { ProdComp } from './prod.component';
import { CartComp } from './cart.component';

@Component({
  imports: [RouterOutlet,ReceiverComponent,SenderComponent,SenderCount,ReceiverCounter,ProdComp,CartComp],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('04-Pract');
}
