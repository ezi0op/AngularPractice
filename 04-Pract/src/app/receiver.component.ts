import { Component } from "@angular/core";
import { SharedService } from "./shared";
import { AsyncPipe } from "@angular/common";

@Component({
    selector:'app-receiver',
    imports:[AsyncPipe],
    template:`
    
    <h2>Received Comp</h2>
    <p> Received name :   {{sharedService.username$ | async}}</p>
        


    `
})
export class ReceiverComponent{



        constructor(public sharedService:SharedService){}



}