1. How did you dynamically create and append new elements to the DOM?

I used JavaScript to create new <li> elements whenever a user adds a product. I used document.createElement('li') to creat a new list item. I used appenChild() to add a new list item to cart without needing to reload


2. What steps did you take to ensure accurate updates to the total price?

To ensure accurate updates to the price i kept the given totalPrice variable and updated total price using totalPriceSpan.textContect = totalPrice.toFixed(2) to make sure it was displayed correctly.

3. How did you handle invalid input for product name or price?
4. What challenges did you face when implementing the remove functionality?
