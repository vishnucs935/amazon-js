import {renderOrderSummary} from './checkout/orderSummary.js';
import {renderPaymentSummary} from './checkout/paymentSummary.js';
import {renderCheckoutHeader} from './checkout/checkoutHeader.js';
import {loadCartFetch} from '../data/cart.js';

try{
  await loadCartFetch();
renderCheckoutHeader();
renderOrderSummary();
renderPaymentSummary();
} catch(error){
  console.log('Unexpected error. Please try again later.');
}



