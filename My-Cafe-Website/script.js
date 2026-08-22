// ==========================================
//  JavaScript Function – Interactive Order
// ==========================================

function orderNow() {
    // Simple welcome / order message
    const name = prompt("👋 Welcome to My Favourite Café!\nPlease enter your name:");
    
    if (name && name.trim() !== "") {
        alert(`🎉 Thank you, ${name.trim()}! Your order has been placed. We'll notify you when it's ready. ☕`);
    } else if (name !== null) {
        alert("😊 It's okay! You can order anytime. Just click 'Order Now' again.");
    }
}

// Optional: Console greeting
console.log("☕ Welcome to My Favourite Café! Enjoy your visit.");