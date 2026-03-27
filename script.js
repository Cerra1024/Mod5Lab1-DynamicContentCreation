const productNameInput = document.getElementById('product-name');
const productPriceInput = document.getElementById('product-price');
const addProductButton = document.getElementById('add-product');
const cart = document.getElementById('cart');
const totalPriceSpan = document.getElementById('total-price');
 
let totalPrice = 0;
 
// Function to update the total price
function updateTotalPrice(amount) {
  totalPrice += amount;
  totalPriceSpan.textContent = totalPrice.toFixed(2);
}
 
// Function to remove an item
function removeItem(event) {
  const item = event.target.closest('li');
  const price = parseFloat(item.dataset.price);
  updateTotalPrice(-price);
  item.remove();
}

// Funtion to add product

addProductButton.addEventListener('click', () => {
    const name = productNameInput.value.trim();
    const price = parseFloat(productPriceInput.value);


     const li = document.createElement('li');
        li.className = 'cart-item';
        li.dataset.price = price;

li.innerHTML = `
    <span>${name} - $${price.toFixed(2)}</span>
    <button class="remove">Remove</button>
  `;

// Adds item to cart

    cart.appendChild(li);
    updateTotalPrice(price);

// Remove button functionality
  li.querySelector('.remove').addEventListener('click', removeItem);
  
//Clear inputs  
  productNameInput.value = '';
  productPriceInput.value = '';
});


