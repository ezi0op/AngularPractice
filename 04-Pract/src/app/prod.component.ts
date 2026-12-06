import { Component } from "@angular/core";
import { Prod } from "./prod.model";
import { CartService } from "./prod";

@Component({
    selector:'app-prod',
    standalone:true,
    template:`

        <p>Prod list</p>


            @for (a of prods; track a.id) {

                    <div>

                    <h2> Name {{a.name}}</h2>
                    <h2> Price {{a.price}}</h2>
                    <button (click)="addProd(a)">
                        Add to cart
                    </button>
                    <hr>

                    </div>



            }




    
    `
})
export class ProdComp{
    prods:Prod[]=[
  { id: 1, name: 'Laptop', price: 50000 },
    { id: 2, name: 'Mobile', price: 20000 },
    { id: 3, name: 'Headphones', price: 2000 },
    { id: 4, name: 'Keyboard', price: 1500 }
    ]

    constructor(private cartService:CartService){}

    addProd(prod:Prod):void{
        this.cartService.addToCart(prod);
    }



}