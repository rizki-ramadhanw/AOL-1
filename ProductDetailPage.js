const backBtn = document.querySelector('.back-btn');
const orderBtn = document.getElementById('order-now')
const cartBtn = document.getElementById('add-to-cart')

backBtn.addEventListener('click', () => {
    window.history.back();
})

orderBtn.addEventListener('click', () => {
    alert("Order success")
})

cartBtn.addEventListener('click', () => {
    alert("Product is added to the cart")
})