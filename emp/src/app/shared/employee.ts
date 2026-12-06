import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Employee } from '../models/employee';


@Injectable({
    providedIn:'root'
})
export class EmployeeService {

    private employeeSub=new BehaviorSubject<Employee[]>([]);

    employee$=this.employeeSub.asObservable();



    private selectedEmpSub=new BehaviorSubject<Employee|null>(null);


    selectEmp$=this.selectedEmpSub.asObservable();


    private editedEmpSub=new BehaviorSubject<Employee|null>(null);

    selectedEmp$=this.editedEmpSub.asObservable();






    addEmp(employee:Omit<Employee,'id'>):void{
        const newEmp: Employee={
            id:Date.now(),
            ...employee
        }


        const employees=[
            ...this.employeeSub.value,
            newEmp
        ];
        this.employeeSub.next(employees);
    }


    updatedEmp(updatedEmp: Employee):void{
        const employees=this.employeeSub.value.map(
            employee => employee.id === updatedEmp.id?updatedEmp :employee
        );

        this.employeeSub.next(employees);
        this.clearSelection();

    }





    deleteEmp(id: number):void{
        const employees=this.employeeSub.value.filter(
            employee=>employee.id!==id

        );

        this.employeeSub.next(employees);
        if(this.selectedEmpSub.value?.id === id){
            this.clearSelection();
        }
    }
    selectEmp(employee:Employee):void{
        this.selectedEmpSub.next(employee);
    }
    clearSelection():void{
        this.selectedEmpSub.next(null);

    }







}
