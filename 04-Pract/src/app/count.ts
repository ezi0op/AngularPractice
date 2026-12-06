import { Injectable, Service } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
    providedIn:'root'
})
export class CountService {



private countSub=new BehaviorSubject<number>(0);

count$=this.countSub.asObservable();



inc(): void{
    this.countSub.next(this.countSub.value+1);
}
dec(){
    this.countSub.next(this.countSub.value-1);
}



}
