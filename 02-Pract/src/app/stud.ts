import { Injectable } from '@angular/core';

@Injectable({
    providedIn:'root'
})
export class Stud {

    stud:string[]=['amit','annasaheb','anna'];

    getStud(){
        return this.stud;
    }
    addStud(name:string){
        this.stud.push(name);
    }
    deleteStud(name:string){
        this.stud=this.stud.filter(a=>a!==name)
    };

}
