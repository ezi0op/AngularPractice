import { Injectable } from '@angular/core';

@Injectable(

    {
        providedIn:'root'
    }
)
export class SharedService {

    private username:string='';

    setUserName(name:string){
    this.username=name;
    }
    getUserName(){
        return this.username;
    }



}
