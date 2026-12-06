import { Component } from "@angular/core";
import { SharedService } from "./shared";
import { FormsModule } from "@angular/forms";

@Component({
    selector:'app-sender',
    imports:[FormsModule],
    template:`
    
        <input type="text" [(ngModel)]="name" placeholder="Enter your name">
            <button (click)="sendData()" >
                Send
            </button>

    `
})
export class SenderComponent{
    name='';

    constructor(private sharedService:SharedService){}

    sendData():void{
        this.sharedService.setUsername(this.name.trim());
        this.name='';
    }


}