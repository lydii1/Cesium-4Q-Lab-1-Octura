function validateForm(){
    let buyer = document.forms["checkout-form"]["buyer"].value;
    document.forms["checkout-form"]["buyer"].value = buyer.trim();

    if(buyer.trim() === ""){
        alert("Name is required")
        return false;
    }

    return true;
}