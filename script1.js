if(!localStorage.getItem("credits")){
    localStorage.setItem("credits",1000000);
}

if(!localStorage.getItem("cart")){
    localStorage.setItem("cart",JSON.stringify([]));
}

function updateCredits(){
    let credits = localStorage.getItem("credits");
    let elements = document.querySelectorAll("#credits");
    elements.forEach(el => el.innerText = credits);
}

updateCredits();

function showPopup(message){
    let popup = document.getElementById("popup");
    if(popup){
        popup.innerHTML = message;
        popup.classList.add("show");
        setTimeout(()=>popup.classList.remove("show"),3000);
    }
}

function addToCart(name,price){
    let cart = JSON.parse(localStorage.getItem("cart"));
    cart.push({name,price});
    localStorage.setItem("cart",JSON.stringify(cart));
    showPopup("✔ Successfully Added to Cart");
}

function loadCart(){
    let cart = JSON.parse(localStorage.getItem("cart"));
    let cartDiv = document.getElementById("cart-items");
    let total = 0;

    if(cartDiv){
        cartDiv.innerHTML="";
        cart.forEach((item,index)=>{
            total+=item.price;
            cartDiv.innerHTML+=
            `<div class="cart-item">
                ${item.name} - ₹${item.price}
                <button onclick="removeItem(${index})" class="remove-btn">Remove</button>
            </div>`;
        });
        document.getElementById("total").innerText=total;
    }
}
function removeItem(index){
    let cart = JSON.parse(localStorage.getItem("cart"));
    cart.splice(index,1);
    localStorage.setItem("cart",JSON.stringify(cart));
    loadCart();
    showPopup("🗑 Item Removed");
}
loadCart();

function openBilling(){
    document.getElementById("billing-modal").classList.add("show");
}


function purchase(){
    let name=document.getElementById("name").value;
    let email=document.getElementById("email").value;
    let mobile=document.getElementById("mobile").value;
    let address=document.getElementById("address").value;

    if(!name || !email || !mobile || !address){
        showPopup("⚠ Please fill all billing details");
        return;
    }

    let cart=JSON.parse(localStorage.getItem("cart"));
    let total=cart.reduce((sum,item)=>sum+item.price,0);
    let credits=parseInt(localStorage.getItem("credits"));

    if(credits>=total){
        credits-=total;
        localStorage.setItem("credits",credits);
        localStorage.setItem("cart",JSON.stringify([]));
        document.getElementById("billing-modal").style.display="none";
       showPopup(`
  🎉 Congratulations! Order placed.<br>
  Will be delivered in 3-5 working days.<br><br>
  <button onclick="goHome()" class="home-btn">Go to Home</button>
`);
    } else{
        showPopup("❌ Not enough credits");
    }
}
function goHome(){
  window.location.href = "index.html";
}