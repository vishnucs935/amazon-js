export const orders = JSON.parse(localStorage.getItem('orders')) || [];

export function addOrder(order){
  orders.unshift(order);
  saveToStorage();
}

function saveToStorage(){
  localStorage.setItem('orders', JSON.stringify(orders));
}

export function getOrder(orderId){
    console.log('orders array:', orders);
  console.log('searching for:', orderId);

  let matchingOrder;
  orders.forEach((order)=>{
    if (order.id===orderId){
      matchingOrder = order;
    }
  });
  return matchingOrder;

}