import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";


@Injectable({
    providedIn:'root'
})
export class SharedService{


    private usernameSub=new BehaviorSubject<string>('');



    username$=this.usernameSub.asObservable();


    setUsername(name:string):void{
        this.usernameSub.next(name);
    }
   



}