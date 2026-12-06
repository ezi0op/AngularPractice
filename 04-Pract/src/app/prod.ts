import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";
import { Prod,CartItem } from "./prod.model";

@Injectable({
    providedIn:'root'
})
export class  CartService{
    private cartSub=new BehaviorSubject<CartItem[]>([]);

    cart$=this.cartSub.asObservable();

    addToCart(prod:Prod):void{
        const cart=[...this.cartSub.value];
        const existingItem=cart.find(
            a=>a.prod.id===prod.id
        );


            if(existingItem){
                existingItem.qty++;
            }else {
                cart.push({
                    prod:prod,
                    qty:1
                });
            }
            this.cartSub.next(cart);

    }




    removeFromCart(id:number):void{
        const cart=this.cartSub.value.filter(a=>a.prod.id!==id);
    
    this.cartSub.next(cart);
    }

    incQty(id:number):void{
        const cart=this.cartSub.value.map(


            a=>a.prod.id===id?{...a,qty:a.qty+1}:a

        )
        this.cartSub.next(cart);
    }


    decQty(id:number):void{
        const cart=this.cartSub.value.map(
            a=> a.prod.id===id?{...a,qty:a.qty-1}:a
        )
        .filter(a=>a.qty>0);
        this.cartSub.next(cart);

    }
    clearCart():void{
        this.cartSub.next([]);
    }



}