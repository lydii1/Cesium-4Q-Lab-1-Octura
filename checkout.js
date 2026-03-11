const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

function processData(){
    let applePrice = 5;
    let orangePrice = 4;

    let money = PARAMS.get("money");

    let buyer = PARAMS.get("buyer");
    document.getElementById("greetings").innerText = `Hello, ${buyer}!`;

    let apple = PARAMS.get("item1");
    let orange = PARAMS.get("item2");
    document.getElementById("purchases").innerText = `You bought ${apple} apples and ${orange} oranges`;

    let total= ((apple * applePrice) + (orange * orangePrice));

    if(total > money){
        alert("You do not have enough money :(");
    } else {
        change = money - total;
    }
    
    document.getElementById("result").innerText = `Your change is ${change}`;
}
