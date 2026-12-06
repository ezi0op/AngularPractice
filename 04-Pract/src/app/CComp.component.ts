import { Component } from "@angular/core";
import { CountService } from "./count";

@Component({
    selector:'app-count',
    standalone:true,
    template:`

        <div>
            <button (click)="countService.dec()" >   -</button>
            <button  (click)="countService.inc()" >+</button>
        
        </div>


    `
})
export class SenderCount{
    constructor(public countService:CountService){}
}