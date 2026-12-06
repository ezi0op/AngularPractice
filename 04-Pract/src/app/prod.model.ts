export   interface Prod{

    id:number;
    name:string;
    price:number;


}
export interface CartItem{
    prod:Prod;
    qty:number;
}