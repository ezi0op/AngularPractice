import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Stud } from './stud/stud';

@Injectable({
    providedIn: 'root'
})
export class StudService {



    private studSub = new BehaviorSubject<Stud[]>([]);


    stud$ = this.studSub.asObservable();



    private selectedStudSub = new BehaviorSubject<Stud | null>(null);

    selectedStud$ = this.selectedStudSub.asObservable();


    addStud(stud: Omit<Stud, 'id'>): void {


        const newStud:Stud={
            id:Date.now(),
            ...stud
        };



        const studs=[...this.studSub.value,newStud];

        this.studSub.next(studs);
    }


    updateStud(updateStud:Stud):void{

        const studs=this.studSub.value.map(a=>
            a.id === updateStud.id  ? updateStud:a
        )

        this.studSub.next(studs);
        this.clearSelectedStud();



    }


    deleteStud(id: number):void{
        const studs=this.studSub.value.filter(
            a => a.id !== id
        );


        this.studSub.next(studs);

        if(this.selectedStudSub.value?.id===id){
            this.clearSelectedStud();
        }



    }


        setSelectStud(stud:Stud):void
{
    this.selectedStudSub.next(stud);
}

clearSelectedStud():void{
    this.selectedStudSub.next(null);
}












}
