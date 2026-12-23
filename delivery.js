// delivery fee
/* rules: delivery fee is free on minimal paymant 250, 
if payment is up to 50 costtumer will get discount 10% on delivery 
if payment is up on 100 costummer will get discount 20% on delivery.
membership couppon: 1 month free delivery,
*/



// date
const total = 120;
const deliveryFee = 7;
const hasCoupon = false;
const isMember = true;


// callculation
let discount = 0;
let finalFee = deliveryFee;
let finalPayment = 0;

// decision

if ( hasCoupon && isMember) {
    discount = 0; 
    finalFee = 0; 
    
} else if (total >= 250) {
    discount = "100%";
    finalFee = 0;

} else if (total > 100) {
    discount = 20;
    finalFee = deliveryFee - (deliveryFee * discount / 100);

} else if (total > 50) {
    discount = 10;
    finalFee = deliveryFee - (deliveryFee * discount / 100);

} else{
    discount = 0;
    finalFee = deliveryFee;
};
    finalPayment = total + finalFee

// result   
console.log (`Order payment: ${total} GEL`)
console.log(isMember && hasCoupon
    ? `Delivery fee: ${finalFee}, free deliver for 1 month!`
    : total > 250
       ?`Delivery fee: Delivery is free for this order`
       :`Delivery fee: ${deliveryFee} `
);
if (discount > 0 ){
    console.log (`Discount on dalivery: ${discount} % `)
};
if (discount > 0){
    console.log (`Final delivery fee: ${ finalFee} GEL`)
}
 console.log(`Total payment: ${finalPayment} GEL`)








