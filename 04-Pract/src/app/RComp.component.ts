import { AsyncPipe } from "@angular/common";
import { Component } from "@angular/core";
import { CountService } from "./count";

@Component({
    selector:"app-rec",
    imports:[AsyncPipe],
    template:`
    
    <div>

    <h2>Current Count : {{countService.count$ | async}}</h2>

    </div>
    
    
    `
})
export class ReceiverCounter{


    constructor(public countService:CountService){}

}