import { AsyncPipe } from "@angular/common";
import { Component } from "@angular/core";
import { CartService } from "./prod";

@Component({
    selector: 'app-cart',
    standalone: true,
    imports: [AsyncPipe],
    template: `
    
    <h2>Shopping Cart</h2>
    

    @if (cartService.cart$ | async; as a) {
 
 
        @if (a.length>0) {
            @for (b of a; track b.prod.id) {

<div>
                <h2>{{b.prod.name}}</h2>

                <p>Price  : {{b.prod.price}}</p>

                    <p>Quantity  {{b.qty}}</p>


                    <button (click)="dec(b.prod.id)" >

                    -
                    </button>




                    <button (click)="inc(b.prod.id)" >
                        +
                    </button>


                    <button (click)="remove(b.prod.id)"  >


                    Remove
                    </button>


                    <p>
                        Subtotal : {{b.prod.price * b.qty}}
                    </p>



                    


</div>

            }
            <h2>Total item : {{getTotalItems(a)}}</h2>

                    <h2>Total  Price : {{getTotalPrice(a)}}</h2>
                <button (click)="clearCart()" >
                    Clear Cart
                </button>

        }@else {
            <p>Ypur cart is empty</p>
        }



    }
    
    `
})
export class CartComp {


    constructor(public cartService: CartService) {

    }


    inc(id: number): void {

        this.cartService.incQty(id);
    }
    dec(id: number): void {
        this.cartService.decQty(id);
    }

    remove(id: number): void {
        this.cartService.removeFromCart(id)
    }
    clearCart(): void {
        this.cartService.clearCart();
    }

    getTotalItems(cart: any[]): number {
        return cart.reduce((a, b) => a + b.qty, 0);
    }

    getTotalPrice(cart: any[]): number {
        return cart.reduce((a, b) => a + b.prod.price * b.qty, 0);
    }

}
